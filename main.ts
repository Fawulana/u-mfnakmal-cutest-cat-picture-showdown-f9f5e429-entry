// Cutest Cat Picture Showdown — entry program.
//
// Writes the AI-generated kitten artwork shipped in this repository
// (cat.jpg, an image-model asset) to /output/entry.png, byte for byte.
// The program is fully deterministic and offline: it only reads the
// bundled asset, validates it against the competition's gate caps
// (a whole PNG or JPEG, at most 1 MiB and 1024x1024 pixels), and
// copies it to the output path. Two runs therefore produce identical
// bytes. Copying an image the repository holds is explicitly allowed
// by the bounty rules (RULES.txt).
//
// Usage: node main.ts
//   The output directory defaults to /output. For local verification
//   it can be overridden with the OUTPUT_DIR environment variable.

import { createHash } from "node:crypto";
import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1_048_576; // 1 MiB gate cap
const MAX_DIMENSION = 1024; // 1024x1024 gate cap

const ASSET_NAME = "cat.jpg";
const OUTPUT_NAME = "entry.png";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

/** Parse width/height out of a JPEG's Start-Of-Frame segment. */
function jpegDimensions(buf: Buffer): { width: number; height: number } {
  if (buf.length < 4 || buf[0] !== 0xff || buf[1] !== 0xd8) {
    fail("asset is not a JPEG (missing SOI marker)");
  }
  let offset = 2;
  while (offset + 9 < buf.length) {
    if (buf[offset] !== 0xff) fail("corrupt JPEG marker stream");
    const marker = buf[offset + 1];
    // SOF0 (baseline) and SOF2 (progressive) carry the dimensions.
    if (marker === 0xc0 || marker === 0xc2) {
      const height = buf.readUInt16BE(offset + 5);
      const width = buf.readUInt16BE(offset + 7);
      return { width, height };
    }
    if (marker === 0xd8 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) {
      offset += 2; // standalone markers have no length field
      continue;
    }
    const length = buf.readUInt16BE(offset + 2);
    offset += 2 + length;
  }
  fail("no JPEG Start-Of-Frame segment found");
}

function main(): void {
  const here = dirname(fileURLToPath(import.meta.url));
  const assetPath = join(here, ASSET_NAME);
  if (!existsSync(assetPath)) fail(`bundled artwork not found: ${assetPath}`);

  const asset = readFileSync(assetPath);
  if (asset.length === 0) fail("bundled artwork is empty");
  if (asset.length > MAX_BYTES) {
    fail(`asset is ${asset.length} bytes, over the 1 MiB gate cap`);
  }
  // The asset must end with the JPEG End-Of-Image marker: a whole JPEG.
  if (asset[asset.length - 2] !== 0xff || asset[asset.length - 1] !== 0xd9) {
    fail("asset is not a whole JPEG (missing EOI marker)");
  }
  const { width, height } = jpegDimensions(asset);
  if (width > MAX_DIMENSION || height > MAX_DIMENSION) {
    fail(`asset is ${width}x${height}, over the 1024x1024 gate cap`);
  }

  const outDir = process.env.OUTPUT_DIR ?? "/output";
  const resolvedOut = resolve(outDir);
  if (resolvedOut === here || resolvedOut.startsWith(here + "/")) {
    fail("OUTPUT_DIR must not point inside the entry repository");
  }
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, OUTPUT_NAME);
  copyFileSync(assetPath, outPath);

  // Confirm the copy is byte-identical to the bundled asset.
  const written = readFileSync(outPath);
  const digest = (b: Buffer) => createHash("sha256").update(b).digest("hex");
  if (digest(written) !== digest(asset)) fail("output differs from the asset");

  console.log(
    `wrote ${outPath}: ${width}x${height} JPEG, ${written.length} bytes, sha256 ${digest(written)}`,
  );
}

main();
