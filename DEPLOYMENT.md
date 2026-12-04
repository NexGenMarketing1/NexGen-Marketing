# Deploying NexGen Marketing to Vercel

Everything required for static production hosting on Vercel is already configured and verified (`vercel.json`, `dist/` build output, `public/assets/aistudio/` media assets, `public/robots.txt`, and SEO meta tags).

## Pre-Configured Vercel Settings
- **Framework Preset**: Vite (`framework: "vite"` in `vercel.json`)
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **SPA Routing & Assets**: Clean rewrites route app URLs to `index.html` while preserving static asset paths (`/assets/...` and `/robots.txt`).
- **Environment Variables**: None required for the static website (`GEMINI_API_KEY` is only needed if you add server-side AI features later).

## Option 1: Deploy via GitHub + Vercel Dashboard (Recommended)
1. Push this project folder to a GitHub, GitLab, or Bitbucket repository.
2. Open the [Vercel Dashboard](https://vercel.com), click **Add New → Project**, and import your repository.
3. Keep the default detected settings (`npm run build` and `dist`) and click **Deploy**.
4. After deployment, optionally bind your custom domain under **Project Settings → Domains**.

## Option 2: Deploy via Vercel CLI
```bash
npm install
npm run build
npx vercel --prod
```

## Updating Agency Content Later
All agency copy, leadership LinkedIn profiles, services, and case studies are centralized in `src/data/agencyData.ts`. Any media placed inside `public/assets/` is automatically copied into `dist/assets/` during `npm run build`.
