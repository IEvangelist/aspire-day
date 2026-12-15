// GitHub Pages has no SPA fallback: give every route its own index.html (with its own meta), plus a 404.html.
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const dist = 'dist'
const site = 'https://ievangelist.github.io/aspire-day'
const html = readFileSync(join(dist, 'index.html'), 'utf8')

// Real content for crawlers and link unfurlers that don't run JavaScript; React replaces it on mount.
const hide = 'position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap'
const london = `<main style="${hide}"><h1>Aspire Day London 2027: the conference all about Aspire</h1><p>A free, one-day, in-person conference. Real talks, real apps, and the people who build Aspire.</p><p>Friday 29 January 2027 at The Building Centre, 26 Store St, London WC1E 7BT. Co-located with MAUI Day London.</p><ul><li><a href="${site}/london/#about">About</a></li><li><a href="${site}/london/#speak">Call for speakers</a></li><li><a href="${site}/london/#agenda">Agenda</a></li><li><a href="${site}/london/#venue">Venue</a></li><li><a href="${site}/london/#sponsors">Sponsors</a></li><li><a href="${site}/london/#faq">FAQ</a></li><li><a href="${site}/code-of-conduct/">Code of conduct</a></li></ul></main>`
const conduct = `<main style="${hide}"><h1>Aspire Day code of conduct</h1><p>How everyone at Aspire Day treats each other, and how to report a problem. Adapted from the MAUI Day Code of Conduct and the Contributor Covenant 2.0.</p><p><a href="${site}/london/">Aspire Day London 2027</a></p></main>`
const withContent = (doc, body) => doc.replace('<div id="root"></div>', `<div id="root">${body}</div>`)

const routes = {
  london: { body: london },
  'code-of-conduct': {
    title: 'Code of conduct | Aspire Day',
    description: 'The Aspire Day code of conduct: how everyone at Aspire Day treats each other, and how to report a problem.',
    body: conduct,
  },
}

/** Swaps the page-specific meta in the built HTML. */
function page(route, { title, description, body }) {
  let out = withContent(html, body).replaceAll(`${site}/london/`, `${site}/${route}/`)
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
writeFileSync(join(dist, 'index.html'), withContent(html, london))
copyFileSync(join(dist, 'index.html'), join(dist, '404.html'))
writeFileSync(join(dist, '.nojekyll'), '')

