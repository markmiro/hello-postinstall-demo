#!/usr/bin/env bash
# Install deps for import-demo-transitive and its subgraph (hello-postinstall-transitive → hello-postinstall).
set -euo pipefail
cd "$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
exec pnpm install --filter import-demo-transitive...
