import { defineConfig } from 'astro/config';

export default defineConfig({
  // Static output; Vercel picks up dist/ automatically, /api functions run as-is.
  compressHTML: true,
});
