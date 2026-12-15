import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Detect if we're running on Cloudflare Pages
const isCloudflarePages = process.env.CF_PAGES === 'true';
// For Cloudflare Pages, use the CLOUDFLARE_PAGES_URL environment variable if available
// Otherwise, fallback to GitHub Pages URL
const site = 'https://runfun-web.com';
// Use root path '/' for all deployments
const base = '/';

export default defineConfig({
  site,
  base,
  output: 'static',
  build: {
    assets: '_assets'
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
