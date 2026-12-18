import type { NextConfig } from "next";

/* Static export, like the other onestweb sites: `npm run build` writes
   the whole site to out/, which is zipped and uploaded to public_html.
   No server code runs: the booking hand-off happens in WhatsApp. */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  reactCompiler: true,
};

export default nextConfig;
