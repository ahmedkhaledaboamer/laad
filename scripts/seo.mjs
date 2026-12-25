/**
 * Runs after `vite build`. For every page in src/data/seo.js it writes
 * dist/<page>/index.html with that page's own title, description, canonical
 * and social tags, so search engines and link previews see the right text
 * before any JavaScript runs. It also writes sitemap.xml and robots.txt,
 * and adds the FAQ structured data to the home page.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { PAGES, SITE_URL } from '../src/data/seo.js'
import { faqs } from '../src/data/faqs.js'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const template = readFileSync(join(dist, 'index.html'), 'utf8')

const home = PAGES['/']

function replaceAll(html, from, to) {
  if (!html.includes(from)) throw new Error(`SEO script: "${from.slice(0, 60)}" not found in index.html`)
  return html.split(from).join(to)
}

function pageHtml(path, page) {
  const url = SITE_URL + path
  // The template is written for https://example.com; switch to the configured domain first.
  let html = template.split('https://example.com').join(SITE_URL)
  html = replaceAll(html, `<title>${home.title}</title>`, `<title>${page.title}</title>`)
  html = replaceAll(html, `content="${home.title}"`, `content="${page.title}"`)
  html = replaceAll(html, `content="${home.description}"`, `content="${page.description}"`)
  html = replaceAll(html, `<link rel="canonical" href="${SITE_URL}/" />`, `<link rel="canonical" href="${url}" />`)
  html = replaceAll(html, `<meta property="og:url" content="${SITE_URL}/" />`, `<meta property="og:url" content="${url}" />`)

  if (path === '/') {
    const faq = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    }
    html = html.replace('</head>', `  <script type="application/ld+json">${JSON.stringify(faq)}</script>\n  </head>`)
  } else {
    const crumbs = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: page.title.split(/[:|]/)[0].trim(), item: url },
      ],
    }
    html = html.replace('</head>', `  <script type="application/ld+json">${JSON.stringify(crumbs)}</script>\n  </head>`)
  }
  return html
}

for (const [path, page] of Object.entries(PAGES)) {
  const file = path === '/' ? join(dist, 'index.html') : join(dist, path.slice(1), 'index.html')
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, pageHtml(path, page))
}

const today = new Date().toISOString().slice(0, 10)
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${Object.entries(PAGES)
  .map(([path, p]) => `  <url><loc>${SITE_URL}${path}</loc><lastmod>${today}</lastmod><priority>${p.priority}</priority></url>`)
  .join('\n')}
</urlset>
`
writeFileSync(join(dist, 'sitemap.xml'), sitemap)
writeFileSync(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`)

if (SITE_URL.includes('example.com')) console.warn('SEO: SITE_URL in src/data/seo.js is still the placeholder. Set the real domain before going live.')
console.log(`SEO: ${Object.keys(PAGES).length} pages, sitemap.xml and robots.txt written for ${SITE_URL}`)
