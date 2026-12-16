// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // The site's full address. The sitemap, robots.txt and share-preview tags
  // use it to build complete links (https://...).
  // Placeholder for now: change it to the real address after deploying (Stage 12).
  site: "https://ayushkjha.vercel.app",

  // Put the CSS straight into the page instead of a separate file.
  // The browser then doesn't wait for an extra download before showing anything.
  build: {
    inlineStylesheets: 'always'
  },

  vite: {
    plugins: [tailwindcss()]
  },

  // Writes sitemap-index.xml on every build, listing all pages
  integrations: [sitemap()]
});
