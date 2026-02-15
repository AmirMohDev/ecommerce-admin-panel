/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  reactCompiler: true,
  images: {
        remotePatterns: [
      {
        protocol: 'https',
        hostname: 'dkstatics-public.digikala.com/**',
      }]
  },
};

export default nextConfig;
