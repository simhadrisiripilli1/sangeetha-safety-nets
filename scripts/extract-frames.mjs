import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { execFileSync } from "node:child_process";
import sharp from "sharp";

const ROOT = process.cwd();
const ZIP_NAME =
  "watermark-removed-Drone_filming_apartment_safety_nets_6c347839_72f72bab-jpg-frames.zip";
const ZIP_PATH = path.join(ROOT, ZIP_NAME);
const OUT_DIR = path.join(ROOT, "public", "frames", "main-sequence");
const TEMP_DIR = path.join(os.tmpdir(), "sangeetha-frames-extract");

const WEBP_QUALITY = 80;
const EXPECTED_COUNT = 120;

async function main() {
  if (!fs.existsSync(ZIP_PATH)) {
    throw new Error(`Original ZIP archive not found at ${ZIP_PATH}`);
  }

  // Clean temp directory only (never touch original ZIP)
  fs.rmSync(TEMP_DIR, { recursive: true, force: true });
  fs.mkdirSync(TEMP_DIR, { recursive: true });
  fs.mkdirSync(OUT_DIR, { recursive: true });

  console.log("Extracting frames to temporary directory...");
  execFileSync(
    "python",
    [
      "-c",
      `import zipfile, sys; z = zipfile.ZipFile(sys.argv[1]); z.extractall(sys.argv[2]); print(len(z.namelist()))`,
      ZIP_PATH,
      TEMP_DIR,
    ],
    { stdio: "inherit" }
  );

  const files = fs
    .readdirSync(TEMP_DIR)
    .filter((f) => /^ezgif-frame-\d+\.jpg$/i.test(f))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

  if (files.length !== EXPECTED_COUNT) {
    throw new Error(`Expected ${EXPECTED_COUNT} frames, found ${files.length}`);
  }

  console.log(`Converting ${files.length} JPEG frames to optimized WebP (q=${WEBP_QUALITY})...`);

  let totalIn = 0;
  let totalOut = 0;
  let width = 0;
  let height = 0;

  // Convert in small concurrent batches to stay fast and memory-light
  const BATCH_SIZE = 8;
  for (let i = 0; i < files.length; i += BATCH_SIZE) {
    const batch = files.slice(i, i + BATCH_SIZE);
    await Promise.all(
      batch.map(async (file, offset) => {
        const index = i + offset + 1;
        const srcPath = path.join(TEMP_DIR, file);
        const destName = `frame-${String(index).padStart(3, "0")}.webp`;
        const destPath = path.join(OUT_DIR, destName);

        const stat = fs.statSync(srcPath);
        totalIn += stat.size;

        const info = await sharp(srcPath)
          .webp({ quality: WEBP_QUALITY, effort: 4 })
          .toFile(destPath);

        totalOut += info.size;
        if (index === 1) {
          width = info.width;
          height = info.height;
        }
      })
    );
  }

  const manifest = {
    sequence: "main-sequence",
    sourceArchive: ZIP_NAME,
    frameCount: files.length,
    width,
    height,
    aspectRatio: width / height,
    format: "webp",
    pattern: "/frames/main-sequence/frame-{NNN}.webp",
    quality: WEBP_QUALITY,
    originalBytes: totalIn,
    optimizedBytes: totalOut,
    savingsPercent: Number((((totalIn - totalOut) / totalIn) * 100).toFixed(1)),
    segments: {
      grandReveal: { start: 1, end: 40, label: "Grand Apartment Reveal" },
      balconyApproach: { start: 41, end: 70, label: "Balcony Approach" },
      safetyNetDetail: { start: 71, end: 96, label: "Safety Net Close-Up" },
      transition: { start: 97, end: 106, label: "Interior Cross-Dissolve" },
      familySafety: { start: 107, end: 120, label: "Family & Child Safety" },
    },
  };

  fs.writeFileSync(
    path.join(OUT_DIR, "manifest.json"),
    JSON.stringify(manifest, null, 2),
    "utf-8"
  );

  fs.rmSync(TEMP_DIR, { recursive: true, force: true });

  console.log(
    `Done! ${files.length} WebP frames (${width}x${height}). ` +
      `${(totalIn / 1024 / 1024).toFixed(2)} MB -> ${(totalOut / 1024 / 1024).toFixed(2)} MB ` +
      `(${manifest.savingsPercent}% smaller).`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
