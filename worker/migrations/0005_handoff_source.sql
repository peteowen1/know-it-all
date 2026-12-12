-- Where a hand-over parcel came from, so one sender cannot use up the room
-- for everyone: a SHA-256 of the sender's address, never the address itself,
-- and deleted with the parcel when it expires 15 minutes later.
ALTER TABLE handoffs ADD COLUMN src TEXT;
CREATE INDEX IF NOT EXISTS handoffs_src ON handoffs (src);
