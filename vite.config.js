import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { siteUrl } from './site.config.js'

// GitHub Pages menaruh website di "/irgi-portfolio/", sedangkan Vercel di "/".
const hostingBase = process.env.VERCEL ? '/' : new URL(siteUrl).pathname

/** Menuliskan alamat website ke index.html, sitemap.xml, dan robots.txt. */
const siteFiles = {
  name: 'site-files',
  transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', siteUrl),
  generateBundle() {
    this.emitFile({
      type: 'asset',
      fileName: 'sitemap.xml',
      source: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${siteUrl}</loc>
  </url>
</urlset>
`,
    })
    this.emitFile({
      type: 'asset',
      fileName: 'robots.txt',
      source: `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}sitemap.xml\n`,
    })
  },
}

export default defineConfig(({ command, isPreview }) => ({
  // Saat `npm run dev` website tetap dibuka di http://localhost:5173/
  base: command === 'build' || isPreview ? hostingBase : '/',
  plugins: [react(), tailwindcss(), siteFiles],
  build: {
    // File Three.js memang besar, tetapi baru diunduh saat section 3D didekati.
    chunkSizeWarningLimit: 1100,
  },
}))
