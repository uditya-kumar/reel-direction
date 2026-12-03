// Print voiceover word timings as a director's hit sheet.
// Usage: node timings.mjs <words.json | transcript.json | projectDir> [--fps 30] [--pause 0.25]
// Accepts arrays of {text|word, start|s, end|e} (or {words:[...]}/{segments:[...]}).
// Output: every word with seconds + frame, phrases split on punctuation or pauses, pauses flagged as hold points.
import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf(k); return i >= 0 ? Number(args[i + 1]) : d; };
const fps = opt("--fps", 30);
const pauseMin = opt("--pause", 0.25);
let src = args.find((a, i) => !a.startsWith("--") && !(i > 0 && args[i - 1].startsWith("--")));
if (!src) { console.error("usage: node timings.mjs <words.json|transcript.json|projectDir> [--fps 30] [--pause 0.25]"); process.exit(1); }

if (fs.existsSync(src) && fs.statSync(src).isDirectory()) {
  const cands = ["assets/audio/words.json", "assets/audio/transcript.json", "words.json", "transcript.json"]
    .map((p) => path.join(src, p));
  const hit = cands.find((p) => fs.existsSync(p));
  if (!hit) { console.error(`no words.json / transcript.json found under ${src}`); process.exit(1); }
  src = hit;
}
let data = JSON.parse(fs.readFileSync(src, "utf8"));
if (!Array.isArray(data)) data = data.words || data.segments || data.items || [];
const words = data.map((w) => ({
  t: String(w.text ?? w.word ?? "").trim(),
  s: Number(w.start ?? w.s), e: Number(w.end ?? w.e), line: w.line,
})).filter((w) => w.t && Number.isFinite(w.s));
if (!words.length) { console.error("no words with timings in " + src); process.exit(1); }

const f = (x) => Math.round(x * fps);
const ts = (x) => x.toFixed(2).padStart(6);
console.log(`source: ${src}`);
console.log(`words: ${words.length}   speech ${ts(words[0].s)}–${ts(words.at(-1).e ?? words.at(-1).s)} s   ` +
  `(${f(words.at(-1).e ?? words.at(-1).s)} frames @ ${fps} fps)\n`);

let phrase = [], n = 0;
const flush = (gapAfter) => {
  if (!phrase.length) return;
  n++;
  const a = phrase[0], b = phrase.at(-1);
  const tag = a.line ? ` [${a.line}]` : "";
  console.log(`P${n}${tag}  ${ts(a.s)}–${ts(b.e ?? b.s)} s  (f${f(a.s)}–f${f(b.e ?? b.s)})  "${phrase.map((w) => w.t).join(" ")}"`);
  console.log("     " + phrase.map((w) => `${w.t}@${w.s.toFixed(2)}/f${f(w.s)}`).join("  "));
  if (gapAfter >= pauseMin) console.log(`     ── pause ${gapAfter.toFixed(2)} s → hold / cut point`);
  phrase = [];
};
words.forEach((w, i) => {
  phrase.push(w);
  const next = words[i + 1];
  const gap = next ? next.s - (w.e ?? w.s) : 0;
  const lineChange = next && w.line !== undefined && next.line !== w.line;
  if (!next || /[.,!?;:]$/.test(w.t) || gap >= pauseMin || lineChange) flush(gap);
});
