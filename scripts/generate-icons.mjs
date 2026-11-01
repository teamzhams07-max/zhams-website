// Generates favicon, Apple touch icon and Open Graph image from public/logo.png.
// The logo itself is never redrawn or recoloured: it is only resized and placed on a canvas.
// Run with: npm run icons
import sharp from "sharp";

const LOGO = "public/logo.png";
const ALABASTER = { r: 250, g: 247, b: 245, alpha: 1 }; // #FAF7F5, matches --color-background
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

async function openGraph(out) {
  const width = 1200;
  const height = 630;
  const logo = await sharp(LOGO).resize({ height: 300 }).toBuffer();
  const { width: logoW } = await sharp(logo).metadata();
  const text = Buffer.from(`
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="brand" x1="0" y1="0" x2="1" y2="0.15">
          <stop offset="0" stop-color="#F1374F"/>
          <stop offset="0.55" stop-color="#B0217A"/>
          <stop offset="1" stop-color="#6A2DB1"/>
        </linearGradient>
      </defs>
      <line x1="120" y1="200" x2="168" y2="200" stroke="#391143" stroke-opacity="0.4" stroke-width="1"/>
      <text x="184" y="205" font-family="Arial, Helvetica, sans-serif" font-size="14" letter-spacing="4.2" fill="#64506A">Z-HAMS — SOFTWARE STUDIO</text>
      <text x="116" y="330" font-family="Georgia, 'Times New Roman', serif" font-size="92" fill="#391143" letter-spacing="-2">We build software</text>
      <text x="116" y="430" font-family="Georgia, 'Times New Roman', serif" font-size="92" fill="#391143" letter-spacing="-2">people <tspan font-style="italic" fill="url(#brand)">trust.</tspan></text>
      <line x1="0" y1="${height - 1}" x2="${width}" y2="${height - 1}" stroke="#DFA102" stroke-width="6"/>
    </svg>`);
  await sharp({ create: { width, height, channels: 4, background: ALABASTER } })
    .composite([
      { input: text, top: 0, left: 0 },
      { input: logo, top: Math.round((height - 300) / 2), left: width - logoW - 120 },
    ])
    .png()
    .toFile(out);
  console.log("wrote", out);
}

await square(512, 24, TRANSPARENT, "src/app/icon.png");
await square(180, 22, ALABASTER, "src/app/apple-icon.png");
await openGraph("src/app/opengraph-image.png");
