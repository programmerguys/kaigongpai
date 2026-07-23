CREATE TABLE IF NOT EXISTS leads (
  id TEXT PRIMARY KEY,
  created_at TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new',
  source TEXT NOT NULL,
  page_url TEXT NOT NULL,
  name TEXT NOT NULL,
  contact TEXT NOT NULL,
  company TEXT,
  need TEXT,
  referrer TEXT,
  user_agent TEXT,
  cf_country TEXT,
  ip_hash TEXT
);

CREATE INDEX IF NOT EXISTS idx_leads_created_at ON leads (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_leads_status ON leads (status);
