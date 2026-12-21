import type { NextConfig } from "next";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const nextConfig: NextConfig = {
  // Katalog domowy zawiera przypadkowy package-lock.json, przez co Turbopack
  // wykrywał roota poza repo. Przypinamy go na sztywno do folderu projektu.
  turbopack: {
    root: dirname(fileURLToPath(import.meta.url)),
  },
  // Generatory voucherów to samodzielne strony HTML w /public.
  // Pod ładnymi adresami serwujemy je przez rewrite.
  rewrites() {
    return [
      { source: "/voucher", destination: "/voucher.html" },
      { source: "/rodzinne/voucher", destination: "/rodzinne/voucher.html" },
    ];
  },
};

export default nextConfig;
