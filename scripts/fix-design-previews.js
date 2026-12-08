const sharp = require("sharp");
const path = require("path");
const fs = require("fs");

const dir = path.join(__dirname, "..", "public", "templates");
const IDS = [7, 9, 10, 19, 24, 25, 26, 27, 32];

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

