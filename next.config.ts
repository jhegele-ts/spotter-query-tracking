import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  turbopack: {
    rules: {
      "*.wasm": {
        type: "wasm",
      },
    },
  },
};

export default nextConfig;
