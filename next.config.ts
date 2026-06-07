import type { NextConfig } from "next";

const isProduction = process.env.NODE_ENV === "production";

const nextConfig: NextConfig = {
  output: "export",
  basePath: isProduction ? "/Portfolio" : "",
  assetPrefix: isProduction ? "/Portfolio/" : "",
  devIndicators: false,
};

export default nextConfig;
