#!/usr/bin/env bash
set -euo pipefail

root="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$root/backend"

if [[ ! -x .venv/bin/python ]]; then
  python3 -m venv .venv
fi

if ! .venv/bin/python -c "import calibration" >/dev/null 2>&1; then
  .venv/bin/pip install -e ".[dev]"
fi

exec .venv/bin/python -m calibration.api
