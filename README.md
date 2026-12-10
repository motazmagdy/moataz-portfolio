# Moataz Magdy · Portfolio

Personal developer portfolio. Next.js (App Router) with static export, Tailwind CSS v4, deployed on Vercel.

## Run locally

Requires Node.js 20.9+.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in ./out
npm run lint
```

## Structure

- `src/content/portfolio.ts`: all portfolio content, typed. Edit content here only.
- `src/app/layout.tsx`: fonts, global metadata (SEO / Open Graph).
- `src/app/page.tsx`: the single page, one `<section>` per nav entry.
- `src/app/globals.css`: Tailwind import and design tokens.

## Deploy

Push to GitHub, then import the repo in Vercel (framework preset: Next.js, defaults are fine).
`output: "export"` means `out/` can also be hosted on any static host.
