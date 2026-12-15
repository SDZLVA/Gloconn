# Bright Data engine (separate, removable)

Status: core only. Nothing in the site calls it yet — product mappers (flights / hotels / transport) are added
once the Bright Data product and the allowed sources are decided.

- Env (Vercel): `BRIGHTDATA_API_KEY` (Sensitive), optional `BRIGHTDATA_ZONE`, `BRIGHTDATA_DAILY_CAP` (20), `BRIGHTDATA_MONTHLY_CAP` (300), `BRIGHTDATA_ENGINE=off` = kill switch.
- `fetchViaZone` (Web Unlocker / SERP API) and `scrapeDataset` (Scraper API datasets) in `client.ts`: cache first (Supabase api_cache, 6 h), then the paid allowance (`claimCall("brightdata", daily, monthly)`), then the call (40 s timeout). The key never appears in errors.
- Rule: only use sources whose terms allow it — do not point it at Google, Booking.com or Omio pages.
- Remove: delete this folder and any `features/brightdata` imports; no other code depends on it.
