# Giovanni Carlo Volpe, portfolio

Static site built with [Astro](https://astro.build). Content lives in Markdown and JSON; adding a project means adding a folder.

## Run locally

```bash
npm install
npm run dev        # http://localhost:4321/
npm run build      # static site in dist/
```

## Add or edit a project

Each project is a folder in `src/content/projects/<slug>/` and always has the same shape:

```
src/content/projects/my-project/
  index.md            page text, project data, order of steps and drawings
  texts/plans.yml …   text of the boards, one file per board
  images/cover.jpg …  pictures without text baked in
```

To replace a picture, save the new one in `images/` with the same name. To change a word on a board, edit its file in `texts/`.

The front matter in `index.md` drives everything:

| Field | Meaning |
|---|---|
| `title`, `subtitle`, `year`, `type`, `context`, `location` | Project data |
| `category` | `computational`, `architecture` or `other` |
| `featured` | `true` shows a large card in its section; `false` puts it in the "Other projects" index |
| `highlight` | With `featured`, a full-width card at the top of its section |
| `team` | Everyone who worked on the project, you included; the site shows "With …" for the others |
| `course`, `faculty` | Course and teachers, for school work |
| `link`, `linkLabel` | Source page (IAAC Blog post, competition page) and the text of its link |
| `order` | Position inside its section |
| `summary` | One short line for the card, without repeating the place or the keywords |
| `keywords` | One to three broad subjects (e.g. `Climate analysis`), on the card and in the page title and description for search engines; reuse the ones other projects have, the main one first |
| `tags` | Tools and techniques, on the project page and in the Project space |
| `cover`, `coverAlt` | Main image (`./images/cover.jpg`) and its description |
| `card`, `cardAlt` | Optional stronger picture for the home-page card, 4:3 (or wide, for highlighted projects); without it the card uses the cover |
| `cardLight`, `cardDark` | Same picture as `card`, same size, drawn for one theme only; the other theme keeps `card`. The Project space uses them too |
| `dot` | Picture in the Project space circle: the card's by default, `cover` to keep the cover |
| `coverDark` | How the cover turns dark in the dark theme (see below); leave it out for photos and renders |
| `story` | The page told section by section (see below); when present, `workflow`, `videos` and `gallery` are not shown on the page |
| `workflow` | Only for projects that really are a sequence, where each picture comes from the one before. Ordered steps, each with `label`, optional `text`, and `image` (with an optional `dark`) or `board` |
| `gallery` | Images or boards for the detail page; `half: true` puts two side by side, `diagram: true` puts it on a sheet, `dark` turns it dark in the dark theme |

The text below the front matter is the project description: two short paragraphs, about 50 words. A step's `text` is one line. Images are converted to AVIF and WebP at several sizes during the build.

### Story

`story` lets each project have its own shape. It is a list of sections, each with an optional `title` and `text`, a `layout` and its `items`:

| `layout` | Use it for |
|---|---|
| `full` (default) | Pictures at full width, one under the other |
| `side` | Words beside the pictures; `flip: true` puts them on the right |
| `grid` | `cols` pictures per row (2 to 4) |
| `compare` | Two pictures of the same view under a slider, each with a `caption`; `legend` adds a colour key |

An item is an `image` (with `alt` and an optional `dark`), a `board`, or a `video` with its `poster`; `controls: true` gives the video its controls, otherwise it loops silently. A section without words sits close to the one before. Keep `videos` in the front matter: the home page reads it.

### Boards

A board is a slide or an annotated drawing made of real text and clean pictures, so it follows the site's fonts and colours, folds on phones and can be read by search engines. `board: plans` in `index.md` shows `texts/plans.yml`:

```yaml
legend:
  - { color: '#d7e84a', label: Public }
cols: 2
items:
  - image: plan-0.jpg
    text: Ground floor
  - image: plan-1.jpg
    text: 1st floor
    labels:
      - { x: 40, y: 12, text: Terrace }
```

A board is one block, and `items` holds more blocks of the same kind. Every field is optional:

| Field | Meaning |
|---|---|
| `label`, `title`, `text`, `note` | Small heading, title, paragraph, footnote. `**bold**` and `*italic*` work |
| `image`, `alt`, `width` | File name in `images/`, its description, widest size in % of the column |
| `labels`, `labelSize` | Text placed over the picture; `x` and `y` are % of its width and height |
| `svg` | Drawing with live text, from `images/` |
| `legend`, `scale`, `stats`, `table`, `list` | Colour key, colour ramp, big numbers, table, bullet list |
| `chart` | `columns`, `bars`, `scatter`, `radar` or `pie`, drawn from its numbers |
| `flow` | Diagram of `nodes` and `edges` |
| `items`, `cols` or `ratio`, `arrows` | Inner blocks, equal columns or uneven ones (`[2, 1]`), arrows between them |
| `box` | Frame around the block |
| `dark` | How the block turns dark, see below |

The full list, with the options of each field, is the schema in `src/board.ts`. A misspelt field or a missing picture stops the build with the name of the file.

### Light and dark

Boards follow the theme of the site. The dark version of each picture is made during the build from the same file: replace a picture and its dark version follows. The colours of legends, scales, charts and SVG drawings are turned with the same rule, so they always match. `dark` on a block sets how, for the block and everything inside it:

| `dark` | Use it for |
|---|---|
| `flip` (default) | Plans, maps and line drawings: white becomes the dark sheet, black lines become light, strong tones stay strong |
| `keep` | Drawings whose colours carry a meaning: only paper, greys and black lines change |
| `cut` | Models and views on white paper: only the paper around the subject changes |
| `punch` | The same, and white inside the subject changes too: heat maps, facades with openings |
| `none` | Photos, renders and screenshots: the same picture in both themes |

Pictures outside boards (cover, story, steps, gallery) stay the same in both themes unless `coverDark` or `dark` gives them one of the first four values. In an SVG, only colours written as `#rrggbb` change: write `white` or `rgb(18,20,28)` for text that sits on a colour that stays. The rule is in `src/dark.ts`.

`scripts/export-boards.mjs` saves every board as PNG and as PDF with live text, for portfolios and slides.

CV, tools, exhibitions and contacts are in `src/data/profile.json`.

The contour map on the home page reads `public/terrain/contours.json`, generated by `scripts/terrain.py` from open elevation tiles.

## Images from the PDF portfolio

`scripts/extract_pdf.py` extracts the original images from the InDesign PDF (kept locally in `source/`, not committed):

```bash
pip install pymupdf pillow
python3 scripts/extract_pdf.py source/portfolio-2025.pdf
```

It writes the pictures in each project's `images/` folder; `index.md` and `texts/` are not touched. Drawings that are now boards come out again as the old version with its text, which the site does not use.

## Publish

The site is published by Cloudflare at `https://giovannicarlovolpe.com/`. Cloudflare is connected to this repository: every push to `main` runs `npm run build`, then `npx wrangler deploy` uploads `dist/` (settings in `wrangler.jsonc`). The domain is registered and managed on Cloudflare too.

`.github/workflows/deploy.yml` also publishes the site at the old address, `https://giofox96.github.io/website_giofox96/`, until the repository becomes private.
