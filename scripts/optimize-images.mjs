// Creates web-sized WebP copies of the photos in originals/.
// Usage: npm run images
// Output: public/images/<name>-<width>.webp for every width in WIDTHS.
import { mkdir, readdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const SOURCE_DIR = "originals";
const OUTPUT_DIR = "public/images";
const WIDTHS = [800, 1600, 2400];
const QUALITY = 75;

await mkdir(OUTPUT_DIR, { recursive: true });

const files = (await readdir(SOURCE_DIR)).filter((file) =>
  /\.(jpe?g|png)$/i.test(file) && file.startsWith("Einico_vinterskrud"),
);

for (const file of files) {
  const name = path
    .parse(file)
    .name.replace(/^Einico_/, "")
    .replace(/_/g, "-")
    .toLowerCase();

  for (const width of WIDTHS) {
    const output = path.join(OUTPUT_DIR, `${name}-${width}.webp`);
    const info = await sharp(path.join(SOURCE_DIR, file))
      .rotate() // respect EXIF orientation
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: QUALITY })
      .toFile(output);
    console.log(`${output}  ${info.width}x${info.height}  ${Math.round(info.size / 1024)} KB`);
  }
}
