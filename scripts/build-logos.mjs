// One-off asset script: turns the supplied logo JPGs (flat background) into
// transparent PNGs for the site. Run with `node scripts/build-logos.mjs`.
// `sharp` ships with Next.js, so no extra dependency is needed.
import sharp from "sharp";
import { mkdirSync } from "node:fs";

const SRC = "assets-src";
const OUT = "public/brand";
mkdirSync(OUT, { recursive: true });

// Region of the "SH" mark + circuit lines inside the 1600x1120 source.
const MARK = { left: 455, top: 205, width: 710, height: 580 };

const variants = [
  // file, output name, distance at which a pixel counts as fully opaque
  { file: "logo-light-bg.jpg", name: "logo-for-light", opaqueAt: 140 },
  { file: "logo-dark-bg.jpg", name: "logo-for-dark", opaqueAt: 200 },
];

async function unmix(file, region, opaqueAt) {
  const { data, info } = await sharp(`${SRC}/${file}`)
    .extract(region)
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  // Background = average of the four corner pixels.
  const px = (x, y) => {
    const i = (y * info.width + x) * 3;
    return [data[i], data[i + 1], data[i + 2]];
  };
  const corners = [
    px(0, 0),
    px(info.width - 1, 0),
    px(0, info.height - 1),
    px(info.width - 1, info.height - 1),
  ];
  const bg = [0, 1, 2].map((c) => corners.reduce((s, p) => s + p[c], 0) / 4);

  const out = Buffer.alloc(info.width * info.height * 4);
  for (let i = 0, j = 0; i < data.length; i += 3, j += 4) {
    const p = [data[i], data[i + 1], data[i + 2]];
    const d = Math.hypot(p[0] - bg[0], p[1] - bg[1], p[2] - bg[2]);
    const a = Math.min(1, d / opaqueAt);
    for (let c = 0; c < 3; c++) {
      const v = a > 0.01 ? bg[c] + (p[c] - bg[c]) / a : 0;
      out[j + c] = Math.max(0, Math.min(255, Math.round(v)));
    }
    out[j + 3] = Math.round(a * 255);
  }
  return sharp(out, {
    raw: { width: info.width, height: info.height, channels: 4 },
  });
}

for (const v of variants) {
  const img = await unmix(v.file, MARK, v.opaqueAt);
  await img.clone().png({ compressionLevel: 9 }).toFile(`${OUT}/${v.name}.png`);
  console.log("wrote", v.name);
}

// App icon: dark-background mark on a square tile.
const square = { left: 470, top: 180, width: 655, height: 655 };
await sharp(`${SRC}/logo-dark-bg.jpg`)
  .extract(square)
  .resize(512, 512)
  .png()
  .toFile("src/app/icon.png");
await sharp(`${SRC}/logo-dark-bg.jpg`)
  .extract(square)
  .resize(180, 180)
  .png()
  .toFile("src/app/apple-icon.png");
console.log("wrote icons");
