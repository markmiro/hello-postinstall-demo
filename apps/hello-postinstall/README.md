# hello-postinstall (site + telemetry)

The public site is an [Astro](https://astro.build) + [MDX](https://mdxjs.com) static build (fully server-rendered HTML for SEO). The **package install switcher** is a plain Astro component (radio + CSS `:has`) so every install command appears in the DOM with no client framework.

The **Next.js** app in `apps/hello-postinstall-api` exposes `POST /api/telemetry` exactly as before. In production, configure a Vercel **rewrite** from the Astro project to that deployment (see `vercel.json` in this folder; update the destination hostname to match your API project name).

## Local dev

Run the site and the API on two terminals (Astro proxies `/api` to the API app on port **3000**):

```bash
pnpm install
pnpm --filter hello-postinstall-api dev       # http://localhost:3000
pnpm --filter hello-postinstall-vercel-app dev # http://localhost:4321
```

The published `hello-postinstall` package’s postinstall script uses `http://localhost:4321/api/telemetry` in development so hitting the site dev server exercises the same path as production (after the rewrite).

## Try the API

```bash
curl -sS https://hello-postinstall.vercel.app/api/telemetry \
  -X POST -H "Content-Type: application/json" -d '{}' | jq .
```

## Deploy to Vercel

1. **Docs site** — import the repo with **Root Directory** `apps/hello-postinstall` (Astro).
2. **Telemetry API** — add a second project with **Root Directory** `apps/hello-postinstall-api` (Next.js).

Point the site project’s rewrite at the API deployment URL, or adjust `vercel.json` to match your chosen API hostname.

## Stack

Astro 5, `@astrojs/mdx`, Tailwind CSS v4 (`@tailwindcss/vite`, `@tailwindcss/typography`), Inter via `@fontsource-variable/inter`.
