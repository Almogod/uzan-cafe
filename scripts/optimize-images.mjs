// Builds responsive WebP images, cup close-ups, the social share image and app icons
// from the original photos in assets/photos. Run with `npm run images` after adding photos.
import sharp from "sharp";
import { mkdir, readdir, writeFile, readFile } from "node:fs/promises";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const SRC = path.join(ROOT, "assets/photos");
const OUT = path.join(ROOT, "public/media");
const WIDTHS = [480, 960, 1600, 2000];

// Close-ups of the four handwritten cups in personalised-drinks.jpg (4000x3000 original).
const CUPS = [
  { name: "cup-mousumi", left: 0, top: 640, width: 1000, height: 1333 },
  { name: "cup-joy", left: 1000, top: 640, width: 1000, height: 1333 },
  { name: "cup-gorgeous", left: 2000, top: 640, width: 1000, height: 1333 },
  { name: "cup-palash", left: 3000, top: 640, width: 1000, height: 1333 },
];

const manifest = {};

async function emit(name, pipelineFactory, srcWidth, srcHeight) {
  const widths = WIDTHS.filter((w) => w < srcWidth).concat(Math.min(srcWidth, 2000));
  const unique = [...new Set(widths)].sort((a, b) => a - b);
  for (const w of unique) {
    await pipelineFactory()
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: 74, effort: 5 })
      .toFile(path.join(OUT, `${name}-${w}.webp`));
  }
  // A tiny version for the blurred placeholder colour.
  const { dominant } = await pipelineFactory().stats();
  manifest[name] = {
    width: srcWidth,
    height: srcHeight,
    widths: unique,
    color: `rgb(${dominant.r} ${dominant.g} ${dominant.b})`,
  };
}

await mkdir(OUT, { recursive: true });

for (const file of (await readdir(SRC)).filter((f) => /\.jpe?g$/i.test(f))) {
  const input = await readFile(path.join(SRC, file));
  const name = file.replace(/\.jpe?g$/i, "");
  const meta = await sharp(input).rotate().toBuffer({ resolveWithObject: true });
  await emit(name, () => sharp(meta.data), meta.info.width, meta.info.height);
  console.log("photo", name, meta.info.width, meta.info.height);
}

const drinks = await sharp(await readFile(path.join(SRC, "personalised-drinks.jpg"))).rotate().toBuffer();
for (const cup of CUPS) {
  const { name, ...box } = cup;
  const cropped = await sharp(drinks).extract(box).toBuffer();
  await emit(name, () => sharp(cropped), box.width, box.height);
  console.log("cup", name);
}

// Social share image: the storefront with the lit sign, 1200x630.
await sharp(await readFile(path.join(SRC, "golden-evening.jpg")))
  .rotate()
  .resize(1200, 630, { fit: "cover", position: "top" })
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile(path.join(ROOT, "public/og.jpg"));

// App icons from the SVG mark.
const iconSvg = await readFile(path.join(ROOT, "src/app/icon.svg"));
await sharp(iconSvg, { density: 400 }).resize(180, 180).png().toFile(path.join(ROOT, "src/app/apple-icon.png"));
await sharp(iconSvg, { density: 400 }).resize(512, 512).png().toFile(path.join(ROOT, "public/icon-512.png"));
await sharp(iconSvg, { density: 400 }).resize(192, 192).png().toFile(path.join(ROOT, "public/icon-192.png"));

await writeFile(
  path.join(ROOT, "src/data/images.generated.json"),
  JSON.stringify(manifest, null, 2) + "\n",
);
console.log("done:", Object.keys(manifest).length, "images");
