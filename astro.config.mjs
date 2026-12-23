import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The site lives at the root of its own domain, built by Cloudflare. The GitHub Actions build
// still serves the old project address, giofox96.github.io/website_giofox96/.
const githubPages = process.env.GITHUB_ACTIONS === 'true';

export default defineConfig({
  site: githubPages ? 'https://giofox96.github.io' : 'https://giovannicarlovolpe.com',
  base: githubPages ? '/website_giofox96' : '/',
  trailingSlash: 'always',
  integrations: [sitemap()],
  image: {
    responsiveStyles: false,
    // Sharp, plus the dark versions of the drawings.
    service: { entrypoint: './src/image-service.ts' },
  },
});
