import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwind from "@tailwindcss/vite";
import math from "remark-math";
import katex from "rehype-katex";
const url = new URL(process.env.SITE_URL || "https://shaikamairahmed.com/");
export default defineConfig({
  site: url.origin,
  base: url.pathname,
  trailingSlash: "always",
  integrations: [react(), mdx(), sitemap()],
  vite: { plugins: [tailwind()] },
  markdown: {
    remarkPlugins: [math],
    rehypePlugins: [katex],
    shikiConfig: { theme: "github-dark" },
  },
});
