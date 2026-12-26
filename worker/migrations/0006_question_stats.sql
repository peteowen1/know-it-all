-- Anonymous per-question hit-rate aggregates for The Saturday Paper ("Only 19% got this right").
CREATE TABLE IF NOT EXISTS weekly_question_stats (
  week_key TEXT NOT NULL,
  q_id TEXT NOT NULL,
  plays INTEGER NOT NULL DEFAULT 0,
  correct INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (week_key, q_id)
);
