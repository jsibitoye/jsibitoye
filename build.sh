#!/usr/bin/env bash
set -euo pipefail

# Render's build command. The package-manager version is pinned in package.json.
corepack enable
pnpm install --frozen-lockfile --prod=false
pnpm run build
pnpm run check
