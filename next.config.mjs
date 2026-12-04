/** @type {import('next').NextConfig} */
const config = {
  output: 'export',
  trailingSlash: true,
  basePath: new URL(process.env.SITE_URL || 'http://localhost:3000').pathname.replace(/\/+$/, ''),
  poweredByHeader: false,
  devIndicators: false,
}

export default config
