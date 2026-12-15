import sharp from 'sharp';

const inputPath = '/vercel/share/v0-project/public/images/logo-original.png';
const outputPath = '/vercel/share/v0-project/public/images/logo.png';

// Site background color: oklch(0.13 0.005 250) ≈ #1d1d21
const BG_R = 29;
const BG_G = 29;
const BG_B = 33;

async function processLogo() {
  try {
    const image = sharp(inputPath);
    const metadata = await image.metadata();
    const { width, height } = metadata;

    console.log(`Input image: ${width}x${height}`);

    // Extract raw pixel data
    const { data, info } = await image
      .ensureAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });

    console.log(`Raw buffer: ${info.width}x${info.height}, channels: ${info.channels}`);

    const pixels = Buffer.from(data);
    const channels = info.channels; // Should be 4 (RGBA)

    // Threshold for "white-ish" detection
    const WHITE_THRESHOLD = 200;

    for (let i = 0; i < pixels.length; i += channels) {
      const r = pixels[i];
      const g = pixels[i + 1];
      const b = pixels[i + 2];
      const a = pixels[i + 3];

      if (a === 0) {
        // Fully transparent -> fill with bg color
        pixels[i] = BG_R;
        pixels[i + 1] = BG_G;
        pixels[i + 2] = BG_B;
        pixels[i + 3] = 255;
        continue;
      }

      // Calculate "whiteness" - how close to white this pixel is
      const brightness = (r + g + b) / 3;

      if (r > WHITE_THRESHOLD && g > WHITE_THRESHOLD && b > WHITE_THRESHOLD) {
        // This is a white/near-white pixel - replace with bg color
        // Blend based on how white it is (smoother transition)
        const whiteness = Math.min(1, (brightness - WHITE_THRESHOLD) / (255 - WHITE_THRESHOLD));
        pixels[i] = Math.round(r * (1 - whiteness) + BG_R * whiteness);
        pixels[i + 1] = Math.round(g * (1 - whiteness) + BG_G * whiteness);
        pixels[i + 2] = Math.round(b * (1 - whiteness) + BG_B * whiteness);
      } else if (brightness > 160) {
        // Light gray transition zone - partial blend for smooth edges
        const blendFactor = (brightness - 160) / (WHITE_THRESHOLD - 160);
        pixels[i] = Math.round(r * (1 - blendFactor) + BG_R * blendFactor);
        pixels[i + 1] = Math.round(g * (1 - blendFactor) + BG_G * blendFactor);
        pixels[i + 2] = Math.round(b * (1 - blendFactor) + BG_B * blendFactor);
      }
      // Dark pixels (the actual logo drawing) remain unchanged
    }

    await sharp(pixels, {
      raw: {
        width: info.width,
        height: info.height,
        channels: channels,
      },
    })
      .png({ quality: 100 })
      .toFile(outputPath);

    console.log(`Logo processed successfully! Saved to ${outputPath}`);
  } catch (err) {
    console.error('Error processing logo:', err);
    process.exit(1);
  }
}

processLogo();
