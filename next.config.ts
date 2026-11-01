import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static HTML export — the `out/` folder deploys as-is to Vercel, Netlify or any static host
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
  // Pin the project root so stray lockfiles in parent folders are never picked up
  turbopack: { root: path.resolve(__dirname) },
};

export default nextConfig;
