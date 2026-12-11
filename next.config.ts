import type { NextConfig } from "next";
import { existsSync } from "node:fs";
import path from "node:path";

// The Download CV button turns on automatically once this file exists in /public.
const CV_FILE = "Shahed_Mohamed_Al_Swiket_CV.pdf";
const cvAvailable = existsSync(path.join(process.cwd(), "public", CV_FILE));

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  env: {
    NEXT_PUBLIC_CV_AVAILABLE: cvAvailable ? "1" : "",
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
