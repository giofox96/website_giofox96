import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { blockSchema, darkField } from './board';

// One folder per project in src/content/projects/<slug>/: index.md is the page, images/
// holds the pictures and texts/ the text of the boards.
const projects = defineCollection({
  loader: glob({ pattern: '*/index.md', base: './src/content/projects', generateId: ({ entry }) => entry.split('/')[0] }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      subtitle: z.string().optional(),
      year: z.number(),
      category: z.enum(['computational', 'architecture', 'other']),
      // Featured projects get a large card; the rest go in the compact index.
      featured: z.boolean().default(false),
      // Highlighted projects get a full-width card at the top of their section.
      highlight: z.boolean().default(false),
      order: z.number().default(99),
      type: z.string(),
      context: z.string().optional(),
      location: z.string().optional(),
      // [lat, lon] of the site, for the map of places on the home page.
      coords: z.tuple([z.number(), z.number()]).optional(),
      // Map label when the last part of `location` is not the place name.
      city: z.string().optional(),
      summary: z.string(),
      // Up to three broad subjects, shown on the card and used in the page title and description for search.
      keywords: z.array(z.string()).min(1).max(3),
      // Tools and techniques: project page and Project space.
      tags: z.array(z.string()).default([]),
      // Group work: everyone on the team, plus the course and its faculty.
      team: z.array(z.string()).default([]),
      course: z.string().optional(),
      faculty: z.string().optional(),
      link: z.url().optional(),
      linkLabel: z.string().default('Full post on the IAAC Blog'),
      cover: image(),
      coverAlt: z.string(),
      // How the cover turns dark, when it is a drawing; left out, it is the same in both themes.
      coverDark: darkField,
      // Stronger picture for the home-page card and link previews; left out, the cover is used.
      card: image().optional(),
      // The same card for one theme only; the other theme keeps `card`.
      cardLight: image().optional(),
      cardDark: image().optional(),
      cardAlt: z.string().optional(),
      // Which picture fills the circle in the Project space: the card's, unless this says cover.
      dot: z.enum(['card', 'cover']).optional(),
      // How the picture sits in the home-page card. Left out, the card picks: it crops
      // a cover close to the card's shape and fits a much wider or taller one whole.
      coverFit: z.enum(['cover', 'contain']).optional(),
      // CSS object-position for a cropped cover, e.g. 'top' or '30% 50%'.
      coverPosition: z.string().optional(),
      // The page told freely, section by section, in place of the three blocks below
      // (workflow, videos, gallery). Steps are only for projects that really are a sequence.
      story: z
        .array(
          z.object({
            title: z.string().optional(),
            text: z.string().optional(),
            // full: one under the other. side: words beside the pictures. grid: `cols` per row.
            // compare: two aligned pictures under a slider, beside the words.
            layout: z.enum(['full', 'side', 'grid', 'compare']).default('full'),
            cols: z.number().min(2).max(4).default(2),
            // side and compare: words on the right.
            flip: z.boolean().default(false),
            legend: z.array(z.object({ color: z.string(), label: z.string() })).default([]),
            items: z
              .array(
                z.object({
                  image: image().optional(),
                  dark: darkField,
                  board: z.string().optional(),
                  video: z.string().optional(),
                  poster: z.string().optional(),
                  // Video with controls instead of a silent loop.
                  controls: z.boolean().default(false),
                  alt: z.string().default(''),
                  caption: z.string().optional(),
                }).refine((i) => i.board || i.video || (i.image && i.alt), 'A story item needs a board, a video, or an image with its alt text'),
              )
              .min(1),
          }).refine((s) => s.layout !== 'compare' || (s.items.length === 2 && s.items.every((i) => i.image && i.caption)), 'compare needs two images, each with a caption'),
        )
        .default([]),
      workflowTitle: z.string().default('Parametric workflow'),
      workflow: z
        .array(z.object({ label: z.string(), text: z.string().optional(), image: image().optional(), dark: darkField, board: z.string().optional() }))
        .default([]),
      // Screen recordings and animations, served from public/ (paths without the base).
      // `loop` plays silently on repeat like a GIF; otherwise the video gets controls.
      videos: z
        .array(z.object({ src: z.string(), poster: z.string().optional(), caption: z.string().optional(), loop: z.boolean().default(false) }))
        .default([]),
      gallery: z
        .array(
          z.object({
            // Either a picture with its alt text, or the name of a board in texts/.
            image: image().optional(),
            // For a drawing: how it turns dark. Photos and renders leave it out.
            dark: darkField,
            alt: z.string().default(''),
            board: z.string().optional(),
            caption: z.string().optional(),
            half: z.boolean().default(false),
            diagram: z.boolean().default(false),
          }).refine((g) => g.board || (g.image && g.alt), 'A gallery item needs a board, or an image with its alt text'),
        )
        .default([]),
    }),
});

// Slides and annotated drawings as live text: texts/<board>.yml, id "<slug>/<board>".
const boards = defineCollection({
  loader: glob({
    pattern: '*/texts/*.yml',
    base: './src/content/projects',
    generateId: ({ entry }) => entry.replace('/texts/', '/').replace(/\.yml$/, ''),
  }),
  schema: blockSchema,
});

export const collections = { projects, boards };
