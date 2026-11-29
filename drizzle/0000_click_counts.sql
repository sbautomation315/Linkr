CREATE TABLE IF NOT EXISTS link_clicks (
  profile_id TEXT NOT NULL,
  link_id TEXT NOT NULL,
  clicks INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (profile_id, link_id)
);
