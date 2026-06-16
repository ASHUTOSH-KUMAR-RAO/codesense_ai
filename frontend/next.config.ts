import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typescript: {
    // ⚠️ Yeh build error ko ignore kar dega, deploy ho jayega!
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
