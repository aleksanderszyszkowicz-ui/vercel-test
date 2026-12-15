import sharp from "sharp";
import path from "path";

const INPUT = path.resolve("public/images/logo-original.png");
const OUTPUT = path.resolve("public/images/logo.png");

// Site background color: oklch(0.13 0.005 250) ≈ #1d1d21
const BG_R = 29;
const BG_G = 29;
const BG_B = 33;

// Threshold: pixels with R,G,B all above this are considered "white/light background"
const THRESHOLD = 200;

async function processLogo() {
  const image = sharp(INPUT).ensureAlpha();
  const { data, info } = await image.raw().toBuffer({ resolveWithObject: true });

  const pixels = Buffer.from(data);
  const channels = info.channels; // 4 (RGBA)

  for (let i = 0; i < pixels.length; i += channels) {
    const r = pixels[i];
    const g = pixels[i + 1];
    const b = pixels[i + 2];

    if (r > THRESHOLD && g > THRESHOLD && b > THRESHOLD) {
      // Replace white/near-white with site background
      pixels[i] = BG_R;
      pixels[i + 1] = BG_G;
      pixels[i + 2] = BG_B;
      pixels[i + 3] = 255;
    }
    // For light-gray transition pixels (anti-aliasing), blend towards bg
    else if (r > 160 && g > 160 && b > 160) {
      const factor = (r - 160) / (THRESHOLD - 160); // 0..1 how close to white
      pixels[i] = Math.round(r * (1 - factor) + BG_R * factor);
      pixels[i + 1] = Math.round(g * (1 - factor) + BG_G * factor);
      pixels[i + 2] = Math.round(b * (1 - factor) + BG_B * factor);
      pixels[i + 3] = 255;
    }
  }

  await sharp(pixels, {
    raw: {
      width: info.width,
      height: info.height,
      channels: info.channels,
    },
  })
    .png({ quality: 100 })
    .toFile(OUTPUT);

  console.log(`Logo processed: ${info.width}x${info.height} → ${OUTPUT}`);
}

processLogo().catch(console.error);
