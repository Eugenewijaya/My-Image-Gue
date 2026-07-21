import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Ignore Node-specific dependencies in Transformers.js when bundling for the browser
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      "onnxruntime-node": false,
      "sharp": false,
    };
    return config;
  },
  turbopack: {},
  serverExternalPackages: ["@xenova/transformers"],
};

export default nextConfig;
