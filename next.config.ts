import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  async redirects() {
    return [
      // Vercel's own address serves the same pages, so send it to the real domain.
      {
        source: "/:path*",
        has: [{ type: "host", value: "eivindvik.vercel.app" }],
        destination: "https://www.eivindvik-for-og-no.no/:path*",
        permanent: true,
      },
      {
        source: "/rim",
        destination: "/dikt-og-tekstar",
        permanent: true,
      },
      {
        source: "/kapittel/:slug(prologar|rim|hoegtider|minneord|bankar)",
        destination: "/dikt-og-tekstar",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
