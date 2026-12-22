import type { NextConfig } from "next";
const config: NextConfig = {
  poweredByHeader: false,
  async redirects() { return [
    // The first address of the site: everything it earned moves to the domain.
    { source: "/:path*", has: [{ type: "host", value: "emohamedd.vercel.app" }], destination: "https://elgaouej.xyz/:path*", permanent: true },
    { source: "/resumely.pdf", destination: "/cv-amine-el-gaouej-fr.pdf", permanent: true },
    { source: "/cv-mohamed-amine-el-gaouej-fr.pdf", destination: "/cv-amine-el-gaouej-fr.pdf", permanent: true },
    { source: "/cv-mohamed-amine-el-gaouej-en.pdf", destination: "/cv-amine-el-gaouej-en.pdf", permanent: true },
  ]; },
  async headers() {
    return [
      { source: "/(.*)", headers: [
        { key: "X-Content-Type-Options", value: "nosniff" }, { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "X-Frame-Options", value: "DENY" }, { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" } ] },
      { source: "/:dir(soie|ecrans)/:f*", headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=2592000" }] },
    ];
  },
};
export default config;
