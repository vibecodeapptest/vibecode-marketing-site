# VibeCode Marketing Site (Astro)

Static marketing site for **VibeCode Test App**, following the video
stack: **Astro marketing site on Cloudflare Pages**, kept separate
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

## Deploy on Cloudflare Pages

1. Push this folder to its own GitHub repository
   (e.g. `vibecode-marketing-site`).
2. Go to https://dash.cloudflare.com → **Workers & Pages → Create →
   Pages → Connect to Git**, choose the repository.
3. Build settings:
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Build output directory: `dist`
4. Click **Save and Deploy**. Every push to `main` redeploys.
5. Optional, later: add a custom domain in **Custom domains** and
   point the app to a subdomain (e.g. `app.example.com`) in Vercel,
   keeping marketing on the main domain — exactly as the video
   recommends. Update Supabase Auth URL Configuration and the
   Turnstile widget domains if the app domain changes.

No environment variables or secrets are needed for this static site.
