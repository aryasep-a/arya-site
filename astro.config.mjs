import { defineConfig } from 'astro/config';

const isGitHubPages = process.env.GITHUB_PAGES === 'true';

export default defineConfig({
  site: 'https://aryaseptian.my.id',
  base: isGitHubPages ? '/arya-site/' : '/',
  vite: { build: { assetsInlineLimit: 0 } },
});
