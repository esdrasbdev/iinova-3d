import sharp from "sharp";
import { mkdir, readFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const research = path.join(root, "research", "ig");
const out = path.join(root, "public", "images");

await mkdir(path.join(out, "products"), { recursive: true });
await mkdir(path.join(out, "instagram"), { recursive: true });
await mkdir(path.join(out, "about"), { recursive: true });

const productJobs = [
  ["miniaturas-festivas", "DefU3drxVS_.jpg", null, "900x1125"],
  ["quebra-nozes", "DeiIQsiR6X5.jpg", { left: 250, top: 355, width: 620, height: 775 }, "900x1125"],
  ["rena-decorativa", "DeiIxUKx7rO.jpg", { left: 270, top: 405, width: 540, height: 675 }, "900x1125"],
  ["feliz-natal", "DeiOSanx66i.jpg", { left: 260, top: 330, width: 620, height: 775 }, "900x1125"],
  ["arvore-iluminada", "DgqwRiyNZju.jpg", null, "900x1125"],
  ["casinha-iluminada", "Dgqv-eNtMzV.jpg", null, "900x1125"],
  ["guirlanda-natal", "DgqvcG0NNiW.jpg", null, "900x1125"],
  ["conjunto-natal", "DfdcxPzRV0d.jpg", null, "900x1125"],
  ["nossa-senhora", "nossa-senhora.jpg", null, "900x1125"],
  ["ele-vive", "ele-vive.jpg", null, "900x1125"],
  ["sagrada-familia", "sagrada-familia.jpg", null, "900x1125"],
];

async function renderProduct(name, file, crop, size) {
  const [w, h] = size.split("x").map(Number);
  let img = sharp(path.join(research, file)).rotate();
  if (crop) img = img.extract(crop).sharpen({ sigma: 0.5 });
  await img
    .resize(w, h, { fit: "cover", position: "centre" })
    .webp({ quality: 84, effort: 5 })
    .toFile(path.join(out, "products", `${name}.webp`));
  console.log("product", name);
}

for (const [name, file, crop, size] of productJobs) {
  try {
    await renderProduct(name, file, crop, size);
  } catch (error) {
    console.error("failed product", name, error.message);
  }
}

const instagramJobs = [
  ["post-miniaturas", "DeiICUoR4c_.jpg", null],
  ["post-envio", "DeiHw3Rx9jx.jpg", null],
  ["post-quebra-nozes", "DeiIQsiR6X5.jpg", null],
  ["post-feliz-natal", "DeiOSanx66i.jpg", null],
  ["post-religiosos", "DgU6b1Ux_5I.jpg", null],
  ["post-atelier", "DefU3drxVS_.jpg", null],
  ["post-conjunto", "DfdcxPzRV0d.jpg", null],
  ["post-arvore", "DgqwRiyNZju.jpg", null],
  ["post-casinha", "Dgqv-eNtMzV.jpg", null],
  ["post-guirlanda", "DgqvcG0NNiW.jpg", null],
  ["post-nossa-senhora", "nossa-senhora.jpg", null],
  ["post-ele-vive", "ele-vive.jpg", null],
  ["post-sagrada-familia", "sagrada-familia.jpg", null],
];

for (const [name, file, crop] of instagramJobs) {
  try {
    let img = sharp(path.join(research, file)).rotate();
    if (crop) img = img.extract(crop);
    await img
      .resize(700, 875, { fit: "cover", position: "centre" })
      .webp({ quality: 78, effort: 5 })
      .toFile(path.join(out, "instagram", `${name}.webp`));
    console.log("instagram", name);
  } catch (error) {
    console.error("failed instagram", name, error.message);
  }
}

// Hero + about imagery
await sharp(path.join(research, "nossa-senhora.jpg"))
  .resize(1200, 1500, { fit: "cover" })
  .webp({ quality: 84, effort: 5 })
  .toFile(path.join(out, "hero-nossa-senhora.webp"));

await sharp(path.join(research, "Dgqv-eNtMzV.jpg"))
  .resize(760, 950, { fit: "cover" })
  .webp({ quality: 82, effort: 5 })
  .toFile(path.join(out, "hero-casinha.webp"));

await sharp(path.join(research, "DefU3drxVS_.jpg"))
  .resize(1250, 1000, { fit: "cover", position: "south" })
  .webp({ quality: 82, effort: 5 })
  .toFile(path.join(out, "about", "atelier.webp"));

await sharp(path.join(research, "nossa-senhora.jpg"))
  .resize(900, 1125, { fit: "cover" })
  .webp({ quality: 82, effort: 5 })
  .toFile(path.join(out, "about", "detalhe.webp"));

// Official logo mark (cropped from the profile picture, black background removed)
{
  const { data, info } = await sharp(path.join(research, "profile.jpg"))
    .extract({ left: 39, top: 15, width: 74, height: 78 })
    .resize(296, 312, { kernel: "lanczos3" })
    .sharpen({ sigma: 0.8, m1: 0.6, m2: 0.4 })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  for (let i = 0; i < data.length; i += 4) {
    const max = Math.max(data[i], data[i + 1], data[i + 2]);
    if (max <= 26) {
      data[i + 3] = 0;
      continue;
    }
    const scale = 255 / max;
    data[i] = Math.min(255, Math.round(data[i] * scale));
    data[i + 1] = Math.min(255, Math.round(data[i + 1] * scale));
    data[i + 2] = Math.min(255, Math.round(data[i + 2] * scale));
    data[i + 3] = Math.min(255, Math.round(max * 1.15));
  }

  await sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } })
    .png()
    .toFile(path.join(out, "logo-mark.png"));
}

// App icons (iOS / PWA) from the same mark, on the brand ink background
for (const [file, size] of [
  ["apple-touch-icon.png", 180],
  ["icon-192.png", 192],
  ["icon-512.png", 512],
]) {
  const mark = await sharp(path.join(out, "logo-mark.png"))
    .resize(Math.round(size * 0.66), null, { fit: "inside", kernel: "lanczos3" })
    .toBuffer();

  await sharp({
    create: { width: size, height: size, channels: 4, background: "#05070c" },
  })
    .composite([{ input: mark, gravity: "centre" }])
    .png()
    .toFile(path.join(root, "public", file));
}

// Open Graph image
const ogSvg = `
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="fade" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#05070c" stop-opacity="1"/>
      <stop offset="0.46" stop-color="#05070c" stop-opacity="1"/>
      <stop offset="0.72" stop-color="#05070c" stop-opacity="0.62"/>
      <stop offset="1" stop-color="#05070c" stop-opacity="0"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.18" cy="0.82" r="0.62">
      <stop offset="0" stop-color="#1f6bff" stop-opacity="0.38"/>
      <stop offset="1" stop-color="#1f6bff" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#fade)"/>
  <rect width="1200" height="630" fill="url(#glow)"/>
  <g stroke="#8fb4ff" stroke-opacity="0.09">
    <path d="M0 80H1200M0 160H1200M0 240H1200M0 320H1200M0 400H1200M0 480H1200M0 560H1200"/>
    <path d="M80 0V630M160 0V630M240 0V630M320 0V630M400 0V630M480 0V630M560 0V630"/>
  </g>
  <rect x="72" y="86" width="38" height="2" fill="#1f6bff"/>
  <text x="126" y="94" fill="#a9b7d0" font-family="Segoe UI, Arial, sans-serif" font-size="17" letter-spacing="4">IINOVA 3D · IMPRESSÃO 3D</text>
  <text x="70" y="258" fill="#ffffff" font-family="Segoe UI, Arial, sans-serif" font-size="72" font-weight="700" letter-spacing="-2">Ideias que</text>
  <text x="70" y="352" fill="#f0ce93" font-family="Georgia, serif" font-style="italic" font-size="88">ganham forma.</text>
  <text x="74" y="430" fill="#c9d4e6" font-family="Segoe UI, Arial, sans-serif" font-size="23">Miniaturas, decoração e presentes personalizados.</text>
  <text x="74" y="474" fill="#8e9db5" font-family="Segoe UI, Arial, sans-serif" font-size="19">Peças exclusivas · Envio para todo o Brasil</text>
  <rect x="72" y="528" width="230" height="52" rx="26" fill="#1f6bff"/>
  <text x="101" y="561" fill="#ffffff" font-family="Segoe UI, Arial, sans-serif" font-size="18" font-weight="600">@iinova_3d</text>
</svg>`;

const ogBase = await sharp(path.join(research, "nossa-senhora.jpg"))
  .resize(620, 630, { fit: "cover", position: "right" })
  .toBuffer();

const ogOverlay = await sharp(Buffer.from(ogSvg)).png().toBuffer();

await sharp({
  create: { width: 1200, height: 630, channels: 3, background: "#05070c" },
})
  .composite([
    { input: ogBase, left: 580, top: 0 },
    { input: ogOverlay, left: 0, top: 0 },
  ])
  .jpeg({ quality: 88, mozjpeg: true })
  .toFile(path.join(root, "public", "og-image.jpg"));

console.log("done");
