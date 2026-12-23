// Export every board as a finished sheet: PNG at double resolution and a PDF whose text stays text.
//
// Usage: npm run build && npm run preview   (in another terminal)
//        npm install --no-save playwright && npx playwright install chromium
//        node scripts/export-boards.mjs <output folder> [slug …]
//
// Writes <output folder>/<slug>/<board>.png and .pdf. BASE_URL overrides the address of the site.
import { existsSync, mkdirSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';

const { chromium } = createRequire(import.meta.url)('playwright');
const [out, ...only] = process.argv.slice(2);
if (!out) throw new Error('Usage: node scripts/export-boards.mjs <output folder> [slug …]');
const base = process.env.BASE_URL ?? 'http://localhost:4321/website_giofox96/';
const root = path.resolve(import.meta.dirname, '../src/content/projects');
const slugs = readdirSync(root).filter((s) => existsSync(path.join(root, s, 'texts')) && (!only.length || only.includes(s)));
const WIDTH = 1200;

const browser = await chromium.launch();

async function exportProject(slug) {
  const page = await browser.newPage({ viewport: { width: WIDTH, height: 900 }, deviceScaleFactor: 2, colorScheme: 'light' });
  await page.emulateMedia({ media: 'screen', colorScheme: 'light' });
  await page.goto(`${base}projects/${slug}/`);
  // Keep the boards only, and show one at a time.
  const names = await page.evaluate(async () => {
    const boards = [...document.querySelectorAll('.board')];
    document.body.replaceChildren(...boards);
    document.body.style.cssText = 'margin: 0; padding: 0; background: #fff; min-height: 0';
    const style = document.createElement('style');
    style.textContent = 'body::before, body::after { display: none !important } .board:not(.on) { display: none } .board { border: 0 }';
    document.head.append(style);
    for (const img of document.images) { img.sizes = '1200px'; img.loading = 'eager'; }
    await document.fonts.ready;
    return boards.map((b) => b.dataset.board.split('/')[1]);
  });
  const dir = path.join(out, slug);
  mkdirSync(dir, { recursive: true });
  const done = new Set();
  for (const [i, name] of names.entries()) {
    if (done.has(name)) continue;
    done.add(name);
    const height = await page.evaluate(async (n) => {
      const all = [...document.querySelectorAll('.board')];
      all.forEach((b, j) => b.classList.toggle('on', j === n));
      await Promise.all([...all[n].querySelectorAll('img')].map((img) => img.decode()));
      return Math.ceil(all[n].getBoundingClientRect().height);
    }, i);
    await page.locator('.board.on').screenshot({ path: path.join(dir, `${name}.png`) });
    await page.pdf({ path: path.join(dir, `${name}.pdf`), width: `${WIDTH}px`, height: `${height + 1}px`, printBackground: true, pageRanges: '1' });
  }
  await page.close();
  console.log(slug, done.size);
}

const queue = [...slugs];
await Promise.all([0, 1, 2].map(async () => { while (queue.length) await exportProject(queue.shift()); }));
await browser.close();
