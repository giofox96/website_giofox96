// The dark version of a drawing. Pictures (src/image-service.ts) and the colours written in
// texts/ go through the same function, so a legend always matches its map.
//
// flip: lightness is turned over in OKLab and the hue stays. White paper becomes the dark
//       sheet, black lines become light, and a pale-to-strong colour ramp still runs from
//       the sheet to the strongest tone.
// keep: only paper, greys and black lines are turned over; colours stay as they are.
export type DarkMode = 'flip' | 'keep';
type RGB = [number, number, number];

const linear = Array.from({ length: 256 }, (_, i) => (i / 255 <= 0.04045 ? i / 255 / 12.92 : ((i / 255 + 0.055) / 1.055) ** 2.4));
const encode = (v: number) => Math.round(255 * (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055));

function toLab(r: number, g: number, b: number): RGB {
  const [R, G, B] = [linear[r], linear[g], linear[b]];
  const l = Math.cbrt(0.4122214708 * R + 0.5363325363 * G + 0.0514459929 * B);
  const m = Math.cbrt(0.2119034982 * R + 0.6806995451 * G + 0.1073969566 * B);
  const s = Math.cbrt(0.0883024619 * R + 0.2817188376 * G + 0.6299787005 * B);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}
function toLinear(L: number, a: number, b: number): RGB {
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
}
const fits = (c: RGB) => c.every((v) => v > -0.0005 && v < 1.0005);

// The dark theme's --surface and --ink, and the ink of the light theme.
const sheet = toLab(0x16, 0x19, 0x24);
const ink = toLab(0xe9, 0xeb, 0xf3);
const black = toLab(0x12, 0x14, 0x1c)[0];

function flip(r: number, g: number, b: number): RGB {
  const [L, A, B] = toLab(r, g, b);
  // 0 on white paper, 1 on black. The curve keeps pale greys apart on the dark sheet.
  const t = Math.min(Math.max((1 - L) / (1 - black), 0), 1) ** 0.85;
  const l = sheet[0] + (ink[0] - sheet[0]) * t;
  const tint = 1 - t;
  let k = 1;
  let out = toLinear(l, A + sheet[1] * tint, B + sheet[2] * tint);
  while (!fits(out) && k > 0) {
    k -= 0.05;
    out = toLinear(l, A * k + sheet[1] * tint, B * k + sheet[2] * tint);
  }
  return out.map((v) => encode(Math.min(Math.max(v, 0), 1))) as RGB;
}

/** How much of a pixel is colour rather than paper or line, from 0 to 1. */
const colourful = (r: number, g: number, b: number) => {
  const [, A, B] = toLab(r, g, b);
  return Math.min(Math.max((Math.hypot(A, B) - 0.02) / 0.03, 0), 1);
};

export function darkColor(hex: string, mode: DarkMode = 'flip') {
  const full = hex.length === 4 ? hex.replace(/[0-9a-f]/gi, '$&$&') : hex;
  const rgb = [1, 3, 5].map((i) => parseInt(full.slice(i, i + 2), 16)) as RGB;
  if (mode === 'keep' && colourful(...rgb) > 0.5) return full;
  return '#' + flip(...rgb).map((v) => v.toString(16).padStart(2, '0')).join('');
}

/** Turns raw RGB pixels dark, in place. */
export function darkPixels(px: Uint8Array | Uint8ClampedArray, width: number, height: number, mode: DarkMode) {
  const seen = new Map<number, RGB>();
  const dark = (i: number) => {
    const key = (px[i] << 16) | (px[i + 1] << 8) | px[i + 2];
    let c = seen.get(key);
    if (!c) seen.set(key, (c = flip(px[i], px[i + 1], px[i + 2])));
    return c;
  };
  if (mode === 'flip') {
    for (let i = 0; i < width * height * 3; i += 3) px.set(dark(i), i);
    return;
  }
  // The soft edge of a coloured shape is part colour, part paper. Its share of colour is read
  // against the strongest colour nearby, so no pale outline is left on the dark sheet.
  const light = new Float32Array(width * height);
  const chroma = new Float32Array(width * height);
  for (let i = 0; i < chroma.length; i++) {
    const [L, A, B] = toLab(px[i * 3], px[i * 3 + 1], px[i * 3 + 2]);
    light[i] = L;
    chroma[i] = Math.hypot(A, B);
  }
  const src = px.slice();
  const clamp = (v: number) => Math.min(Math.max(v, 0), 1);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = y * width + x;
      let best = i;
      for (let v = Math.max(y - 2, 0); v <= Math.min(y + 2, height - 1); v++) {
        for (let u = Math.max(x - 2, 0); u <= Math.min(x + 2, width - 1); u++) if (chroma[v * width + u] > chroma[best]) best = v * width + u;
      }
      const near = [src[best * 3], src[best * 3 + 1], src[best * 3 + 2]] as RGB;
      // Lightness is sharper than colour in a JPEG, so it draws the edge against the paper;
      // anything darker than the colour is a line crossing it, told apart by its lack of colour.
      const share = colourful(...near) * clamp((1 - light[best]) / 0.1) * (light[i] > light[best] - 0.06
        ? clamp((1 - light[i]) / Math.max(1 - light[best], 0.02))
        : clamp(chroma[i] / (chroma[best] * 0.9)));
      if (share > 0.9) continue;
      const c = dark(i * 3);
      for (let k = 0; k < 3; k++) px[i * 3 + k] = Math.round(near[k] * share + c[k] * (1 - share));
    }
  }
}
