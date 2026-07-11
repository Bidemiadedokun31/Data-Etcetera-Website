/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Using unoptimized images for now to keep hosting simple/cheap (works on any static-friendly host).
    // Remove this once deploying to a platform with image optimization (e.g. Vercel) if desired.
    unoptimized: true,
  },
};

export default nextConfig;
