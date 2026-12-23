// Astro's image service plus one option, `dark`: the picture comes out turned for the dark
// theme (see dark.ts). It is made from the original at build time, so there is no second file to keep.
import type { LocalImageService } from 'astro';
import sharpService from 'astro/assets/services/sharp';
import sharp from 'sharp';
import { darkPixels, type DarkMode } from './dark';

const service: LocalImageService = {
  ...sharpService,
  propertiesToHash: ['src', 'width', 'height', 'format', 'quality', 'fit', 'position', 'background', 'dark'],
  getHTMLAttributes(options, config, logger) {
    const { dark, ...attributes } = sharpService.getHTMLAttributes!(options, config, logger) as Record<string, unknown>;
    return attributes;
  },
  // The query string is only used by the dev server.
  getURL(options, config, logger) {
    const url = sharpService.getURL(options, config, logger) as string;
    return options.dark ? `${url}&dark=${options.dark}` : url;
  },
  async parseURL(url, config, logger) {
    const options = await sharpService.parseURL(url, config, logger);
    if (options) options.dark = url.searchParams.get('dark') ?? undefined;
    return options as never;
  },
  async transform(input, options, config, logger) {
    if (!options.dark) return sharpService.transform(input, options, config, logger);
    const { data, info } = await sharp(input)
      .rotate()
      .resize({ width: options.width && Math.round(options.width), withoutEnlargement: true })
      .flatten({ background: '#fff' })
      .toColourspace('srgb')
      .removeAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });
    darkPixels(data, info.width, info.height, options.dark as DarkMode);
    const png = await sharp(data, { raw: { width: info.width, height: info.height, channels: 3 } }).png({ compressionLevel: 1 }).toBuffer();
    return sharpService.transform(png, options, config, logger);
  },
};
export default service;
