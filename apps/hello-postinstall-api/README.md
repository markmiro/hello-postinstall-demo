# hello-postinstall-api

Minimal [Next.js](https://nextjs.org) deployment that only serves `/api/telemetry` for the npm package [`hello-postinstall`](https://www.npmjs.com/package/hello-postinstall).

Deploy as a separate Vercel project (root directory `apps/hello-postinstall-api`). The Astro site proxies `/api/*` to this app in production via `vercel.json` rewrites on the docs project.

## Local dev

```bash
pnpm install
pnpm --filter hello-postinstall-api dev
```
