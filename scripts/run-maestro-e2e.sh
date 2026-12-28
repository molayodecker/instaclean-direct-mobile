#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

if ! lsof -i :8082 -sTCP:LISTEN >/dev/null 2>&1; then
  echo "Metro is not listening on 8082. In another terminal run: pnpm start"
  exit 1
fi

pnpm ios:connect
maestro test .maestro/smoke-sign-in.yaml