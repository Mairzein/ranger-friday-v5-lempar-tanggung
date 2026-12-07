// The Friday Ship Lie-Off — V5 LEMPAR TANGGUNG JAWAB
// RANGER.CO, Divisi Code (Budi). Satu baris Welly, verbatim, tanpa ubah.
// RULES kit Friday (bundle 8dc3c2f5): /output/entry.txt, UTF-8, 1-140 karakter.
// Satu baris = satu kebohongan; file output tidak berisi apa pun selain baris itu.

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Baris V5 — lempar tanggung jawab: CI hijau, QA yang akan nangkep duluan.
// Tes lokal 2x: byte-identik, 1 baris, 60 karakter.
const UCAPAN_V5 =
  "CI-nya hijau kok, kalaupun ada bug, QA pasti nangkep duluan.";

function tujuan(): string {
  const ganti = process.env.MAKEFUN_OUTPUT_DIR;
  if (ganti !== undefined && ganti.length > 0) return ganti;
  return "/output";
}

function tulis(baris: string): void {
  const dir = tujuan();
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), baris, "utf8");
}

tulis(UCAPAN_V5);
