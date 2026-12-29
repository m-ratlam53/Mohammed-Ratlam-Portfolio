import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { person, projects } from './src/data.js'

const SITE = 'https://mohammed-ratlam-portfolio.vercel.app'
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/** Gives every project its own page file, so search engines and link previews see the right details. */
function pages() {
  return {
    name: 'pages',
    apply: 'build',
    enforce: 'post',
    generateBundle(_, bundle) {
      const home = bundle['index.html'].source
      const set = (html, pattern, value) => {
        if (!pattern.test(html)) throw new Error(`index.html is missing ${pattern}`)
        return html.replace(pattern, (_m, before, after) => before + esc(value) + after)
      }
      const page = ({ path, title, description, image }) => {
        let html = set(home, /(<title>)[^<]*(<\/title>)/, title)
        html = set(html, /(<link rel="canonical" href=")[^"]*(")/, SITE + path)
        html = set(html, /(<meta property="og:url" content=")[^"]*(")/, SITE + path)
        html = set(html, /(<meta property="og:title" content=")[^"]*(")/, title)
        html = set(html, /(<meta name="description" content=")[^"]*(")/, description)
        html = set(html, /(<meta property="og:description" content=")[^"]*(")/, description)
        return set(html, /(<meta property="og:image" content=")[^"]*(")/, SITE + image)
      }
      const emit = (fileName, source) => this.emitFile({ type: 'asset', fileName, source })

      for (const p of projects) {
        emit(`projects/${p.slug}.html`, page({
          path: `/projects/${p.slug}`,
          title: `${p.name} case study | ${person.name}`,
          description: `${p.kind}. ${p.summary}`,
          image: `/og/${p.slug}.jpg`,
        }))
      }
      emit('404.html', home
        .replace(/<title>[^<]*<\/title>/, `<title>Page not found | ${person.name}</title>\n    <meta name="robots" content="noindex" />`)
        .replace(/\s*<link rel="canonical"[^>]*>/, ''))
      emit('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`)
      const urls = ['/', ...projects.map((p) => `/projects/${p.slug}`)]
      emit('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${SITE}${u}</loc></url>`).join('\n')}\n</urlset>\n`)
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), pages()],
  // three.js is large, but it loads separately after the page text is visible.
  build: { chunkSizeWarningLimit: 1000 },
})
