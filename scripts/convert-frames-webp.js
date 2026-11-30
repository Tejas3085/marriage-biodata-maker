const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const dir = path.join(__dirname, "..", "public", "templates");

async function main() {
  for (let i = 1; i <= 35; i++) {
    const jpgPath = path.join(dir, `t${i}.jpg`);
    const webpPath = path.join(dir, `t${i}.webp`);
    if (!fs.existsSync(jpgPath)) continue;
    await sharp(jpgPath).webp({ quality: 90 }).toFile(webpPath);
    try { fs.unlinkSync(jpgPath); } catch { /* ignore if locked */ }
  }

  const pagePath = path.join(__dirname, "..", "app", "preview", "page.tsx");
  let content = fs.readFileSync(pagePath, "utf8");
  content = content.replace(/\/templates\/t(\d+)\.jpg/g, "/templates/t$1.webp");
  fs.writeFileSync(pagePath, content);

  console.log("Converted t1-t35 to .webp and updated app/preview/page.tsx");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
