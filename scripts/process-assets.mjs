import sharp from "sharp";
import path from "node:path";
import fs from "node:fs/promises";

const ROOT = process.cwd();
const REF_DIR = path.join(ROOT, "docs", "references");
const BRAND_DIR = path.join(ROOT, "public", "images", "brand");
const HERO_DIR = path.join(ROOT, "public", "images", "hero");
const GALLERY_DIR = path.join(ROOT, "public", "images", "gallery");
const APP_DIR = path.join(ROOT, "src", "app");

const GENERATED_SOURCES = {
  hero: "C:/Users/Anugrah/.gemini/antigravity/brain/6d7134bf-2d04-4d1e-ba91-3125ec630c7a/hero_suspension_assembly_v2_1797749373742.jpg",
  racksteer:
    "C:/Users/Anugrah/.gemini/antigravity/brain/6d7134bf-2d04-4d1e-ba91-3125ec630c7a/steering_rack_editorial_4x3_1797749351431.jpg",
  shockAbsorber:
    "C:/Users/Anugrah/.gemini/antigravity/brain/6d7134bf-2d04-4d1e-ba91-3125ec630c7a/coilover_suspension_installation_v2_1797749419450.jpg",
  ballJoint:
    "C:/Users/Anugrah/.gemini/antigravity/brain/6d7134bf-2d04-4d1e-ba91-3125ec630c7a/undercarriage_components_studio_v2_1797749371425.jpg",
  inspection:
    "C:/Users/Anugrah/.gemini/antigravity/brain/6d7134bf-2d04-4d1e-ba91-3125ec630c7a/undercarriage_inspection_indonesia_v2_1797749433080.jpg",
};

function clamp(value, min = 0, max = 1) {
  return Math.max(min, Math.min(max, value));
}

function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

async function ensureDirs() {
  await Promise.all([
    fs.mkdir(BRAND_DIR, { recursive: true }),
    fs.mkdir(HERO_DIR, { recursive: true }),
    fs.mkdir(GALLERY_DIR, { recursive: true }),
    fs.mkdir(APP_DIR, { recursive: true }),
  ]);
}

/**
 * Extracts blue logo foreground from a white background while cleanly removing
 * faint light blue-gray corner watermarks.
 */
async function processLightLogo(inputPath, outputPath, { removeWatermark = true, padding = 16 } = {}) {
  const { data, info } = await sharp(inputPath)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { width, height, channels } = info;
  const out = Buffer.alloc(width * height * 4);

  let minX = width;
  let minY = height;
  let maxX = -1;
  let maxY = -1;

  for (let i = 0; i < width * height; i++) {
    const r = data[i * channels];
    const g = data[i * channels + 1];
    const b = data[i * channels + 2];

    // Perceived darkness relative to pure white
    const distFromWhite = Math.sqrt(
      (255 - r) ** 2 + (255 - g) ** 2 + (255 - b) ** 2
    );
    // Blue foreground pixels have high chroma (b - r) and much lower r/g than faint watermarks
    const redDrop = 255 - r;

    let alpha;
    if (removeWatermark) {
      // Faint watermarks have redDrop roughly 5–45; main logo edges transition smoothly from 65 to 115+
      alpha = smoothstep(55, 115, redDrop);
      // Extra guard for neutral light gray artifacts
      if (distFromWhite < 50) alpha = 0;
    } else {
      alpha = smoothstep(14, 70, distFromWhite);
    }

    let outR = r;
    let outG = g;
    let outB = b;

    // Color-unmix against white background to remove light edge halos
    if (alpha > 0.02 && alpha < 0.99) {
      outR = Math.round(clamp((r - 255 * (1 - alpha)) / alpha, 0, 255));
      outG = Math.round(clamp((g - 255 * (1 - alpha)) / alpha, 0, 255));
      outB = Math.round(clamp((b - 255 * (1 - alpha)) / alpha, 0, 255));
    }

    const outA = Math.round(alpha * 255);
    out[i * 4] = outA === 0 ? 0 : outR;
    out[i * 4 + 1] = outA === 0 ? 0 : outG;
    out[i * 4 + 2] = outA === 0 ? 0 : outB;
    out[i * 4 + 3] = outA;

    if (outA > 20) {
      const x = i % width;
      const y = Math.floor(i / width);
      if (x < minX) minX = x;
      if (y < minY) minY = y;
      if (x > maxX) maxX = x;
      if (y > maxY) maxY = y;
    }
  }

  const cropLeft = Math.max(0, minX - padding);
  const cropTop = Math.max(0, minY - padding);
  const cropWidth = Math.min(width - cropLeft, maxX - minX + 1 + padding * 2);
  const cropHeight = Math.min(height - cropTop, maxY - minY + 1 + padding * 2);

  await sharp(out, { raw: { width, height, channels: 4 } })
    .extract({ left: cropLeft, top: cropTop, width: cropWidth, height: cropHeight })
    .png({ compressionLevel: 9 })
    .toFile(outputPath);

  console.log(`Saved ${path.relative(ROOT, outputPath)} (${cropWidth}x${cropHeight})`);
}

/**
 * Extracts pure white logo foreground from a dark navy background while
 * completely eliminating subtle background watermarks.
 */
async function processDarkHorizontalLogo(inputPath, outputPath, padding = 16) {
  const { data, info } = await sharp(inputPath)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { width, height, channels } = info;
  const out = Buffer.alloc(width * height * 4);

  let minX = width;
  let minY = height;
  let maxX = -1;
  let maxY = -1;

  for (let i = 0; i < width * height; i++) {
    const r = data[i * channels];
    const g = data[i * channels + 1];
    const b = data[i * channels + 2];

    // Background navy & faint lighter-blue watermark both have low R (< 50),
    // whereas the pure white wordmark/icon rises sharply in R and G.
    const alpha = smoothstep(55, 195, r);
    const outA = Math.round(alpha * 255);

    out[i * 4] = outA === 0 ? 0 : 255;
    out[i * 4 + 1] = outA === 0 ? 0 : 255;
    out[i * 4 + 2] = outA === 0 ? 0 : 255;
    out[i * 4 + 3] = outA;

    if (outA > 20) {
      const x = i % width;
      const y = Math.floor(i / width);
      if (x < minX) minX = x;
      if (y < minY) minY = y;
      if (x > maxX) maxX = x;
      if (y > maxY) maxY = y;
    }
  }

  const cropLeft = Math.max(0, minX - padding);
  const cropTop = Math.max(0, minY - padding);
  const cropWidth = Math.min(width - cropLeft, maxX - minX + 1 + padding * 2);
  const cropHeight = Math.min(height - cropTop, maxY - minY + 1 + padding * 2);

  await sharp(out, { raw: { width, height, channels: 4 } })
    .extract({ left: cropLeft, top: cropTop, width: cropWidth, height: cropHeight })
    .png({ compressionLevel: 9 })
    .toFile(outputPath);

  console.log(`Saved ${path.relative(ROOT, outputPath)} (${cropWidth}x${cropHeight})`);
}

/**
 * Normalizes the dark icon onto an exact square matching its sampled navy background
 * and outputs brand icon + Next.js favicon/apple-touch icons.
 */
async function processDarkIcons(inputPath) {
  const { data, info } = await sharp(inputPath).raw().toBuffer({ resolveWithObject: true });
  // Sample top-left corner pixel as exact solid navy background
  const bg = {
    r: data[0],
    g: data[1],
    b: data[2],
    alpha: 1,
  };

  const size = Math.max(info.width, info.height);
  const padX = Math.floor((size - info.width) / 2);
  const padY = Math.floor((size - info.height) / 2);

  // Full-resolution square dark icon
  const squareBuffer = await sharp(inputPath)
    .extend({
      top: padY,
      bottom: size - info.height - padY,
      left: padX,
      right: size - info.width - padX,
      background: bg,
    })
    .png({ compressionLevel: 9 })
    .toBuffer();

  await fs.writeFile(path.join(BRAND_DIR, "logo-icon-dark.png"), squareBuffer);

  // Balanced padded icons (512x512 and 180x180)
  for (const [targetPath, iconSize, innerRatio] of [
    [path.join(APP_DIR, "icon.png"), 512, 0.78],
    [path.join(APP_DIR, "apple-icon.png"), 180, 0.78],
  ]) {
    const inner = Math.round(iconSize * innerRatio);
    const resizedInner = await sharp(squareBuffer).resize(inner, inner, { fit: "contain" }).toBuffer();
    await sharp({
      create: {
        width: iconSize,
        height: iconSize,
        channels: 4,
        background: { r: 6, g: 59, b: 115, alpha: 1 },
      },
    })
      .composite([{ input: resizedInner, gravity: "center" }])
      .png({ compressionLevel: 9 })
      .toFile(targetPath);
    console.log(`Saved ${path.relative(ROOT, targetPath)} (${iconSize}x${iconSize})`);
  }
  console.log(`Saved public/images/brand/logo-icon-dark.png (${size}x${size})`);
}

async function copyOptimizedImages() {
  // Hero visual (4:5 vertical crop from 3:4 source)
  await sharp(GENERATED_SOURCES.hero)
    .resize(960, 1200, { fit: "cover", position: "centre" })
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile(path.join(HERO_DIR, "hero-suspension.jpg"));
  console.log("Saved public/images/hero/hero-suspension.jpg (960x1200)");

  // Gallery 4:3 images
  const galleryEntries = [
    ["racksteer-service.jpg", GENERATED_SOURCES.racksteer],
    ["shock-absorber-service.jpg", GENERATED_SOURCES.shockAbsorber],
    ["ball-joint-tie-rod.jpg", GENERATED_SOURCES.ballJoint],
    ["undercarriage-inspection.jpg", GENERATED_SOURCES.inspection],
  ];

  for (const [filename, src] of galleryEntries) {
    await sharp(src)
      .resize(960, 720, { fit: "cover", position: "centre" })
      .jpeg({ quality: 84, mozjpeg: true })
      .toFile(path.join(GALLERY_DIR, filename));
    console.log(`Saved public/images/gallery/${filename} (960x720)`);
  }
}

async function generateOgImage() {
  const width = 1200;
  const height = 630;

  // Prepare right-side faded suspension visual
  const heroBg = await sharp(GENERATED_SOURCES.hero)
    .resize(580, height, { fit: "cover", position: "centre" })
    .toBuffer();

  // Gradient + diagonal mask SVG overlay
  const overlaySvg = Buffer.from(`
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#063B73" stop-opacity="1"/>
          <stop offset="56%" stop-color="#063B73" stop-opacity="1"/>
          <stop offset="76%" stop-color="#063B73" stop-opacity="0.62"/>
          <stop offset="100%" stop-color="#042952" stop-opacity="0.35"/>
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="${width}" height="${height}" fill="url(#bgGrad)" />
      <!-- Subtle diagonal accent stripe -->
      <polygon points="782,0 804,0 714,${height} 692,${height}" fill="#F58220" opacity="0.95" />
      <rect x="0" y="${height - 10}" width="${width}" height="10" fill="#F58220" />
      <!-- Headline & location -->
      <text x="68" y="252" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif" font-size="18" font-weight="700" letter-spacing="2.4" fill="#F58220">
        BENGKEL SPESIALIS KAKI-KAKI MOBIL
      </text>
      <text x="68" y="318" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif" font-size="48" font-weight="800" fill="#FFFFFF">
        Kaki-Kaki Sehat,
      </text>
      <text x="68" y="378" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif" font-size="48" font-weight="800" fill="#FFFFFF">
        Perjalanan Lebih <tspan fill="#F58220">Aman</tspan>
      </text>
      <text x="68" y="446" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif" font-size="20" font-weight="500" fill="#DBEAFE">
        Racksteer • Shock Absorber • Ball Joint • Engine Mounting
      </text>
      <text x="68" y="538" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif" font-size="18" font-weight="600" fill="#FFFFFF" opacity="0.92">
        Jl. Mr. Sartono, Mojosongo, Jebres, Kota Surakarta
      </text>
    </svg>
  `);

  const logoWhite = await sharp(path.join(BRAND_DIR, "logo-horizontal-dark.png"))
    .resize({ width: 320 })
    .toBuffer();

  await sharp({
    create: {
      width,
      height,
      channels: 4,
      background: { r: 6, g: 59, b: 115, alpha: 1 },
    },
  })
    .composite([
      { input: heroBg, left: width - 580, top: 0 },
      { input: overlaySvg, left: 0, top: 0 },
      { input: logoWhite, left: 72, top: 82 },
    ])
    .jpeg({ quality: 88, mozjpeg: true })
    .toFile(path.join(ROOT, "public", "og-image.jpg"));

  console.log("Saved public/og-image.jpg (1200x630)");
}

async function main() {
  await ensureDirs();
  await processLightLogo(
    path.join(REF_DIR, "logo-horizontal-light-original.jpeg"),
    path.join(BRAND_DIR, "logo-horizontal-light.png"),
    { removeWatermark: true, padding: 14 }
  );
  await processLightLogo(
    path.join(REF_DIR, "logo-icon-blue-original.jpeg"),
    path.join(BRAND_DIR, "logo-icon-blue.png"),
    { removeWatermark: false, padding: 16 }
  );
  await processDarkHorizontalLogo(
    path.join(REF_DIR, "logo-horizontal-dark-original.jpeg"),
    path.join(BRAND_DIR, "logo-horizontal-dark.png"),
    14
  );
  await processDarkIcons(path.join(REF_DIR, "logo-icon-dark-original.jpeg"));
  await copyOptimizedImages();
  await generateOgImage();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
