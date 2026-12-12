-- One result per person, board and day (Pete, 2026-12-12): the first finish of
-- a daily round is the one that counts, so replaying it after a Reset, or on
-- another device, cannot post a better score.

-- Replays already stored: keep each person's first for that board and day.
DELETE FROM results WHERE day IS NOT NULL AND EXISTS (
  SELECT 1 FROM results f
  WHERE f.sub = results.sub AND f.board = results.board AND f.day = results.day
    AND (f.created_at < results.created_at OR (f.created_at = results.created_at AND f.round_id < results.round_id))
);

CREATE UNIQUE INDEX IF NOT EXISTS results_one_per_day ON results (sub, board, day) WHERE day IS NOT NULL;
