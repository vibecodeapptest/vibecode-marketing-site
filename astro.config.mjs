import { defineConfig } from 'astro/config';

// Static marketing site, deployed separately from the app
// (video stack: Astro on Cloudflare Workers static assets, app on Vercel).
export default defineConfig({
  site: 'https://vibecode-marketing-site.vibecodeapptest.workers.dev',
});
