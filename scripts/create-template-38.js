const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const dir = path.join(__dirname, "..", "public", "templates");
const width = 1800;
const height = 2850;

const frameSvg = `
<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
  <rect width="${width}" height="${height}" fill="#fbfaf5"/>
  <rect x="24" y="24" width="1752" height="2802" fill="none" stroke="#c3a366" stroke-width="4"/>
  <rect x="48" y="48" width="1704" height="2754" fill="none" stroke="#263e5a" stroke-width="8"/>
  <rect x="68" y="68" width="1664" height="2714" fill="none" stroke="#d5b875" stroke-width="3"/>
  <g fill="none" stroke="#c3a366" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
    <path d="M92 250 V92 H250 M112 250 V112 H250"/>
    <path d="M130 190 C145 175 158 160 170 145 C180 133 188 120 190 108"/>
    <circle cx="138" cy="138" r="13" fill="#fbfaf5"/>
    <path d="M1548 92 H1708 V250 M1548 112 H1688 V250"/>
    <path d="M1610 108 C1612 120 1620 133 1630 145 C1642 160 1655 175 1670 190"/>
    <circle cx="1662" cy="138" r="13" fill="#fbfaf5"/>
    <path d="M92 2600 V2758 H250 M112 2600 V2738 H250"/>
    <path d="M130 2660 C145 2675 158 2690 170 2705 C180 2717 188 2730 190 2742"/>
    <circle cx="138" cy="2712" r="13" fill="#fbfaf5"/>
    <path d="M1548 2758 H1708 V2600 M1548 2738 H1688 V2600"/>
    <path d="M1610 2742 C1612 2730 1620 2717 1630 2705 C1642 2690 1655 2675 1670 2660"/>
    <circle cx="1662" cy="2712" r="13" fill="#fbfaf5"/>
  </g>
  <g fill="#c3a366">
    <path d="M900 72 l18 18 -18 18 -18-18z"/>
    <path d="M900 2742 l18 18 -18 18 -18-18z"/>
  </g>
</svg>`;

async function main() {
  const frame = await sharp(Buffer.from(frameSvg)).png().toBuffer();
  const framePath = path.join(dir, "t38.webp");
  await sharp(frame).webp({ quality: 98 }).toFile(framePath);

  const samplePath = path.join(dir, "design-2.webp");
  const sampleMeta = await sharp(samplePath).metadata();
  const left = Math.round(sampleMeta.width * 0.089);
  const top = Math.round(sampleMeta.height * 0.049);
  const sampleContent = await sharp(samplePath)
    .extract({
      left,
      top,
      width: sampleMeta.width - left * 2,
      height: sampleMeta.height - top * 2,
    })
    .toBuffer();

  await sharp(frame)
    .composite([{ input: sampleContent, left, top, blend: "multiply" }])
    .webp({ quality: 94 })
    .toFile(path.join(dir, "design-38.webp"));

  console.log("Created Navy Gold Heritage (design 38)");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
