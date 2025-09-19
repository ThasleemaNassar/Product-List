/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    turbo: false, // disable Turbopack, force Webpack
  },
};

export default nextConfig;
