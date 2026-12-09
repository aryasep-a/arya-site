import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://aryaseptian.my.id',
  vite: { build: { assetsInlineLimit: 0 } },
});
