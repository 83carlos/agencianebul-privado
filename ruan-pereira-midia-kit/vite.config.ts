import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { creator as c } from './src/creator.config'
const url = (process.env.SITE_URL || c.seo.url).replace(/\/?$/, '/')
const absolute = (src: string) => new URL(src, url).href
const title = c.name + ' — Mídia Kit'
const schema = {
  '@context': 'https://schema.org', '@type': 'Person',
  name: c.name, jobTitle: c.role, url, image: absolute(c.cover.src),
  sameAs: [c.contact.instagram, c.contact.tiktok],
}
const esc = (v: string) => v.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')
export default defineConfig({
  base: './',
  plugins: [react(), {
    name: 'creator-metadata',
    transformIndexHtml(html) {
      const tags = [
        '<title>' + esc(title) + '</title>',
        '<meta name="description" content="' + esc(c.seo.description) + '">',
        '<link rel="canonical" href="' + esc(url) + '">',
        '<meta name="theme-color" content="' + c.theme.sky + '">',
        '<link rel="icon" href="./favicon.svg" type="image/svg+xml">',
        '<meta property="og:type" content="profile">',
        '<meta property="og:locale" content="pt_BR">',
        '<meta property="og:url" content="' + esc(url) + '">',
        '<meta property="og:title" content="' + esc(title) + '">',
        '<meta property="og:description" content="' + esc(c.seo.description) + '">',
        '<meta property="og:image" content="' + esc(absolute(c.seo.image)) + '">',
        '<meta property="og:image:alt" content="' + esc(title) + '">',
        '<meta name="twitter:card" content="summary_large_image">',
        '<link rel="preload" as="image" href="' + c.cover.src + '" imagesrcset="' + c.cover.mobile + ' 720w, ' + c.cover.src + ' 1170w" imagesizes="(max-width: 760px) 100vw, 64vw" fetchpriority="high">',
        '<script type="application/ld+json">' + JSON.stringify(schema).replaceAll('<', '\\u003c') + '</script>',
      ]
      return html.replace('<!-- creator-head -->', tags.join('\n    '))
    },
  }],
})
