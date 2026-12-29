
/** @type {import("next").NextConfig} */
const nextConfig = {
  output: "standalone",
  trailingSlash: false,
  reactStrictMode: true,
  poweredByHeader: false,
  images: { unoptimized: true },
};
export default nextConfig;
