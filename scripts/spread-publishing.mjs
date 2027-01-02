// Spread scheduled articles across the US Eastern daytime window.
//
// Articles are scheduled with a date-only pubDate (e.g. 2027-01-03),
// which Astro coerces to midnight UTC, so a whole day's batch used to
// go live at once on the first redeploy after midnight UTC.
// This script rewrites each future date-only pubDate to a full UTC
// datetime, spreading that day's articles evenly (centered slots)
// across 6:00am-10:00pm America/New_York, DST-aware:
//   15/day -> every ~64 min, 6:32am-9:28pm ET
//   50/day -> every ~19 min, 6:10am-9:50pm ET (25-min spacing cannot
//             fit 50 posts inside a 16-hour window)
// Idempotent: articles that already carry a time (including explicit
// admin publish times) are left untouched, so rerunning is a no-op
// and new date-only batches get spread on the next hourly redeploy.
// Usage: node scripts/spread-publishing.mjs [--dry-run]
import fs from 'node:fs';
import path from 'node:path';
const BLOG_DIR = 'src/content/blog';
const TZ = 'America/New_York';
const START_MIN = 6 * 60;   // 6:00am ET
const END_MIN = 22 * 60;    // 10:00pm ET
const dryRun = process.argv.includes('--dry-run');
const partsFmt = new Intl.DateTimeFormat('en-US', {
  timeZone: TZ, hourCycle: 'h23',
  year: 'numeric', month: '2-digit', day: '2-digit',
  hour: '2-digit', minute: '2-digit', second: '2-digit',
});
function etParts(date) {
  const o = {};
  for (const p of partsFmt.formatToParts(date)) o[p.type] = Number(p.value);
  return o;
}
const pad = (n) => String(n).padStart(2, '0');
const nowParts = etParts(new Date());
const etToday = `${nowParts.year}-${pad(nowParts.month)}-${pad(nowParts.day)}`;
const etNowMin = nowParts.hour * 60 + nowParts.minute;
// UTC instant for a wall-clock time (minutes after midnight) in ET on dateStr.
function etToUtc(dateStr, minutes) {
  const [y, m, d] = dateStr.split('-').map(Number);
  const target = Date.UTC(y, m - 1, d, 0, minutes);
  let guess = target;
  for (let i = 0; i < 3; i++) {
    const p = etParts(new Date(guess));
    const seen = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
    guess += target - seen;
  }
  return new Date(guess);
}
const hhmm = (min) => `${pad(Math.floor(min / 60))}:${pad(min % 60)}`;
const byDate = new Map();
for (const file of fs.readdirSync(BLOG_DIR).filter((f) => f.endsWith('.md')).sort()) {
  const full = path.join(BLOG_DIR, file);
  const text = fs.readFileSync(full, 'utf8');
  if (/^draft:\s*true\s*$/m.test(text)) continue;
  const match = text.match(/^pubDate:\s*"?(\d{4}-\d{2}-\d{2})"?\s*$/m);
  if (!match) continue; // already a datetime, or no pubDate
  const date = match[1];
  // Future days always; today only before the window opens, so
  // articles already live are never unpublished by a late run.
  if (date < etToday || (date === etToday && etNowMin >= START_MIN)) continue;
  if (!byDate.has(date)) byDate.set(date, []);
  byDate.get(date).push({ file, full, text });
}
let changed = 0;
for (const [date, items] of [...byDate.entries()].sort()) {
  const n = items.length;
  const slot = (END_MIN - START_MIN) / n;
  console.log(`${date}: ${n} article(s), every ~${Math.round(slot)} min ET`);
  items.forEach((item, i) => {
    const minutes = Math.round(START_MIN + (i + 0.5) * slot);
    const iso = etToUtc(date, minutes).toISOString().replace(/\.000Z$/, 'Z');
    console.log(`  ${hhmm(minutes)} ET  ${iso}  ${item.file}`);
    if (!dryRun) {
      fs.writeFileSync(item.full, item.text.replace(
        /^pubDate:\s*"?\d{4}-\d{2}-\d{2}"?\s*$/m, `pubDate: ${iso}`));
    }
    changed++;
  });
}
console.log(changed === 0
  ? 'No future date-only scheduled articles to spread.'
  : `${dryRun ? 'Would spread' : 'Spread'} ${changed} article(s).`);
