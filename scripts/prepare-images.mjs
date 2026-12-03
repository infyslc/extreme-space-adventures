// Builds public/photos/* from the exported Squarespace originals.
// Usage: SOURCE_IMAGES=/path/to/assets/images node scripts/prepare-images.mjs
// Re-encodes at full resolution (max 2600px long edge), applies EXIF orientation and strips
// all metadata (including any GPS tags) from the shipped files.
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const SRC =
  process.env.SOURCE_IMAGES ||
  "/cursor/stores/bc-29159b72-e30d-438c-bb20-e87249861ac7/internal/site-content/assets/images";
const sourceList = JSON.parse(fs.readFileSync(path.join(root, "src/content/photos.source.json"), "utf8"));
const files = fs.readdirSync(SRC);
const out = {};
const MAX = 2600;

const ogCovers = {
  home: "curve-black-sky",
  flights: "curve-deck-of-cloud",
  gallery: "curve-bright-clouds",
  videos: "diagonal-limb",
  crew: "launch-balloon-suv",
  friends: "sun-over-cloud-layers",
  about: "balloon-fill-desert-wide",
  contact: "blue-haze-over-mountains",
  "pegasus-i": "balloon-filled-group",
  "pegasus-ii": "curve-wispy-cirrus",
  "pegasus-iii": "arms-out-with-balloon",
  "photog-adventures-flight-uno": "photog-and-crew-sunset",
};
const ogPhotoIds = new Set(Object.values(ogCovers));

fs.mkdirSync(path.join(root, "public/photos"), { recursive: true });
fs.mkdirSync(path.join(root, "public/og"), { recursive: true });

for (const p of sourceList) {
  const f = files.find((x) => x.startsWith(p.asset + "__"));
  if (!f) throw new Error("missing source for " + p.id);
  const input = path.join(SRC, f);
  const meta = await sharp(input).rotate().metadata();
  const isLogo = p.tags.includes("logo");
  const hasAlpha = !!meta.hasAlpha;
  const ext = hasAlpha ? "png" : "jpg";
  let pipe = sharp(input).rotate();
  const long = Math.max(meta.width, meta.height);
  if (long > MAX) pipe = pipe.resize({ width: meta.width >= meta.height ? MAX : undefined, height: meta.height > meta.width ? MAX : undefined });
  const dest = path.join(root, "public/photos", `${p.id}.${ext}`);
  if (ext === "png") await pipe.png({ compressionLevel: 9 }).toFile(dest);
  else await pipe.jpeg({ quality: isLogo ? 92 : 86, mozjpeg: true }).toFile(dest);
  const final = await sharp(dest).metadata();
  const blur = (
    await sharp(dest)
      .resize(14)
      .flatten({ background: "#0a0f1c" })
      .blur(0.5)
      .jpeg({ quality: 40 })
      .toBuffer()
  ).toString("base64");
  out[p.id] = {
    src: `/photos/${p.id}.${ext}`,
    width: final.width,
    height: final.height,
    blur: `data:image/jpeg;base64,${blur}`,
  };
  if (ogPhotoIds.has(p.id)) {
    await sharp(input)
      .rotate()
      .resize(1200, 630, { fit: "cover", position: "attention" })
      .modulate({ brightness: 0.75 })
      .jpeg({ quality: 80, mozjpeg: true })
      .toFile(path.join(root, "public/og", `${p.id}.jpg`));
  }
}
fs.writeFileSync(path.join(root, "src/content/photos.generated.json"), JSON.stringify(out, null, 1));
fs.writeFileSync(path.join(root, "src/content/og-covers.json"), JSON.stringify(ogCovers, null, 1));

const logo = files.find((x) => x.includes("fto_space-logo-white"));
fs.copyFileSync(path.join(SRC, logo), path.join(root, "public/brand/ofto-space-logo-white.png"));
console.log("photos:", Object.keys(out).length);
