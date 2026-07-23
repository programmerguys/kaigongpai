#!/usr/bin/env bash
set -euo pipefail

LIMIT="${1:-20}"
if [[ ! "$LIMIT" =~ ^[0-9]+$ ]]; then
  echo "Usage: scripts/list-kaigongpai-leads.sh [limit]" >&2
  exit 2
fi

cd "$(dirname "$0")/.."

npx --yes wrangler d1 execute kaigongpai_leads --remote --command "
SELECT
  created_at,
  status,
  source,
  name,
  contact,
  company,
  substr(need, 1, 120) AS need_preview
FROM leads
ORDER BY created_at DESC
LIMIT ${LIMIT};
"
