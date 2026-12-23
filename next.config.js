/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: { unoptimized: true },
  env: {
    // "production", "preview" ou "development" sur Vercel ; vide en local.
    // Sur les déploiements de prévisualisation, le mode maintenance est ignoré.
    NEXT_PUBLIC_DEPLOY_ENV: process.env.VERCEL_ENV || '',
  },
};

module.exports = nextConfig;
