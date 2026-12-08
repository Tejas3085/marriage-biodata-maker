const sharp = require("sharp");
const path = require("path");
const fs = require("fs");

const dir = path.join(__dirname, "..", "public", "templates");
// Preview images with matching blank frames have already been cleaned. Keep
// them out of this one-shot script so running it again does not composite twice.
const FIXED_IDS = new Set([
  1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18,
  19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35,
]);
const IDS = Array.from({ length: 35 }, (_, index) => index + 1)
  .filter((id) => !FIXED_IDS.has(id));

async function fixDesign(id) {
  const framePath = path.join(dir, `t${id}.webp`);
  const designPath = path.join(dir, `design-${id}.webp`);
  if (!fs.existsSync(framePath) || !fs.existsSync(designPath)) return;

  const meta = await sharp(designPath).metadata();
  const w = meta.width;
  const h = meta.height;

  const left = Math.round(w * 0.05);
  const top = Math.round(h * 0.045);
  const innerW = w - left * 2;
  const innerH = h - top * 2;

  const innerContent = await sharp(designPath)
    .extract({ left, top, width: innerW, height: innerH })
    .toBuffer();

  const baseFrame = await sharp(framePath)
    .resize(w, h, { fit: "fill" })
    .toBuffer();

  const outBuf = await sharp(baseFrame)
    .composite([{ input: innerContent, left, top, blend: "multiply" }])
    .webp({ quality: 90 })
    .toBuffer();

  fs.writeFileSync(designPath, outBuf);
  console.log(`Fixed design-${id}.webp (${w}x${h})`);
}

async function main() {
  for (const id of IDS) {
    await fixDesign(id);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

