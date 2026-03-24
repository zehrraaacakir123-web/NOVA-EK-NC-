/** @type {import('next').NextConfig} */
const nextConfig = {
  // NEXT.JS MONOREPO TRANSPILATION
  // Bu ayar sayesinde 'apps/web' projesi 'packages/ai-engine' gibi
  // yerel paketleri Node.js modülü gibi (Hızlı ve Güvenli) kullanabilir.
  transpilePackages: ['ai-engine', 'database'],

  // API Streaming ve AI Performance için ayarlar (SSE)
  experimental: {
    // Vercel'de çoklu ajanların hızlı yanıt vermesi için:
    serverActions: {
      bodySizeLimit: '2mb',
    },
  },

  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'avatar.vercel.sh',
      },
    ],
  },
};

module.exports = nextConfig;
