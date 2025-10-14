/** @type {import('next').NextConfig} */
const nextConfig = {
  // Permitir orígenes locales en desarrollo
  allowedDevOrigins: [
    'http://localhost:3000',
    'http://127.0.0.1:3000',
    'http://172.31.0.152:3000', // tu IP local
  ],

  // 👇 Permitir cargar imágenes desde TMDB
  images: {
    domains: ['image.tmdb.org'],
  },
};

module.exports = nextConfig;
