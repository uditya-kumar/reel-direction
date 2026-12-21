// Check a direction brief's hit list against the voice, its own budgets and the energy rules, and (with --coverage)
// check that a built reel implements every hit or logs why not.
//
// Usage:
//   node hits.mjs <projectDir | direction.md> [--words <words.json>] [--fps 30] [--write] [--coverage] [--require-scenes]
//
// The hit list is the ```hits fenced block at the end of direction.md (SKILL.md → "Hit list"):
//   # budget glint 3, dust 2, impact 2      effect budget (counts rows whose move names the effect)
//   # run H21-H27                            a declared escalation run (exempt from the "wall" rule)
//   id  | t     | cue        | E | element      | move                     | spec
//   H01 | 0.17  | —          | 4 | crate        | land heavy cardboard     | drop 240 px (8 f), e 0.06, kick 4 px, settle y 0 → −5 → 0 over 4, 6 f
//   H02 | 5.18  | no -3f     | 1 | everything   | freeze                   | 3 f
//   H03 | 8.96  | browser#2  | 3 | phone        | [MI: touch] tap          | ...
// cue = the spoken word as words.json has it (case and punctuation ignored), optional "#n" for the nth occurrence and
// an optional frame offset "-3f" / "+2f"; "—" or "-" = not tied to a word.
//
// Checks (errors exit 1, warnings don't):
//   error  a hit whose time is more than 1 frame off its cue word (+ offset), or whose cue word isn't spoken
//   error  duplicate ids, E outside 1..5, malformed rows, an effect used more often than its budget
//   error  a landing / drop / throw / slam / fall with no mass class (feather / light / medium / heavy)
//   warn   energy: not normally one E5, E5 outside 55–80% of the reel, no E4+ in the first 2.5 s, more than 4 s without
//          an E3+, more than 3 hits in 1 s outside a declared run, no 0.3 s valley before an E4+, the same accent on two
//          rows in a row
// --fix       rewrites direction.md in place: a cue error whose nearest spoken occurrence is within 0.5 s gets that
//             occurrence's "#n" and exact time; the "- **Energy line:**" line gets the computed line; each "# budget"
//             count drops to what the list actually uses. Then it re-runs the check and exits with its result.
// --vocab     prints the words the checks understand (physical moves, mass classes, accents, cue syntax) and exits
// --write     writes <project>/script/hits.json (the parsed list, absolute seconds and frames) for the scene builder
// --coverage  scans <project>/scripts/scenes/*.cjs for hit ids (a "// H07" comment on the tween that implements it);
//             every missing id must be listed in <project>/direction-deviations.md as "H07 — <reason>", or it's an error;
//             each missing id also gets a "→" to-do line with the scene (from script/timing.json) and local time that plays it
import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const flag = (k) => args.includes(k);
const opt = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; };
const fps = Number(opt("--fps", 30));
if (flag("--vocab")) {
  console.log(`physical moves (need a mass class): land lands landing drop drops dropped throw throws thrown toss slam slams fall falls stack
mass classes: feather · light · medium · heavy   (physics.md §3; the material is free text, e.g. "land medium metal dust")
accents (counted, budget them): sheen glint dust after-image "speed line" flash shockwave ripple smear
budget: any effect word in the move column can be budgeted: "# budget sheen 4, freeze 2, short stack 2, dust 24"
scenes: "# scene S01 H01-H07" groups consecutive hit rows; --require-scenes requires full coverage
runs: "# run H07-H08" exempts a burst from the 3-hits-in-1-s rule
cue: the spoken word as words.json has it (case/punctuation ignored), "#n" = nth occurrence counted over the whole reel,
     "+4f" / "-3f" = frame offset, "—" = not tied to a word. E: 1..5, exactly one E5 at 55-80% of the reel.`);
  process.exit(0);
}
const src = args.find((a, i) => !a.startsWith("--") && !(i > 0 && ["--words", "--fps"].includes(args[i - 1])));
if (!src) { console.error("usage: node hits.mjs <projectDir | direction.md> [--words words.json] [--write] [--coverage] [--require-scenes]"); process.exit(2); }

let proj = null, dirFile = null;
if (fs.statSync(src).isDirectory()) {
  proj = src;
  dirFile = ["direction.md", "script/direction.md", "storyboard/direction.md"].map((p) => path.join(src, p)).find((p) => fs.existsSync(p));
  if (!dirFile) { console.error(`no direction.md in ${src} (looked in ./, script/, storyboard/)`); process.exit(2); }
} else {
  dirFile = src;
  const d = path.dirname(path.resolve(src));
  proj = ["script", "storyboard"].includes(path.basename(d)) ? path.dirname(d) : d;
}

const errors = [], warns = [], todos = [];
const err = (m) => errors.push(m), warn = (m) => warns.push(m);
const f = (x) => Math.round(x * fps);
const t2 = (x) => x.toFixed(2);

// ---- parse the ```hits block ----
const md = fs.readFileSync(dirFile, "utf8").replace(/\r\n/g, "\n");
const m = md.match(/```hits\n([\s\S]*?)```/);
if (!m) { console.error(`${dirFile}: no \`\`\`hits block. Add the hit list (reel-direction SKILL.md → "Hit list").`); process.exit(1); }
const budget = {}, runs = [], hits = [];
for (const [k, raw] of m[1].split("\n").entries()) {
  const line = raw.trim();
  if (!line) continue;
  if (line.startsWith("#")) {
    const b = line.match(/^#\s*budget\s+(.+)$/i);
    if (b) for (const part of b[1].split(",")) { const [name, n] = part.trim().split(/\s+(?=\d+$)/); if (name && n) budget[name.toLowerCase()] = Number(n); }
    const r = line.match(/^#\s*run\s+(H\d+)\s*[-–]\s*(H\d+)/i);
    if (r) runs.push([r[1].toUpperCase(), r[2].toUpperCase()]);
    continue;
  }
  const c = line.replace(/^\|/, "").replace(/\|$/, "").split("|").map((x) => x.trim());
  if (/^id$/i.test(c[0]) || /^-+$/.test(c[0].replace(/:/g, ""))) continue;
  if (c.length < 6) { err(`hits line ${k + 1}: expected "id | t | cue | E | element | move | spec", got "${line}"`); continue; }
  const [id, t, cue, E, element, move, ...rest] = c;
  const h = { id: id.toUpperCase(), t: Number(t), cue, E: Number(E), element, move, spec: rest.join(" | ") };
  if (!/^H\d{2,3}$/.test(h.id)) err(`hits line ${k + 1}: id "${id}" should look like H01`);
  if (!Number.isFinite(h.t)) err(`${h.id}: time "${t}" is not a number of seconds`);
  if (!(h.E >= 1 && h.E <= 5 && Number.isInteger(h.E))) err(`${h.id}: E "${E}" must be 1..5`);
  hits.push(h);
}
if (!hits.length) { console.error("the hits block has no rows"); process.exit(1); }
const ids = new Set();
for (const h of hits) { if (ids.has(h.id)) err(`${h.id}: duplicate id`); ids.add(h.id); }
hits.forEach((h, i) => { if (i && h.t < hits[i - 1].t - 1e-6) warn(`${h.id} (${t2(h.t)}) is earlier than the row above it; keep the list in time order`); });

// Validate declared scenes in row order. Legacy briefs can omit all markers.
const markers = m[1].split("\n").map(s => s.trim()).filter(s => /^#\s*scene\b/i.test(s));
if (!markers.length && flag("--require-scenes")) err("missing scene markers: use # scene S01 H01-H07");
const positions = new Map(hits.map((h, i) => [h.id, i]));
const sceneIds = new Set();
let nextRow = 0;
for (const marker of markers) {
  const match = marker.toUpperCase().match(/^#\s*SCENE\s+(S\d{2,})\s+(H\d{2,3})\s*[-–]\s*(H\d{2,3})$/);
  if (!match) { err("invalid scene marker: " + marker); continue; }
  const [, id, first, last] = match;
  if (sceneIds.has(id)) err(id + ": duplicate scene");
  sceneIds.add(id);
  const start = positions.get(first), endRow = positions.get(last);
  if (start === undefined || endRow === undefined) { err(id + ": unknown scene endpoint in " + marker); continue; }
  if (endRow < start) { err(id + ": reversed scene range"); continue; }
  if (start !== nextRow) err(id + ": scene gap, overlap or incorrect order at " + first);
  nextRow = endRow + 1;
}
if (markers.length && nextRow < hits.length) err("unassigned scene hits starting at " + hits[nextRow].id);

// ---- words ----
const wordsPath = opt("--words") || ["assets/audio/words.json", "assets/audio/transcript.json"].map((p) => path.join(proj, p)).find((p) => fs.existsSync(p));
let words = null;
if (wordsPath && fs.existsSync(wordsPath)) {
  let d = JSON.parse(fs.readFileSync(wordsPath, "utf8"));
  if (!Array.isArray(d)) d = d.words || d.segments || d.items || [];
  words = d.map((w) => ({ t: String(w.text ?? w.word ?? "").trim(), s: Number(w.start ?? w.s), e: Number(w.end ?? w.e) })).filter((w) => w.t && Number.isFinite(w.s));
} else warn("no words.json / transcript.json found: cue words were not checked against the voice (pass --words)");
const norm = (x) => x.toLowerCase().replace(/[“”"'‘’`*]/g, "").replace(/[.,!?;:…]+$/g, "").replace(/^[.,!?;:…(]+/, "").trim();

if (words) {
  for (const h of hits) {
    if (!h.cue || /^[—–-]$/.test(h.cue)) continue;
    const cm = h.cue.match(/^(.*?)(?:#(\d+))?(?:\s+([+-]\d+)f)?$/);
    const want = norm(cm[1]), nth = cm[2] ? Number(cm[2]) : null, off = cm[3] ? Number(cm[3]) : 0;
    const occ = words.filter((w) => norm(w.t) === want);
    if (!occ.length) { err(`${h.id}: cue "${cm[1]}" is not spoken (words.json)`); continue; }
    // for --fix: the occurrence nearest the hit's own time
    const kN = occ.reduce((bi, b, i) => (Math.abs(b.s + off / fps - h.t) < Math.abs(occ[bi].s + off / fps - h.t) ? i : bi), 0);
    const near = occ[kN].s + off / fps;
    const proposeFix = () => { if (Math.abs(near - h.t) <= 0.5) h.fix = { t: t2(near), cue: `${cm[1]}${occ.length > 1 ? `#${kN + 1}` : ""}${cm[3] ? ` ${cm[3]}f` : ""}` }; };
    let w;
    if (nth) { w = occ[nth - 1]; if (!w) { err(`${h.id}: cue "${cm[1]}#${nth}" — the word is spoken only ${occ.length}×`); proposeFix(); continue; } }
    else w = occ.reduce((a, b) => (Math.abs(b.s + off / fps - h.t) < Math.abs(a.s + off / fps - h.t) ? b : a));
    const exp = w.s + off / fps, d = f(h.t) - f(exp);
    h.cueAt = Number(t2(exp));
    if (Math.abs(d) > 1) proposeFix();
    if (Math.abs(d) > 1) err(`${h.id}: at ${t2(h.t)} s but "${w.t}"${off ? ` ${off > 0 ? "+" : ""}${off}f` : ""} is at ${t2(exp)} s (${d > 0 ? "+" : ""}${d} f). Use ${t2(exp)}.`);
  }
}

// ---- mass classes on physical moves ----
const PHYS = /\b(land|lands|landing|drop|drops|dropped|throw|throws|thrown|toss|slam|slams|fall|falls|stack)\b/i;
const MASS = /\b(feather|light|medium|heavy)\b/i;
for (const h of hits) if (PHYS.test(h.move) && !MASS.test(h.move + " " + h.spec)) err(`${h.id}: "${h.move}" is a physical move with no mass class (feather / light / medium / heavy, physics.md §3)`);

// ---- budgets and accents ----
const uses = (name) => hits.filter((h) => new RegExp(`\\b${name.replace(/[-\s]+/g, "[-\\s]?")}`, "i").test(h.move));
for (const [name, n] of Object.entries(budget)) {
  const u = uses(name);
  if (u.length > n) err(`budget: "${name}" is used ${u.length}× (budget ${n}): ${u.map((h) => h.id).join(", ")}`);
}
const ACCENTS = ["sheen", "glint", "dust", "after-image", "speed line", "flash", "shockwave", "ripple", "smear"];
const end = Math.max(...hits.map((h) => h.t), words ? words.at(-1).e || words.at(-1).s : 0);
for (const a of ACCENTS) {
  const u = uses(a);
  if (!u.length) continue;
  if (!(a in budget) && !Object.keys(budget).some((k) => a.startsWith(k) || k.startsWith(a)) && u.length > Math.max(1, Math.round(end / 6)))
    warn(`accent "${a}" is used ${u.length}× with no budget line (about one per 6 s reads as an accent; more is a template)`);
  if (a === "dust") continue;   // drop dust is repo-reel's house drop (physics.md 4b): it may land on consecutive drops
  for (let i = 1; i < hits.length; i++) {
    const re = new RegExp(`\\b${a.replace(/[-\s]+/g, "[-\\s]?")}`, "i");
    if (re.test(hits[i].move) && re.test(hits[i - 1].move)) warn(`accent "${a}" on two rows in a row: ${hits[i - 1].id}, ${hits[i].id}`);
  }
}

// ---- energy ----
const idx = (id) => hits.findIndex((h) => h.id === id);
const inRun = (h) => runs.some(([a, b]) => { const i = idx(h.id); return i >= idx(a) && i <= idx(b) && idx(a) >= 0; });
const e5 = hits.filter((h) => h.E === 5);
if (e5.length !== 1) warn(`energy: ${e5.length} E5 hits (${e5.map((h) => h.id).join(", ") || "none"}); the default is one climax`);
for (const h of e5) { const p = h.t / end; if (p < 0.55 || p > 0.8) warn(`energy: the E5 ${h.id} sits at ${Math.round(p * 100)}% of the reel (aim for 55–80%)`); }
if (!hits.some((h) => h.E >= 4 && h.t <= 2.5)) warn("energy: no E4+ hit in the first 2.5 s (the hook peak)");
const strong = hits.filter((h) => h.E >= 3), tailFrom = end - 2.5;
for (let i = 1; i < strong.length; i++) {
  const g = strong[i].t - strong[i - 1].t;
  if (g > 4 && strong[i - 1].t < tailFrom) warn(`energy: ${t2(g)} s with no E3+ hit between ${strong[i - 1].id} (${t2(strong[i - 1].t)}) and ${strong[i].id} (${t2(strong[i].t)})`);
}
if (strong.length && end - strong.at(-1).t > 4 && strong.at(-1).t < tailFrom) warn(`energy: nothing E3+ after ${strong.at(-1).id} (${t2(strong.at(-1).t)})`);
const walls = new Set();
for (const h of hits) {
  const win = hits.filter((x) => x.t >= h.t && x.t < h.t + 1 && !inRun(x));
  if (win.length > 3) walls.add(`${win[0].id}–${win.at(-1).id} (${t2(win[0].t)}–${t2(win.at(-1).t)})`);
}
for (const w of walls) warn(`energy: more than 3 hits within 1 s at ${w}; thin it out or declare it as a run (# run H..-H..)`);
for (const h of hits.filter((x) => x.E >= 4)) {
  const before = hits.filter((x) => x !== h && x.t < h.t - 1e-6 && x.t > h.t - 0.3 && x.E >= 3);
  if (before.length) warn(`energy: no valley before ${h.id} (E${h.E} at ${t2(h.t)}): ${before.map((x) => `${x.id} E${x.E}`).join(", ")} within 0.3 s before it`);
}

// ---- the energy line ----
const secs = Math.ceil(end);
const bars = " ▁▂▃▅▇";
let line = "";
for (let s = 0; s < secs; s++) { const mx = Math.max(0, ...hits.filter((h) => h.t >= s && h.t < s + 1).map((h) => h.E)); line += mx ? bars[mx] : "·"; }
console.log(`direction: ${dirFile}`);
console.log(`hits: ${hits.length}   reel ≈ ${t2(end)} s   words: ${words ? wordsPath : "—"}`);
console.log(`energy 0s ${line} ${secs}s   (▁ E1 … ▇ E5, · no hit)`);
if (Object.keys(budget).length) console.log("budget: " + Object.entries(budget).map(([k, n]) => `${k} ${uses(k).length}/${n}`).join(", "));

// ---- coverage of the built reel ----
if (flag("--coverage")) {
  const sd = path.join(proj, "scripts/scenes");
  if (!fs.existsSync(sd)) err(`--coverage: no ${sd}`);
  else {
    const found = new Set();
    for (const fn of fs.readdirSync(sd).filter((x) => x.endsWith(".cjs"))) for (const mm of fs.readFileSync(path.join(sd, fn), "utf8").matchAll(/\bH\d{2,3}\b/g)) found.add(mm[0]);
    const devPath = path.join(proj, "direction-deviations.md");
    const dev = new Map();
    if (fs.existsSync(devPath)) for (const l of fs.readFileSync(devPath, "utf8").split(/\r?\n/)) { const d = l.match(/\b(H\d{2,3})\b\s*[—–:-]\s*(.+)/); if (d) dev.set(d[1], d[2].trim()); }
    const missing = hits.filter((h) => !found.has(h.id) && !dev.has(h.id));
    for (const h of missing) err(`coverage: ${h.id} (${t2(h.t)} ${h.element}: ${h.move}) is not tagged in any scene and has no line in direction-deviations.md`);
    // one to-do line per missing hit with the scene that plays it, so every gap is closed in one batch (not one per verify round)
    const tf = path.join(proj, "script/timing.json");
    const scenes = fs.existsSync(tf) ? (() => { try { return JSON.parse(fs.readFileSync(tf, "utf8")).scenes || []; } catch { return []; } })() : [];
    for (const h of missing) {
      const sc = [...scenes].reverse().find((s) => h.t >= s.start);
      todos.push(`→ ${h.id} at ${t2(h.t)} s${sc ? ` is in scenes/${sc.id}.cjs (local ${t2(h.t - sc.start)} s)` : ""}: put "// ${h.id}" on the tween that builds "${h.move}", or add "${h.id} — <what was built instead, and why>" to direction-deviations.md`);
    }
    for (const id of found) if (!ids.has(id)) warn(`coverage: scenes tag ${id}, which isn't in the hit list`);
    for (const id of dev.keys()) if (!ids.has(id)) warn(`coverage: direction-deviations.md lists ${id}, which isn't in the hit list`);
    console.log(`coverage: ${hits.filter((h) => found.has(h.id)).length}/${hits.length} hits tagged in scenes, ${dev.size} logged deviations`);
  }
}

if (flag("--write")) {
  const out = path.join(proj, "script/hits.json");
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, JSON.stringify({ source: path.relative(proj, dirFile), fps, budget, runs, hits: hits.map((h) => ({ ...h, f: f(h.t) })) }, null, 2) + "\n");
  console.log(`wrote ${out}`);
}

if (flag("--fix")) {
  let text = fs.readFileSync(dirFile, "utf8"), n = 0;
  const eol = text.includes("\r\n") ? "\r\n" : "\n";
  const rows = text.split(/\r?\n/);
  for (const h of hits.filter((x) => x.fix)) {
    const i = rows.findIndex((r) => new RegExp(`^\\|?\\s*${h.id}\\s*\\|`, "i").test(r));
    if (i < 0) continue;
    const c = rows[i].split("|"), lead = /^\s*\|/.test(rows[i]) ? 1 : 0;
    const put = (k, v) => { const w = c[k].length; c[k] = (" " + v).padEnd(Math.max(w, v.length + 2)); };
    put(lead + 1, h.fix.t); put(lead + 2, h.fix.cue);
    rows[i] = c.join("|"); n++;
    console.log(`  fixed ${h.id}: t ${h.fix.t}, cue ${h.fix.cue}`);
  }
  // budgets to the counts actually used
  for (let i = 0; i < rows.length; i++) if (/^#\s*budget\s+/i.test(rows[i].trim())) {
    rows[i] = rows[i].replace(/^(\s*#\s*budget\s+)(.+)$/i, (_, a, b) => a + b.split(",").map((part) => {
      const mm = part.trim().match(/^(.*\S)\s+(\d+)$/); if (!mm) return part.trim();
      const used = uses(mm[1].toLowerCase()).length; return `${mm[1]} ${Math.min(Number(mm[2]), used)}`;
    }).join(", "));
  }
  // the energy line (only when the fixed list has no errors left is it final; re-run below prints it again)
  for (let i = 0; i < rows.length; i++) if (/^\s*-\s*\*\*Energy line:\*\*/.test(rows[i])) rows[i] = rows[i].replace(/`[^`]*`/, `\`0s ${line} ${secs}s\``);
  fs.writeFileSync(dirFile, rows.join(eol));
  console.log(`--fix: ${n} hit row(s) fixed, budget counts and the energy line updated in ${dirFile}; re-checking\n`);
  const { spawnSync } = await import("node:child_process");
  const r = spawnSync(process.execPath, [process.argv[1], ...args.filter((a) => a !== "--fix")], { stdio: "inherit" });
  process.exit(r.status ?? 1);
}
for (const w of warns) console.log(`  ⚠ ${w}`);
for (const e of errors) console.log(`  ✗ ${e}`);
if (todos.length) { console.log(`\nto do (${todos.length}, all in one batch):`); for (const t of todos) console.log(`  ${t}`); }
if (errors.length) { console.log(`\n${errors.length} error(s), ${warns.length} warning(s)`); process.exit(1); }
console.log(`\nok: ${warns.length} warning(s)`);
