import path from "node:path";
import { fileURLToPath } from "node:url";
import createMDX from "@next/mdx";
import remarkGfm from "remark-gfm";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  webpack(config) {
    // Without this, webpack may resolve `next-mdx-import-source-file` past this
    // app into `@mdx-js/react`. Its useMDXComponents uses hooks and blows up when
    // MDX calls it from `_createMdxContent` under RSC (minified error: reading 'A').
    config.resolve.alias["next-mdx-import-source-file"] = path.resolve(
      __dirname,
      "mdx-components.tsx",
    );
    return config;
  },
};

const withMDX = createMDX({
  options: {
    remarkPlugins: [remarkGfm],
    rehypePlugins: [],
  },
});

export default withMDX(nextConfig);
