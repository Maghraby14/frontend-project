/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  images: {
    remotePatterns: [{ hostname: "cdn.dummyjson.com" }],
  },
};

export default nextConfig;
