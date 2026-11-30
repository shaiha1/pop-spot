-- =====================================================================
-- PopSpot — fix truncated listing descriptions in the live database.
--
-- Background: the live site shows at least one listing description cut
-- off mid-sentence (the Herzliya villa ending in "ימי כיף ב"). The
-- description column itself is `text` (unlimited) and the seed file
-- supabase/seed_demo_spaces.sql already contains the FULL villa text,
-- so the truncation lives in the live database rows, not in the app
-- code — the app renders `space.description` in full. This script
-- restores the full seed text for that listing, and only where the
-- stored text is actually truncated.
--
-- The Jiu-Jitsu academy mentioned in the review (ending in
-- "אקרובטיקה א") is NOT in the repo or in the seed file, so its full
-- text cannot be restored from here. Fix it in the live database via
-- the host dashboard edit form (EditSpace) or with an UPDATE like the
-- one below, using the text the host originally wrote.
--
-- Run in the Supabase SQL Editor. Safe to re-run: the WHERE clause
-- only matches rows whose description is still truncated.
-- =====================================================================

update public.spaces
set description = 'וילה מרשימה עם בריכה מחוממת, גינה גדולה ומטבח מאובזר. אידיאלי לנופש משפחתי, אירועים קטנים וימי כיף בבריכה.'
where slug = 'villa-pool-herzliya'
  and (description like '%ימי כיף ב' or length(description) < 100);
