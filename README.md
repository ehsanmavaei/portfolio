# Ehsan Mavaei — Portfolio

Personal portfolio in English and Persian, built with Next.js and exported as a static site.

Bilingual (English `/en/` and Persian `/fa/`) portfolio for Ehsan Mavaei. It is a Next.js static export deployed to Cloudflare Workers with Wrangler.

![English homepage](docs/homepage-en.webp)

Live site: [https://ehsanmavaei.ir](https://ehsanmavaei.ir)

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000/en/](http://localhost:3000/en/) or [http://localhost:3000/fa/](http://localhost:3000/fa/).

## Scripts

- `npm run dev` — start the local development server
- `npm run lint` — run ESLint
- `npx tsc --noEmit` — typecheck
- `npm run build` — generate icons and Open Graph images, then write a static export to `./out`
- `npx wrangler deploy` — deploy `./out` to Cloudflare Workers

## Build and deploy

```bash
npm run build
npx wrangler deploy
```

`wrangler.jsonc` serves the `./out` directory as Worker assets. For a production build, set `NEXT_PUBLIC_SITE_URL` to the canonical origin (for example `https://ehsanmavaei.ir`) so metadata and the sitemap use the live host.
