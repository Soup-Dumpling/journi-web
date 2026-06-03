import type { NextConfig } from "next";
import { version } from "./package.json";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  env: {
    gitCommitHash: process.env.GIT_COMMIT_HASH,
    version: process.env.APP_VERSION || version,
  },
};

export default nextConfig;
