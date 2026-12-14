// GitHub Pages has no SPA fallback: give every route its own index.html (with its own meta), plus a 404.html.
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const dist = 'dist'
const site = 'https://ievangelist.github.io/aspire-day'
const html = readFileSync(join(dist, 'index.html'), 'utf8')

const routes = {
  london: {},
  'code-of-conduct': {
    title: 'Code of conduct | Aspire Day',
    description: 'The Aspire Day code of conduct: how everyone at Aspire Day treats each other, and how to report a problem.',
  },
}

/** Swaps the page-specific meta in the built HTML. */
function page(route, { title, description }) {
  let out = html.replaceAll(`${site}/london/`, `${site}/${route}/`)
  if (title) {
    out = out
      .replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
      .replace(/(property="og:title" content=")[^"]*/, `$1${title}`)
      .replace(/(name="twitter:title" content=")[^"]*/, `$1${title}`)
      .replace(/\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/, '')
  }
  if (description) {
    out = out
      .replace(/(name="description" content=")[^"]*/, `$1${description}`)
      .replace(/(property="og:description" content=")[^"]*/, `$1${description}`)
      .replace(/(name="twitter:description" content=")[^"]*/, `$1${description}`)
  }
  return out
}

for (const [route, meta] of Object.entries(routes)) {
  mkdirSync(join(dist, route), { recursive: true })
  writeFileSync(join(dist, route, 'index.html'), page(route, meta))
}
copyFileSync(join(dist, 'index.html'), join(dist, '404.html'))
writeFileSync(join(dist, '.nojekyll'), '')
