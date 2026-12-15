import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  compress: true,
  async redirects() {
    return [{ source: "/kawi", destination: "/work/kawi", permanent: true }];
  }
};

export default nextConfig;
