/** @type {import('next').NextConfig} */
const nextConfig = {
  // TypeScript aur ESLint ke errors ko build ke waqt ignore karne ke liye
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  // Experimental flags ki ab zaroorat nahi hai ya unka naam badal gaya hai
  experimental: {
    // Agar koi specific experimental feature chahiye ho toh hi yahan likhein
  },
};

export default nextConfig;