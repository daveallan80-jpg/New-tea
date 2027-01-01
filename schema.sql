CREATE TABLE IF NOT EXISTS tea_entries (id TEXT PRIMARY KEY, person TEXT NOT NULL CHECK (person IN ('Dave','Sophie')), created_at TEXT NOT NULL);
CREATE INDEX IF NOT EXISTS idx_tea_entries_created_at ON tea_entries(created_at);
