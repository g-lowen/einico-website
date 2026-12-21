// Creates public/og-image.jpg, the picture shown when a link to the site is
// shared (Facebook, LinkedIn, Slack, ...): a darkened photo with the logo.
// Usage: npm run og-image
import { readFile } from "node:fs/promises";
import sharp from "sharp";

const WIDTH = 1200;
const HEIGHT = 630;
const PHOTO = "originals/Einico_vinterskrud_3.jpg";
const OUTPUT = "public/og-image.jpg";

// Use the brighter dark-mode gold so the logo stands out on the dark photo.
const logoSvg = (await readFile("public/logo.svg", "utf8"))
  .replace("#8C6A23", "#B8923A")
  .replace("#C9A24A", "#E6CC7A")
  .replace("#A8832F", "#C9A24A");

const logo = await sharp(Buffer.from(logoSvg), { density: 600 })
  .resize({ width: 760 })
  .png()
  .toBuffer();
const { height: logoHeight = 0 } = await sharp(logo).metadata();

await sharp(PHOTO)
  .rotate()
  .resize(WIDTH, HEIGHT, { fit: "cover" })
  .blur(6) // keeps the logo readable on the busy photo
  .modulate({ brightness: 0.45 })
  .composite([
    {
      input: logo,
      left: Math.round((WIDTH - 760) / 2),
      top: Math.round((HEIGHT - logoHeight) / 2),
    },
  ])
  .jpeg({ quality: 82 })
  .toFile(OUTPUT);

console.log(`Wrote ${OUTPUT}`);
