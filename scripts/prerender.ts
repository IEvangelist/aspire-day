// Prerender for GitHub Pages: every route gets its own index.html with page-specific meta,
// crawler-visible content and (for speakers and talks) a generated 1200x630 share image.
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { Resvg } from '@resvg/resvg-js'
import satori from 'satori'

import { events, speakerPath, talkPath, type EventInfo, type Speaker } from '../src/data/events'

const dist = 'dist'
const site = 'https://ievangelist.github.io/aspire-day'
const html = readFileSync(join(dist, 'index.html'), 'utf8')
const font = (w: number) => readFileSync(`node_modules/@fontsource/poppins/files/poppins-latin-${w}-normal.woff`)
const fonts = [400, 600, 700].map((weight) => ({ name: 'Poppins', data: font(weight), weight: weight as 400 | 600 | 700, style: 'normal' as const }))
const dataUri = (path: string, type: string) => `data:${type};base64,${readFileSync(path).toString('base64')}`
const backdrop = dataUri('scripts/og/backdrop.jpg', 'image/jpeg')
const badge = dataUri('scripts/og/badge.png', 'image/png')
const avatar = (s: Speaker) => dataUri(join('public', s.avatar), 'image/jpeg')
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

// Satori takes a React-like element tree; plain objects keep this script free of JSX.
type Node = { type: string; props: Record<string, unknown> }
const h = (type: string, style: Record<string, unknown>, ...children: (Node | string)[]): Node => ({ type, props: { style, children } })
const img = (src: string, style: Record<string, unknown>): Node => ({ type: 'img', props: { src, style } })

// Centre-safe layout: small link cards crop the middle 630x630 square, so everything that matters lives there.
function frame(event: EventInfo, body: Node) {
  return h(
    'div',
    { width: 1200, height: 630, display: 'flex', position: 'relative', fontFamily: 'Poppins', color: '#fff', background: '#0f0d1d' },
    img(backdrop, { position: 'absolute', inset: 0, width: 1200, height: 630, opacity: 0.6 }),
    h('div', { position: 'absolute', inset: 0, display: 'flex', background: 'radial-gradient(circle at 50% 45%, rgba(15,13,29,0.92) 0%, rgba(15,13,29,0.78) 38%, rgba(15,13,29,0.35) 75%)' }),
    h('div', { position: 'absolute', left: 285, width: 630, top: 0, bottom: 96, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }, body),
    h(
      'div',
      { position: 'absolute', left: 285, width: 630, bottom: 34, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14 },
      img(badge, { width: 52, height: 52 }),
      h('div', { display: 'flex', flexDirection: 'column', alignItems: 'flex-start' },
        h('div', { fontSize: 22, fontWeight: 700 }, `${event.title} 2027`),
        h('div', { fontSize: 17, color: '#b9aaee' }, `${event.dateLabel}  /  ${event.venue.name}`)),
    ),
  )
}

const pill = (text: string, solid: boolean) =>
  h('div', { display: 'flex', padding: '6px 18px', borderRadius: 999, fontSize: 20, fontWeight: 600, background: solid ? '#512bd4' : 'rgba(116,85,221,0.35)', color: solid ? '#fff' : '#dcd5f6' }, text)

function speakerCard(event: EventInfo, s: Speaker) {
  return frame(
    event,
    h('div', { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 },
      img(avatar(s), { width: 220, height: 220, borderRadius: 999, border: '6px solid #7455dd', objectFit: 'cover' }),
      pill(s.role, s.role === 'Keynote'),
      h('div', { fontSize: 54, fontWeight: 700, lineHeight: 1.05, letterSpacing: -1 }, s.name),
      h('div', { fontSize: 24, color: '#b9aaee' }, s.title)),
  )
}

function talkCard(event: EventInfo, talk: EventInfo['talks'][number]) {
  const people = talk.speakers.map((id) => event.speakers.find((s) => s.id === id)!).filter(Boolean)
  return frame(
    event,
    h('div', { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18 },
      pill(`${talk.kind}  /  ${talk.time}`, talk.kind === 'Keynote'),
      h('div', { fontSize: 66, fontWeight: 700, lineHeight: 1.02, letterSpacing: -1.5, maxWidth: 600, justifyContent: 'center' }, talk.title.toUpperCase()),
      h('div', { display: 'flex', marginTop: 4 }, ...people.map((p, i) => img(avatar(p), { width: 120, height: 120, borderRadius: 999, border: '5px solid #0f0d1d', marginLeft: i ? -26 : 0, objectFit: 'cover' }))),
      h('div', { fontSize: 28, fontWeight: 600 }, people.map((p) => p.name).join(' & '))),
  )
}

async function png(node: Node, out: string) {
  const svg = await satori(node as never, { width: 1200, height: 630, fonts })
  mkdirSync(join(dist, out, '..'), { recursive: true })
  writeFileSync(join(dist, out), new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng())
}

const hide = 'position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap'

type Page = { path: string; title: string; description: string; image?: { url: string; alt: string }; body: string; jsonLd?: object | null }

function render(p: Page) {
  const url = `${site}${p.path}`
  let out = html
    .replaceAll(`${site}/london/`, url)
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(p.title)}</title>`)
    .replace(/(name="description" content=")[^"]*/, `$1${esc(p.description)}`)
    .replace(/(property="og:title" content=")[^"]*/, `$1${esc(p.title)}`)
    .replace(/(name="twitter:title" content=")[^"]*/, `$1${esc(p.title)}`)
    .replace(/(property="og:description" content=")[^"]*/, `$1${esc(p.description)}`)
    .replace(/(name="twitter:description" content=")[^"]*/, `$1${esc(p.description)}`)
    .replace('<div id="root"></div>', `<div id="root"><main style="${hide}">${p.body}</main></div>`)
  if (p.image) {
    out = out
      .replace(/(property="og:image" content=")[^"]*/, `$1${p.image.url}`)
      .replace(/(property="og:image:secure_url" content=")[^"]*/, `$1${p.image.url}`)
      .replace(/(property="og:image:type" content=")[^"]*/, '$1image/png')
      .replace(/(name="twitter:image" content=")[^"]*/, `$1${p.image.url}`)
      .replace(/(property="og:image:alt" content=")[^"]*/, `$1${esc(p.image.alt)}`)
      .replace(/(name="twitter:image:alt" content=")[^"]*/, `$1${esc(p.image.alt)}`)
  }
  if (p.jsonLd !== undefined) {
    const ld = p.jsonLd ? `<script type="application/ld+json">${JSON.stringify(p.jsonLd)}</script>` : ''
    out = out.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, ld)
  }
  return out
}

function write(path: string, doc: string) {
  mkdirSync(join(dist, path), { recursive: true })
  writeFileSync(join(dist, path, 'index.html'), doc)
}

const pages: Page[] = []

for (const event of events) {
  const eventUrl = `${site}/${event.slug}/`
  const nav = ['about', 'speakers', 'speak', 'agenda', 'venue', 'sponsors', 'faq'].map((id) => `<li><a href="${eventUrl}#${id}">${id}</a></li>`).join('')
  pages.push({
    path: `/${event.slug}/`,
    title: `${event.title} 2027 | Free Aspire conference, ${event.shortDate.replace(/ \d{4}$/, '')}`,
    description: `${event.title} is a free, one-day, in-person conference all about Aspire. ${event.dateLabel} at ${event.venue.name}, ${event.city}.`,
    body: `<h1>${esc(event.title)} 2027: the conference all about Aspire</h1><p>A free, one-day, in-person conference. ${esc(event.dateLabel)} at ${esc(event.venue.name)}, ${esc(event.venue.address.join(', '))}.</p><h2>Speakers</h2><ul>${event.speakers.map((s) => `<li><a href="${site}${speakerPath(event, s.id)}/">${esc(s.name)}</a>: ${esc(s.title)}</li>`).join('')}</ul><ul>${nav}<li><a href="${site}/code-of-conduct/">Code of conduct</a></li></ul>`,
  })
  for (const s of event.speakers) {
    const path = `${speakerPath(event, s.id)}/`
    const image = `og/${event.slug}/speakers/${s.id}.png`
    await png(speakerCard(event, s), image)
    const talks = event.talks.filter((t) => t.speakers.includes(s.id))
    pages.push({
      path,
      title: `${s.name} | ${event.title} 2027`,
      description: `${s.name}, ${s.title}. ${s.role} at ${event.title}, ${event.dateLabel}.`,
      image: { url: `${site}/${image}`, alt: `${s.name}, ${s.role} at ${event.title} 2027` },
      body: `<h1>${esc(s.name)}</h1><p>${esc(s.title)}</p>${s.about.map((a) => `<p>${esc(a)}</p>`).join('')}<ul>${talks.map((t) => `<li><a href="${site}${talkPath(event, t.id)}/">${esc(t.title)}</a> at ${t.time}</li>`).join('')}</ul><p><a href="${eventUrl}">${esc(event.title)} 2027</a></p>`,
      jsonLd: { '@context': 'https://schema.org', '@type': 'Person', name: s.name, jobTitle: s.title, description: s.bio, image: `${site}/${s.avatar}`, url: `${site}${path}`, sameAs: s.links.map((l) => l.url) },
    })
  }
  for (const t of event.talks) {
    const path = `${talkPath(event, t.id)}/`
    const image = `og/${event.slug}/talks/${t.id}.png`
    await png(talkCard(event, t), image)
    const people = t.speakers.map((id) => event.speakers.find((s) => s.id === id)!)
    const start = `${event.calendar.start.slice(0, 10)}T${t.time}:00+00:00`
    pages.push({
      path,
      title: `${t.title}: ${people.map((p) => p.name).join(' & ')} | ${event.title} 2027`,
      description: `${t.kind} at ${event.title}, ${event.dateLabel} at ${t.time}. ${t.abstract[0]}`,
      image: { url: `${site}/${image}`, alt: `${t.title} by ${people.map((p) => p.name).join(' and ')} at ${event.title} 2027` },
      body: `<h1>${esc(t.title)}</h1><p>${esc(t.kind)}, ${esc(event.dateLabel)} at ${t.time}</p>${t.abstract.map((a) => `<p>${esc(a)}</p>`).join('')}<ul>${people.map((p) => `<li><a href="${site}${speakerPath(event, p.id)}/">${esc(p.name)}</a></li>`).join('')}</ul><p><a href="${eventUrl}">${esc(event.title)} 2027</a></p>`,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'Event',
        name: `${t.title} at ${event.title} 2027`,
        description: t.abstract.join(' '),
        startDate: start,
        eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
        eventStatus: 'https://schema.org/EventScheduled',
        isAccessibleForFree: true,
        image: [`${site}/${image}`],
        url: `${site}${path}`,
        location: { '@type': 'Place', name: event.venue.name, address: { '@type': 'PostalAddress', streetAddress: event.venue.address[0], addressLocality: event.city, addressCountry: 'GB' } },
        performer: people.map((p) => ({ '@type': 'Person', name: p.name })),
        superEvent: { '@type': 'Event', name: `${event.title} 2027`, url: eventUrl },
      },
    })
  }
}

pages.push({
  path: '/code-of-conduct/',
  title: 'Code of conduct | Aspire Day',
  description: 'The Aspire Day code of conduct: how everyone at Aspire Day treats each other, and how to report a problem.',
  body: `<h1>Aspire Day code of conduct</h1><p>Adapted from the MAUI Day Code of Conduct and the Contributor Covenant 2.0.</p><p><a href="${site}/london/">Aspire Day London 2027</a></p>`,
  jsonLd: null,
})

for (const p of pages) write(p.path, render(p))

// The root and 404 serve the next event's page.
const home = render(pages[0])
writeFileSync(join(dist, 'index.html'), home)
writeFileSync(join(dist, '404.html'), home)
copyFileSync(join(dist, 'index.html'), join(dist, '404.html'))
writeFileSync(join(dist, '.nojekyll'), '')

const priority = (path: string) => (path.split('/').length > 3 ? '0.7' : path.includes('conduct') ? '0.3' : '1.0')
writeFileSync(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((p) => `  <url><loc>${site}${p.path}</loc><priority>${priority(p.path)}</priority></url>`).join('\n')}\n</urlset>\n`,
)

console.log(`Prerendered ${pages.length} pages`)
