import path from "node:path";
import { fileURLToPath } from "node:url";

import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import remarkGfm from "remark-gfm";
import tailwindcss from "@tailwindcss/vite";

const SITE = "https://hello-postinstall.vercel.app";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @see https://docs.astro.build/en/guides/environment-variables/#intellisense-for-typescript */
export default defineConfig({
  site: SITE,
  integrations: [
    mdx({
      remarkPlugins: [remarkGfm],
    }),
    sitemap(),
  ],
  vite: {
    plugins: [tailwindcss()],
    server: {
      proxy: {
        "/api": {
          target: "http://localhost:3000",
          changeOrigin: true,
        },
      },
    },
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "src"),
      },
    },
  },
});
