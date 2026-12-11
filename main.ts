// The Fridge at 3 A.M. — entri "One Image" untuk make.fun.
// Program ini menulis SATU gambar, /output/entry.png: bagian dalam kulkas
// pada jam 3 pagi, ketika makanan menjalani kehidupan malam rahasianya.
// Gambarnya adalah ilustrasi orisinal yang dikirim bersama repo ini
// (fridge.png); program hanya memvalidasi dan menyalinnya secara
// deterministik ke lokasi output, tanpa network dan tanpa dependensi.
//
// Gate yang harus dipenuhi (lihat RULES.txt): PNG utuh, maksimal
// 1 MiB (1.048.576 byte) dan maksimal 1024 x 1024 piksel.

import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1_048_576;
const MAX_SIDE = 1024;

// Tanda tangan PNG: 8 byte pertama setiap file PNG yang utuh.
const PNG_SIGNATURE = Buffer.from([
  0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
]);

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// Dimensi PNG tinggal di chunk IHDR: lebar di byte 16-19 dan tinggi di
// byte 20-23 (big-endian, 32-bit).
function pngDimensions(bytes: Buffer): { width: number; height: number } {
  if (bytes.length < 24) fail("file terlalu pendek untuk menjadi PNG");
  if (!bytes.subarray(0, 8).equals(PNG_SIGNATURE)) {
    fail("bukan file PNG (tanda tangan tidak cocok)");
  }
  if (bytes.toString("ascii", 12, 16) !== "IHDR") {
    fail("chunk pertama bukan IHDR");
  }
  return {
    width: bytes.readUInt32BE(16),
    height: bytes.readUInt32BE(20),
  };
}

function main(): void {
  const here = dirname(fileURLToPath(import.meta.url));
  const source = join(here, "fridge.png");
  const output =
    process.env.ENTRY_OUTPUT ?? "/output/entry.png";

  let image: Buffer;
  try {
    image = readFileSync(source);
  } catch {
    fail(`tidak bisa membaca ${source}`);
  }

  const { width, height } = pngDimensions(image);
  if (image.length > MAX_BYTES) {
    fail(`ukuran ${image.length} byte melebihi gate 1 MiB`);
  }
  if (width > MAX_SIDE || height > MAX_SIDE) {
    fail(`dimensi ${width}x${height} melebihi gate 1024x1024`);
  }

  mkdirSync(dirname(output), { recursive: true });
  writeFileSync(output, image);

  // Periksa ulang hasil tulisannya: baca kembali file output dan pastikan
  // isinya byte-identik dengan sumber, supaya run yang rusak ketahuan di
  // sini, bukan di gate penilai.
  const written = readFileSync(output);
  const sourceHash = createHash("sha256").update(image).digest("hex");
  const writtenHash = createHash("sha256").update(written).digest("hex");
  if (writtenHash !== sourceHash) {
    fail(`output ${output} tidak byte-identik dengan sumber`);
  }

  const sha256 = sourceHash;
  console.log(`wrote ${output}`);
  console.log(`bytes: ${image.length}`);
  console.log(`dimensions: ${width}x${height}`);
  console.log(`sha256: ${sha256}`);
}

main();
