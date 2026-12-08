const fs = require("fs");
let content = fs.readFileSync("app/preview/page.tsx", "utf8");

content = content.replace(
  /img:\s*"\/templates\/design-(\d+)\.webp"/g,
  (match, id) => {
    const num = Number(id);
    if (num >= 1 && num <= 34) {
      return match + `, frame: "/templates/t${num}.jpg"`;
    }
    return match + `, frame: "/templates/frame-${num}.webp"`;
  }
);

fs.writeFileSync("app/preview/page.tsx", content);
console.log("Added frame paths");

