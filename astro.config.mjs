import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://aryaseptian.my.id',
  // Static output; Vercel picks up dist/ automatically, /api functions run as-is.
  compressHTML: true,
});
