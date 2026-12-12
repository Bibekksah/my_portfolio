import createMDX from "@next/mdx";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [{
      source: "/og-image",
      destination: "/images/bibek-kumar-sah-social.png",
      permanent: true,
    }];
  },
};

export default createMDX()(nextConfig);
