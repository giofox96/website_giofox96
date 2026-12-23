import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// GitHub Pages with a custom domain (Settings > Pages > Custom domain), so the site is served from the root.
export default defineConfig({
  site: 'https://giovannicarlovolpe.com',
  trailingSlash: 'always',
  integrations: [sitemap()],
  image: {
    responsiveStyles: false,
  },
});
