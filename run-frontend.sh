#!/usr/bin/env bash
set -euo pipefail

root="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$root/frontend"

if [[ ! -d node_modules ]]; then
  npm install
fi

exec npm run dev
