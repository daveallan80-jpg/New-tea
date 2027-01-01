TEA TRACKER 2027 — CLOUDFLARE WORKERS + D1

Shared app: both devices use the same URL and family access code. Entries live in one Cloudflare D1 database.

DEPLOY USING WRANGLER (requires a computer with Node.js)
1. Install Node.js, open a terminal in this project folder.
2. Run: npm install
3. Run: npx wrangler login
4. Create database: npx wrangler d1 create tea-tracker-2027
5. Copy the database_id from the output into wrangler.toml, replacing REPLACE_WITH_DATABASE_ID.
   Keep binding = "DB" and database_name = "tea-tracker-2027".
6. Create the table remotely: npx wrangler d1 execute tea-tracker-2027 --remote --file=./schema.sql
7. Set a private shared access code (use 12+ characters): npx wrangler secret put ACCESS_CODE
   Paste the code when prompted. Do not put it in source files.
8. Deploy: npx wrangler deploy
9. Open the workers.dev URL printed by Wrangler on both devices.
10. Enter the same access code on both devices.
11. On iPad Safari: Share > Add to Home Screen.

FEATURES
- Individual timestamped cup records stored centrally.
- Shared scoreboard, today's count, monthly totals and history.
- Remove individual entries, undo most recent entry, export CSV.
- Both devices refresh automatically every 15 seconds and after each change.

SECURITY AND DATA
- This uses one shared access code, not separate accounts. Anyone with both URL and code can view, add and delete entries.
- Keep the code private. If changed in Cloudflare, both devices must enter the new code.
- Times are stored in UTC and shown in each device's local time.
- New cups are accepted only during calendar year 2027.
- Export CSV periodically as a backup.
