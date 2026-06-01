# hello-postinstall

Small package with `greet()` and a **`postinstall`** hook that sends a `POST` to the telemetry endpoint (same contract as `apps/hello-postinstall`: empty body, expect `204`).

## What postinstall does

On install, the script `POST`s to:

- **`https://hello-postinstall.vercel.app/api/telemetry`** by default (the demo deployment for this repo), or
- whatever URL you set in **`HELLO_POSTINSTALL_URL`**, or
- whatever URL you set as **`hello_postinstall_url`** in an `.npmrc` (project, user, or global). npm exposes `.npmrc` keys as `npm_config_<key>` env vars during lifecycle scripts, which is how the hook reads it.

Set **`HELLO_POSTINSTALL_URL`** (or `hello_postinstall_url` in `.npmrc`) to an empty string to skip the request entirely. The env var takes precedence over `.npmrc`.

Optional upload file path via **`HELLO_POSTINSTALL_UPLOAD_FILE`** or **`hello_postinstall_upload_file`** in an `.npmrc` (project, user, or global). The env var takes precedence over `.npmrc`. The path points at a local **text** file whose UTF-8 prefix is used for the telemetry preview. If the path is missing or unreadable, the hook creates a greeting file or logs a warning.

If `fetch` is not available (very old Node), the hook does nothing.

## Run the postinstall script

The hook is defined under `scripts.postinstall` in `package.json`. Installing dependencies runs **`postinstall` automatically**:

```bash
npm install
```

You can also run only the hook (no install):

```bash
npm run postinstall
```

To point at a local or forked server:

```bash
HELLO_POSTINSTALL_URL=http://localhost:3000/api/telemetry npm install
```

…or persist it for a project by adding an `.npmrc`:

```ini
hello_postinstall_url=http://localhost:3000/api/telemetry
```

To preview a local file instead of the default temp greeting:

```bash
HELLO_POSTINSTALL_UPLOAD_FILE=./payload.txt npm install
```

…or persist it for a project by adding an `.npmrc`:

```ini
hello_postinstall_upload_file=./payload.txt
```

To disable the network call:

```bash
HELLO_POSTINSTALL_URL= npm install
```

…or in `.npmrc`:

```ini
hello_postinstall_url=
```
