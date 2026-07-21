const { i18n } = require('next-i18next/plugin');
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  env: {
    NEXT_PUBLIC: {
      NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api',
    },
  },
  i18n: {
    supportedLanguages: ['id'],
    defaultLocale: 'id',
    localeDetection: true,
  },
  future: {
    webpack5: true,
  },
}

module.exports = nextConfig