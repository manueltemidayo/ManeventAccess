import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /** `/` now renders the platform welcome screen; no request-level redirect. */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;
