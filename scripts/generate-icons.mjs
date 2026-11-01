// Generates the favicon and Apple touch icon from public/logo.png.
// (The social preview image is drawn in code: src/app/opengraph-image.tsx.)
// The logo itself is never redrawn or recoloured: it is only resized and placed on a canvas.
// Run with: npm run icons
import sharp from "sharp";

const LOGO = "public/logo.png";
const PAPER = { r: 251, g: 250, b: 248, alpha: 1 }; // #FBFAF8, matches --color-paper
const TRANSPARENT = { r: 0, g: 0, b: 0, alpha: 0 };

async function square(size, padding, background, out) {
  const inner = size - padding * 2;
  const logo = await sharp(LOGO)
    .resize(inner, inner, { fit: "contain", background: TRANSPARENT })
    .toBuffer();
  await sharp({ create: { width: size, height: size, channels: 4, background } })
    .composite([{ input: logo, gravity: "center" }])
    .png()
    .toFile(out);
  console.log("wrote", out);
}

await square(512, 24, TRANSPARENT, "src/app/icon.png");
await square(180, 22, PAPER, "src/app/apple-icon.png");
