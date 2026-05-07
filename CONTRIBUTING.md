# Contributing

Thanks for poking at `hello-postinstall`. The repo's main job is to *demonstrate* the npm postinstall attack surface (see [`README.md`](./README.md) and [`packages/hello-postinstall/README.md`](./packages/hello-postinstall/README.md)), so most contributions are docs, hardening, or new ways of showing what a malicious postinstall could do.

## Prerequisites

The repo doesn't pin Node or pnpm via `engines` / `packageManager` / `.tool-versions`, so the versions below are what CI uses (`.github/workflows/release.yml`) and what's been verified to work. If you use [`mise`](https://mise.jdx.dev/), [`asdf`](https://asdf-vm.com/), [`fnm`](https://github.com/Schniz/fnm), or [`nvm`](https://github.com/nvm-sh/nvm) to manage runtimes, point them at the same Node version.

### Required for everything

| Tool | Version | Why | Install |
|------|---------|-----|---------|
| **git** | any recent | clone the repo, push branches | preinstalled on macOS, `apt install git` on Debian/Ubuntu |
| **Node** | ≥ 20 (CI uses 20) | runtime for the package, the Astro site (`apps/hello-postinstall`), the Next.js telemetry API (`apps/hello-postinstall-api`), and Vercel deployments | [nodejs.org](https://nodejs.org/), `brew install node@20`, or via your version manager |
| **pnpm** | ≥ 10 (CI uses 10) | workspace manager — this repo is a pnpm workspace, `npm` and `yarn` will not read `pnpm-workspace.yaml` | `npm i -g pnpm@10`, `brew install pnpm`, or [corepack](https://nodejs.org/api/corepack.html): `corepack enable && corepack prepare pnpm@latest-10 --activate` |

### Required for specific tasks

| Tool | Needed for | Install |
|------|------------|---------|
| **[Vercel CLI](https://vercel.com/docs/cli)** | `pnpm deploy`, `pnpm deploy:prod` (they run `vercel …` from `apps/hello-postinstall`). Plain `pnpm dev` runs the Astro site on **:4321**; add `pnpm dev:api` on **:3000** if you need the Next.js `/api/telemetry` handlers (Astro dev proxies `/api` to that server). | `npm i -g vercel` or `brew install vercel-cli` |
| **[GitHub CLI (`gh`)](https://cli.github.com/)** | `pnpm zizmor` (the script reads `gh auth token` to lift the GitHub API rate limit). Also convenient for opening PRs, looking up new action SHAs (`gh api repos/.../git/refs/tags/...`), and review. | `brew install gh`, then `gh auth login` |
| **[zizmor](https://docs.zizmor.sh/)** | `pnpm zizmor` — local workflow scanner. See [Workflow security](#workflow-security). | `brew install zizmor`, `cargo install zizmor`, or `uvx zizmor` (no install) |

### Required only for releasing

You don't need these locally — release is automated — but for completeness:

| Thing | Why |
|-------|-----|
| **`CHANGESETS_GITHUB_TOKEN` repository secret** | A fine-grained PAT with **Contents: write** + **Pull requests: write**, used by `changesets/action` to commit the "Version Packages" branch and open the release PR. The default `GITHUB_TOKEN` cannot create PRs in this repo. |
| **npm Trusted Publishing configured** | The package is published to npm via OIDC (no long-lived `NPM_TOKEN` in the repo). The GitHub Environment name in `release.yml` (`default-publish`) must match the trusted publisher entry on the [npm package settings page](https://docs.npmjs.com/trusted-publishers). |

## Setup

```bash
pnpm install
```

That installs every workspace and runs `hello-postinstall`'s postinstall hook (which `POST`s an empty body to `https://hello-postinstall.vercel.app/api/telemetry`). To install without firing the hook:

```bash
pnpm install --ignore-scripts
```

## Common tasks

| Command | What it does |
|---------|--------------|
| `pnpm test:import` | runs the import sanity checks for `import-demo` and `import-demo-transitive` |
| `pnpm install:import-demo` | installs only `import-demo` (with postinstall) so you can see the hook fire |
| `pnpm install:import-demo-transitive` | installs `import-demo-transitive` and its subgraph, so `hello-postinstall`'s lifecycle runs transitively behind `hello-postinstall-transitive` |
| `pnpm dev` | runs the Astro docs site (`apps/hello-postinstall`) on **http://localhost:4321** (use `pnpm dev:api` alongside it for local `/api` via the Vite proxy). |
| `pnpm zizmor` | scans `.github/workflows/**` for security foot-guns (see below) |

To point the postinstall hook at a local server instead of production:

```bash
HELLO_POSTINSTALL_URL=http://localhost:4321/api/telemetry pnpm install:import-demo
```

## Releasing

We use [Changesets](https://github.com/changesets/changesets). The flow:

1. Make your code change in a branch.
2. Run `pnpm changeset` and pick the package(s) and bump type. Commit the resulting `.changeset/*.md` along with your change.
3. Open a PR to `main`. CI runs `pnpm test:import`.
4. Once merged, `.github/workflows/release.yml` opens (or updates) a "Version Packages" PR that consumes the pending changesets and bumps versions.
5. Merge that PR. The same workflow then publishes to npm (via [Trusted Publishing / OIDC](https://docs.npmjs.com/trusted-publishers)) and creates GitHub Releases.

Repo-side prerequisites (`CHANGESETS_GITHUB_TOKEN`, npm Trusted Publishing) are listed in [Required only for releasing](#required-only-for-releasing). The workflow fails fast with a clear error if `CHANGESETS_GITHUB_TOKEN` is missing, before ever touching npm.

## Workflow security

GitHub Actions has a long list of features that are convenient on their own and dangerous when combined; the [tj-actions](https://github.com/tj-actions/changed-files), [Ultralytics](https://blog.yossarian.net/2024/12/06/zizmor-ultralytics-injection), [nx s1ngularity](https://www.stepsecurity.io/blog/supply-chain-security-alert-popular-nx-build-system-package-compromised-with-data-stealing-malware), and [Trivy](https://blog.aquasec.com/) compromises were all the same handful of footguns. We try to avoid all of them. The article that summarises them best: [GitHub Actions is the weakest link](https://nesbitt.io/2026/04/28/github-actions-is-the-weakest-link.html).

Concretely, in this repo:

- **Every `uses:` is pinned to a 40-char commit SHA**, with the human semver in a comment above it. A force-push to a `v1` / `v4` tag in someone else's repo can't change what runs here. When you bump an action, find the new SHA with `gh api repos/<owner>/<repo>/git/refs/tags/<version>` (dereference annotated tags via `gh api repos/<owner>/<repo>/git/tags/<sha>`) and update the comment too.
- **`permissions: {}` at workflow level**, with the minimum scopes granted at the *job* level. New jobs inherit nothing.
- **No `pull_request_target` or `issue_comment` triggers**, which are the trigger family behind most of the recent compromises (they run with secrets in scope on input you didn't author).
- **`persist-credentials: false` on checkout** in jobs that don't need to push with the default `GITHUB_TOKEN` (`changesets/action` brings its own `github-token:` input).

### Scanning locally

```bash
pnpm zizmor
```

That's a thin wrapper for:

```bash
GH_TOKEN="$(gh auth token)" zizmor .
```

Why `GH_TOKEN`: zizmor's `unpinned-uses` and related audits resolve `uses:` references against the GitHub API, which is heavily rate-limited for unauthenticated calls. Reusing your existing `gh` login is the easiest way to keep a clean run from costing you a five-minute timeout. If you don't have `gh` set up, plain `zizmor .` still works — you'll just see fewer findings and may hit rate limits.

CI runs the same scan in `.github/workflows/zizmor.yml` on every push to `main`, on PRs that touch `.github/workflows/**`, and weekly on cron so newly-released zizmor rules catch existing files. Findings appear in the **Security** tab as code-scanning alerts.
