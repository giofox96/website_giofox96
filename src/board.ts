import type { ImageMetadata } from 'astro';
import { z } from 'astro/zod';
import { darkColor, darkModes, type DarkMode } from './dark';

/** For a picture outside the boards: how its dark version is made, if it has one. */
export const darkField = z.enum(darkModes).optional();

// A board is a slide or annotated drawing rebuilt as real text plus clean images.
// Its text lives in src/content/projects/<slug>/texts/<board>.yml and its pictures in
// src/content/projects/<slug>/images/, named in the file by their file name only.

const pt = z.tuple([z.number(), z.number()]);
const color = z.string();

const chart = z.object({
  kind: z.enum(['columns', 'bars', 'scatter', 'radar', 'pie']),
  height: z.number().optional(),
  // columns: one value per category; a series can be drawn as a line instead.
  categories: z.array(z.string()).default([]),
  series: z
    .array(
      z.object({
        name: z.string().default(''),
        color: color.optional(),
        colors: z.array(color).optional(),
        line: z.boolean().default(false),
        shape: z.enum(['dot', 'diamond', 'square', 'ring']).default('dot'),
        values: z.array(z.number()).default([]),
        points: z.array(pt).default([]),
      }),
    )
    .default([]),
  // bars: [label, value] rows, positive to the right and negative to the left.
  rows: z.array(z.tuple([z.string(), z.number()])).default([]),
  digits: z.number().default(2),
  showValues: z.boolean().default(false),
  x: z.object({ min: z.number(), max: z.number(), ticks: z.array(z.number()), label: z.string().optional() }).optional(),
  y: z.object({ min: z.number(), max: z.number(), ticks: z.array(z.number()), label: z.string().optional() }).optional(),
  guides: z.array(z.object({ x: z.union([z.number(), z.string()]).optional(), y: z.number().optional(), label: z.string().optional() })).default([]),
  axes: z.array(z.string()).default([]),
  max: z.number().optional(),
});

const flow = z.object({
  width: z.number(),
  height: z.number(),
  // Default node size.
  w: z.number().default(130),
  h: z.number().default(48),
  // x, y: centre of the node.
  nodes: z.array(
    z.object({
      id: z.string(),
      x: z.number(),
      y: z.number(),
      w: z.number().optional(),
      h: z.number().optional(),
      title: z.string().optional(),
      text: z.string().optional(),
      list: z.array(z.string()).optional(),
      tone: z.enum(['plain', 'accent', 'soft', 'dark', 'dashed', 'bare']).default('plain'),
      align: z.enum(['center', 'left', 'right']).default('center'),
    }),
  ),
  edges: z
    .array(
      z.object({
        from: z.string(),
        to: z.string(),
        // Sides the line leaves from and arrives at; left out, they follow the positions.
        sides: z.string().regex(/^[lrtb][lrtb]$/).optional(),
        label: z.string().optional(),
        dash: z.boolean().default(false),
        both: z.boolean().default(false),
        plain: z.boolean().default(false),
        // Where the elbow sits between the two nodes, 0 to 1.
        bend: z.number().default(0.5),
      }),
    )
    .default([]),
  areas: z.array(z.object({ x: z.number(), y: z.number(), w: z.number(), h: z.number(), label: z.string().optional() })).default([]),
  dividers: z.array(z.number()).default([]),
});

const base = z.object({
  label: z.string().optional(),
  title: z.string().optional(),
  text: z.string().optional(),
  image: z.string().optional(),
  alt: z.string().optional(),
  // Widest the picture may get, in % of its column.
  width: z.number().optional(),
  // Text placed over the picture. x and y are % of its width and height.
  labels: z
    .array(
      z.object({
        x: z.number(),
        y: z.number(),
        text: z.string(),
        align: z.enum(['left', 'center', 'right']).default('left'),
        vertical: z.boolean().default(false),
        light: z.boolean().default(false),
      }),
    )
    .default([]),
  // Label size in % of the picture's width.
  labelSize: z.number().default(2.2),
  // Drawing with its own live text, inlined from images/<file>.svg.
  svg: z.string().optional(),
  legend: z
    .array(z.object({ color: color.optional(), label: z.string(), value: z.string().optional(), shape: z.enum(['dot', 'square', 'line', 'dash', 'ring', 'diamond']).default('dot') }))
    .default([]),
  scale: z.object({ title: z.string().optional(), colors: z.array(color), ticks: z.array(z.string()), steps: z.boolean().default(false) }).optional(),
  stats: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
  chart: chart.optional(),
  flow: flow.optional(),
  table: z.object({ head: z.array(z.string()).default([]), rows: z.array(z.array(z.string())) }).optional(),
  list: z.array(z.string()).default([]),
  note: z.string().optional(),
  // Children, laid out in `cols` columns; `ratio` gives uneven widths, e.g. [2, 1].
  cols: z.number().optional(),
  ratio: z.array(z.number()).optional(),
  arrows: z.boolean().default(false),
  box: z.boolean().default(false),
  // How pictures and colours turn dark, for this block and the ones inside; flip if left out.
  dark: z.enum([...darkModes, 'none']).optional(),
});

export type BlockData = z.output<typeof base> & { items: BlockData[] };
type BlockInput = z.input<typeof base> & { items?: BlockInput[] };
export const blockSchema: z.ZodType<BlockData, BlockInput> = base.extend({ items: z.lazy(() => z.array(blockSchema)).default([]) }).strict() as never;

const images = import.meta.glob<{ default: ImageMetadata }>('/src/content/projects/*/images/*.{jpg,jpeg,png,webp}');
const svgs = import.meta.glob<string>('/src/content/projects/*/images/*.svg', { query: '?raw', import: 'default' });

const file = <T,>(set: Record<string, () => Promise<T>>, slug: string, name: string) => {
  const path = `/src/content/projects/${slug}/images/${name}`;
  const load = set[path];
  if (!load) throw new Error(`Board image not found: ${path}`);
  return load();
};
export const boardImage = async (slug: string, name: string) => (await file(images, slug, name)).default;
export const boardSvg = (slug: string, name: string) => file(svgs, slug, name);

/** How a block turns dark; none leaves it the same in both themes. */
export type Tone = DarkMode | 'none';

// The colours of the site itself, which already have a dark version in the style sheets.
const tokens: Record<string, string> = {
  '#12141c': 'var(--ink)', '#566074': 'var(--muted)', '#c6ccd8': 'var(--line)', '#e4e7ee': 'var(--grid)', '#fff': 'var(--sheet)', '#ffffff': 'var(--sheet)',
  '#4650c8': 'var(--accent-text)', '#8e9aff': 'var(--accent)', '#d98a4e': 'var(--warm)',
};
/** A colour from texts/ as CSS that follows the theme. */
export const tint = (color: string, tone: Tone) =>
  tone === 'none' || !/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(color) ? color : tokens[color.toLowerCase()] ?? `light-dark(${color}, ${darkColor(color, tone)})`;
/** The same for the colours inside a drawing. */
export const tintSvg = (svg: string, tone: Tone) =>
  svg.replace(/(fill|stroke|stop-color)="(#[0-9a-f]{3,6})"/gi, (_, prop, color) => `${prop}="${tint(color, tone)}"`);

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
/** The little Markdown boards need: **bold**, *italic* and line breaks. */
export const inline = (s: string) =>
  esc(s.trim())
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/\n/g, '<br>');
export const paragraphs = (s: string) => s.trim().split(/\n\s*\n/).map((p) => `<p>${inline(p)}</p>`).join('');
