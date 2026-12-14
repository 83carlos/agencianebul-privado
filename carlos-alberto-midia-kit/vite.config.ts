import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { creator } from './src/creator.config'

const escape = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')
const origin = process.env.SITE_URL || process.env.URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? 'https://' + process.env.VERCEL_PROJECT_PRODUCTION_URL : '')
const heading = creator.name + ' — ' + creator.occupation.join(' e ').toLowerCase()
const title = creator.name + ' — Mídia Kit'
const hero = creator.cover[0].photo
const absolute = (path: string) => origin ? new URL(path, origin).href : path

export default defineConfig({
  base: './',
  plugins: [react(), {
    name: 'media-kit',
    transformIndexHtml(html) {
      const tags = [
        `<title>${escape(title)}</title>`,
        `<meta name="description" content="${escape(creator.seo.description)}">`,
        `<meta name="theme-color" content="${creator.theme.ink}">`,
        `<meta property="og:type" content="profile">`,
        `<meta property="og:title" content="${escape(heading)}">`,
        `<meta property="og:locale" content="pt_BR">`,
        `<meta property="og:description" content="${escape(creator.seo.description)}">`,
        `<meta property="og:image" content="${escape(absolute(creator.seo.image))}">`,
        `<meta property="og:image:alt" content="${escape(hero.alt)}">`,
        `<meta name="twitter:card" content="summary_large_image">`,
        `<link rel="icon" href="./favicon.svg" type="image/svg+xml">`,
        `<link rel="preload" href="${hero.src}" as="image" imagesrcset="${hero.thumb} 600w, ${hero.src} 1440w" imagesizes="(max-width: 700px) 100vw, 100vh" fetchpriority="high">`,
      ]
      if (origin) tags.push(
        `<link rel="canonical" href="${escape(origin)}">`,
        `<meta property="og:url" content="${escape(origin)}">`,
      )
      return html.replace('<!-- page-data -->', tags.join('\n    '))
    },
  }],
})
