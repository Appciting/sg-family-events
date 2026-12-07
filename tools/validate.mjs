// Checks events.json the same way the app's feed does. Run before every pull request:
//   node tools/validate.mjs
// Exit 1 = something would be dropped or the file is unreadable.
import { readFileSync } from "node:fs";

const CATEGORIES = ["workshop", "show", "outdoor", "exhibition", "community", "sports", "festival", "other"];
const DATE = /^\d{4}-\d{2}-\d{2}$/, TIME = /^([01]\d|2[0-3]):[0-5]\d$/, ID = /^[a-z0-9][a-z0-9-]{1,60}$/;
const min = (t) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5));

function check(e) {
  if (!e || typeof e !== "object") return "not an object";
  if (typeof e.id !== "string" || !ID.test(e.id)) return "id must be lowercase letters, digits and dashes";
  for (const k of ["title", "organiser", "venue"]) if (typeof e[k] !== "string" || !e[k].trim()) return `missing ${k}`;
  if (typeof e.url !== "string" || !e.url.startsWith("https://")) return "url must be https";
  if (e.image != null && (typeof e.image !== "string" || !e.image.startsWith("https://"))) return "image must be https";
  if (typeof e.lat !== "number" || typeof e.lon !== "number" || e.lat < 1.15 || e.lat > 1.49 || e.lon < 103.6 || e.lon > 104.1) return "lat/lon outside Singapore";
  if (!CATEGORIES.includes(e.category)) return `unknown category "${e.category}"`;
  if (!Array.isArray(e.dates) || !e.dates.length || e.dates.length > 92 || !e.dates.every((d) => typeof d === "string" && DATE.test(d) && !Number.isNaN(Date.parse(d)))) return "dates must be 1–92 YYYY-MM-DD strings";
  if (!Array.isArray(e.time) || e.time.length !== 2 || !e.time.every((t) => typeof t === "string" && TIME.test(t)) || min(e.time[1]) <= min(e.time[0])) return 'time must be ["HH:MM","HH:MM"], end after start';
  return null;
}

const file = JSON.parse(readFileSync(new URL("../events.json", import.meta.url), "utf8"));
let bad = 0;
if (typeof file.checked !== "string" || !DATE.test(file.checked)) { console.log('missing "checked": "YYYY-MM-DD"'); bad++; }
if (!Array.isArray(file.events)) { console.log('missing "events" array'); process.exit(1); }
const today = new Date(Date.now() + 8 * 3600_000).toISOString().slice(0, 10);
const ids = new Set();
for (const e of file.events) {
  const p = check(e) ?? (ids.has(e.id) ? "duplicate id" : null);
  ids.add(e?.id);
  if (p) { console.log(`${e?.id ?? "?"}: ${p}`); bad++; continue; }
  if (e.dates.every((d) => d < today)) console.log(`${e.id}: every date is past, remove it`);
}
console.log(`${file.events.length} events, ${bad} problems, checked ${file.checked}`);
process.exit(bad ? 1 : 0);
