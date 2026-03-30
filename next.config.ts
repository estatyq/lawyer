import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  allowedDevOrigins: ["127.0.0.1", "localhost"],
  webpack: (config) => {
    config.cache = false;
    return config;
  },
};

export default nextConfig;
