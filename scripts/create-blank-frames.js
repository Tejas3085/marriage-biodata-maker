const sharp = require("sharp");
const path = require("path");

const dir = path.join(__dirname, "..", "public", "templates");
const templates = [
  { id: 36, background: "#fefdf9" },
  { id: 37, background: "#fef9ef" },
];

async function createBlankFrame({ id, background }) {
  const sourcePath = path.join(dir, `design-${id}.webp`);
  const outputPath = path.join(dir, `t${id}.webp`);
  const { width, height } = await sharp(sourcePath).metadata();

  // The sample text is inside the flat paper area. Clearing only that panel
  // preserves each design's original background, border, and corner artwork.
  const left = Math.round(width * 0.089);
  const top = Math.round(height * 0.049);
  const panelWidth = Math.round(width * 0.822);
  const panelHeight = Math.round(height * 0.902);
  const panel = Buffer.from(
    `<svg width="${width}" height="${height}"><rect x="${left}" y="${top}" width="${panelWidth}" height="${panelHeight}" fill="${background}" /></svg>`
  );

  await sharp(sourcePath)
    .composite([{ input: panel, left: 0, top: 0 }])
    .webp({ quality: 96 })
    .toFile(outputPath);

  console.log(`Created t${id}.webp`);
}

Promise.all(templates.map(createBlankFrame)).catch((error) => {
  console.error(error);
  process.exit(1);
});
