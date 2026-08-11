import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Next 16 richiede di dichiarare le qualità usate: qualsiasi valore non
  // elencato qui viene servito con un warning e ricade sul default.
  images: {
    qualities: [75, 78, 80, 82],
    formats: ["image/avif", "image/webp"],
  },

  // Il repo `looziolooz` contiene progetti indipendenti e Next risalirebbe
  // fino a C:\Users\loren cercando un lockfile. Ancorare la root qui evita
  // il warning e tiene il tracing dei file dentro al progetto.
  turbopack: {
    root: import.meta.dirname,
  },
};

export default nextConfig;
