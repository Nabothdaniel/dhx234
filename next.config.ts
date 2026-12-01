import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import type { NextConfig } from 'next';

// Dependencies are resolved from the parent folder until this project has its own node_modules.
const root = existsSync(resolve(process.cwd(), 'node_modules/next')) ? process.cwd() : resolve(process.cwd(), '..');

/** Static export: `next build` writes plain files to out/ that any static host can serve. */
const config: NextConfig = {
  output: 'export',
  images: { unoptimized: true },
  trailingSlash: true,
  reactStrictMode: true,
  devIndicators: false,
  turbopack: { root },
};

export default config;
