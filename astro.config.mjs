import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import vercel from "@astrojs/vercel";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://aryaseptian.my.id",
  output: "server",
  adapter: vercel(),
  integrations: [react(), mdx()],
  vite: { plugins: [tailwindcss()] },
});