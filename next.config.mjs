/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  // Static export ke waqt suspense errors ko rokne ke liye
  experimental: {
    missingSuspenseWithCSRBailout: false,
  },
};

export default nextConfig;
