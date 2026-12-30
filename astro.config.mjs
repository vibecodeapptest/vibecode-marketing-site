import { defineConfig } from 'astro/config';

// Static marketing site, deployed separately from the app
// (video stack: Astro on Cloudflare Pages, app on Vercel).
export default defineConfig({
  site: 'https://vibecode-test-app.vercel.app',
});
