import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://aryaseptian.my.id',
  // Static output; content driven by src/data/site.ts (D1-swappable later).
  compressHTML: true,
  integrations: [sitemap()],
});
