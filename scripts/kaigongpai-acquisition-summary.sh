#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")/.."

npx --yes wrangler d1 execute kaigongpai_leads --remote --command "
SELECT
  COUNT(*) AS total_leads,
  COALESCE(SUM(CASE WHEN created_at >= datetime('now', '-7 days') THEN 1 ELSE 0 END), 0) AS leads_last_7_days,
  COALESCE(SUM(CASE WHEN created_at >= datetime('now', '-30 days') THEN 1 ELSE 0 END), 0) AS leads_last_30_days
FROM leads;

SELECT
  status,
  COUNT(*) AS lead_count
FROM leads
GROUP BY status
ORDER BY lead_count DESC, status;

SELECT
  source,
  COUNT(*) AS lead_count
FROM leads
WHERE created_at >= datetime('now', '-30 days')
GROUP BY source
ORDER BY lead_count DESC, source;

SELECT
  substr(created_at, 1, 10) AS lead_date,
  COUNT(*) AS lead_count
FROM leads
WHERE created_at >= datetime('now', '-30 days')
GROUP BY substr(created_at, 1, 10)
ORDER BY lead_date DESC;
"
