import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep the same URLs as the old Jekyll site (/shop/, /policies/privacy/, ...).
  trailingSlash: true,
};

export default nextConfig;
