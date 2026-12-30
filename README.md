# VibeCode Marketing Site (Astro)

Static marketing site for **VibeCode Test App**, following the video
stack: **Astro marketing site on Cloudflare (Workers static assets)**, kept separate
from the Next.js app on Vercel
(https://vibecode-test-app.vercel.app). Either can change or go down
without taking the other with it.

Pages: landing (`/`), features, placeholder pricing (no Stripe, no
payment/checkout links, no financial information collected),
`/privacy`, `/terms` (Termageddon-style placeholders — replace with
generated policies before charging users). CTAs link to the live
app's `/signup` and `/login`.

## Run locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs dist/
npm run preview
```

## Deploy on Cloudflare (Workers static assets)

This site deploys as a Cloudflare Worker with static assets only:
`wrangler.jsonc` points `assets.directory` at `./dist` and
deliberately has **no `main` entry point**. Without that config,
Cloudflare serves its default "Hello world" Worker instead of the
Astro site.

Deploy command:

```bash
npm run build && npx wrangler deploy
```

1. Push this folder to its own GitHub repository
   (e.g. `vibecode-marketing-site`), including `wrangler.jsonc`.
2. In https://dash.cloudflare.com → **Workers & Pages**, connect
   the repository (Workers Builds) or deploy from your machine with
   the command above after `npx wrangler login`.
3. Build settings if Cloudflare asks:
   - Build command: `npm run build`
   - Deploy command: `npx wrangler deploy`
   - (Combined: `npm run build && npx wrangler deploy`)
4. Every push to `main` redeploys when using Workers Builds.
5. Optional, later: add a custom domain and point the app to a
   subdomain (e.g. `app.example.com`) in Vercel, keeping marketing
   on the main domain — exactly as the video recommends. Update
   Supabase Auth URL Configuration and the Turnstile widget
   domains if the app domain changes.

No environment variables or secrets are needed for this static site.
