import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  // habilita src/app/global-not-found.tsx: há um layout raiz por idioma
  experimental: { globalNotFound: true },
  allowedDevOrigins: ["192.168.18.10", "192.168.18.6"],
};

export default nextConfig;
