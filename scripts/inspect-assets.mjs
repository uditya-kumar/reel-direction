// Inventory a reel asset folder for the director: size, duration, alpha, and contact sheets for motion files.
// Usage: node inspect-assets.mjs <folder> [--out <dir>]
// Images also print their main saturated colours by area (the identity-colour candidates for an icon or logo).
// Needs ffprobe/ffmpeg on PATH. Writes small previews (<name>.png) and contact sheets (<name>.sheet.png, 3x3 tiles
// spread evenly over the clip, timestamps printed) to --out (default: OS temp/reel-direction-assets). Read those images.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";

const args = process.argv.slice(2);
const dir = args.find((a) => !a.startsWith("--"));
const oi = args.indexOf("--out");
const out = oi >= 0 ? args[oi + 1] : path.join(os.tmpdir(), "reel-direction-assets");
if (!dir || !fs.existsSync(dir)) { console.error("usage: node inspect-assets.mjs <folder> [--out <dir>]"); process.exit(1); }
fs.mkdirSync(out, { recursive: true });

const probe = (file) => {
  try {
    return JSON.parse(execFileSync("ffprobe", ["-v", "error", "-print_format", "json", "-show_streams", "-show_format", file],
      { encoding: "utf8" }));
  } catch { return null; }
};
// the most used saturated colours of an image (identity-colour candidates: no more ffmpeg | od pixel sampling)
const palette = (file) => {
  let buf;
  try { buf = execFileSync("ffmpeg", ["-v", "error", "-i", file, "-vf", "scale=64:-2:flags=neighbor,format=rgba", "-frames:v", "1", "-f", "rawvideo", "-"], { maxBuffer: 1 << 24 }); } catch { return ""; }
  const n = new Map();
  for (let i = 0; i + 3 < buf.length; i += 4) {
    const R = buf[i], G = buf[i + 1], B = buf[i + 2];
    if (buf[i + 3] < 200 || Math.max(R, G, B) - Math.min(R, G, B) < 40) continue;
    const k = (R >> 4) + "," + (G >> 4) + "," + (B >> 4), e = n.get(k) || { c: 0, s: [0, 0, 0] };
    e.c++; e.s[0] += R; e.s[1] += G; e.s[2] += B; n.set(k, e);
  }
  const tot = [...n.values()].reduce((a, e) => a + e.c, 0);
  return [...n.values()].sort((a, b) => b.c - a.c).slice(0, 3).filter((e) => e.c / tot > 0.08)
    .map((e) => "#" + e.s.map((v) => Math.round(v / e.c).toString(16).padStart(2, "0")).join("").toUpperCase() + ` ${Math.round((100 * e.c) / tot)}%`).join(", ");
};
const ff = (a) => { try { execFileSync("ffmpeg", ["-v", "error", "-y", ...a], { stdio: "ignore" }); return true; } catch { return false; } };

const IMG = /\.(png|jpe?g|webp|bmp|tiff?)$/i, MOV = /\.(gif|mp4|mov|webm|mkv|m4v|avi)$/i,
  VEC = /\.svg$/i, AUD = /\.(wav|mp3|m4a|aac|flac|ogg)$/i;
const files = fs.readdirSync(dir).filter((f) => fs.statSync(path.join(dir, f)).isFile()).sort();
console.log(`folder: ${dir}\npreviews → ${out}\n`);

for (const name of files) {
  const file = path.join(dir, name), base = name.replace(/\.[^.]+$/, "");
  if (VEC.test(name)) {
    const svg = fs.readFileSync(file, "utf8");
    const vb = svg.match(/viewBox="([^"]+)"/)?.[1];
    const fills = [...new Set([...svg.matchAll(/fill="(#[0-9a-fA-F]{3,8})"/g)].map((m) => m[1]))].slice(0, 6);
    console.log(`SVG    ${name}  viewBox=${vb ?? "?"}  fills=${fills.join(",") || "currentColor/none"}  (vector, scales freely)`);
    continue;
  }
  if (!IMG.test(name) && !MOV.test(name) && !AUD.test(name)) { console.log(`other  ${name}`); continue; }
  const p = probe(file);
  const v = p?.streams?.find((s) => s.codec_type === "video");
  const dur = Number(p?.format?.duration) || 0;
  if (AUD.test(name) || !v) { console.log(`AUDIO  ${name}  ${dur.toFixed(2)} s`); continue; }
  const alpha = /^(rgba|bgra|argb|abgr|ya|yuva|gbrap|pal8)/.test(v.pix_fmt || "");
  const orient = v.width > v.height ? "landscape" : v.width < v.height ? "portrait" : "square";
  const readable = v.width > v.height ? "landscape: plan 35–50% crops so text reads on a phone" : "fits 9:16 well";
  if (IMG.test(name)) {
    ff(["-i", file, "-vf", "scale=480:-1", "-frames:v", "1", path.join(out, `${base}.png`)]);
    const pal = palette(file);
    console.log(`IMAGE  ${name}  ${v.width}x${v.height} ${orient}  ${v.pix_fmt}${alpha ? "  ALPHA → usable as cut-out hero prop" : `  (${readable})`}${pal ? `\n       colours (saturated, by area): ${pal}` : ""}`);
  } else {
    const n = 9, step = dur > 0 ? dur / n : 1;
    const times = Array.from({ length: n }, (_, i) => +(i * step + step / 2).toFixed(2));
    const vf = `fps=${(1 / step).toFixed(4)},scale=520:-1,tile=3x3`;
    ff(["-i", file, "-vf", vf, "-frames:v", "1", path.join(out, `${base}.sheet.png`)]);
    console.log(`MOTION ${name}  ${v.width}x${v.height} ${orient}  ${dur.toFixed(2)} s  ${v.nb_frames ?? "?"} frames  (${readable})`);
    console.log(`       sheet tiles (left→right, top→bottom) ≈ ${times.map((t) => t + "s").join(", ")}`);
  }
}
