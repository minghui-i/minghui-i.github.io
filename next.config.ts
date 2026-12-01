import createMDX from "@next/mdx";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Plain HTML, CSS, and JS in out/, so the site can be hosted on GitHub Pages.
  output: "export",
  // /resume/index.html works on any static host.
  trailingSlash: true,
  // The default image optimizer needs a server.
  images: { unoptimized: true },
  pageExtensions: ["ts", "tsx", "md", "mdx"],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default createMDX({})(nextConfig);
