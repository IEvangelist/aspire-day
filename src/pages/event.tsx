import {
  Analytics01Icon,
  BlueskyIcon,
  Building03Icon,
  Calendar03Icon,
  CalendarAdd01Icon,
  Car01Icon,
  CloudUploadIcon,
  Coffee01Icon,
  Copy01Icon,
  Door01Icon,
  HeartHandshakeIcon,
  Link01Icon,
  Linkedin01Icon,
  Location01Icon,
  Megaphone01Icon,
  Mic01Icon,
  Navigation03Icon,
  NewTwitterIcon,
  Plug01Icon,
  Presentation01Icon,
  Restaurant01Icon,
  Rocket01Icon,
  SourceCodeIcon,
  TestTube01Icon,
  Ticket01Icon,
  Train01Icon,
  UserGroupIcon,
  UserMultipleIcon,
} from '@hugeicons/core-free-icons'
import { HugeiconsIcon, type IconSvgElement } from '@hugeicons/react'
import { useEffect, useState, type ReactNode } from 'react'
import { Link, Navigate, useParams } from 'react-router'

import { GlassBadge, GlassButtonGroup, GlassButtonGroupItem, GlassCard, GlassTabs } from '@/components/liquid-glass'
import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion'
import { GlassCounter } from '@/components/liquid-glass/glass-counter'
import {
  GlassDialog,
  GlassDialogClose,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogFooter,
  GlassDialogTitle,
  GlassDialogTrigger,
} from '@/components/liquid-glass/glass-dialog'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuSeparator, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { toast } from '@/components/liquid-glass/glass-toast'
import { Cta } from '@/components/site/cta'
import { IconChip, type IconTone } from '@/components/site/icon-chip'
import { Reveal } from '@/components/site/reveal'
import { findEvent, nextEvent, type EventInfo, type Slot } from '@/data/events'

const base = import.meta.env.BASE_URL
const SITE = 'https://github.com/IEvangelist/aspire-day'

const soon = {
  tickets: { title: 'Tickets open soon', description: 'Free tickets will be announced here first.' },
  cfp: { title: 'Call for speakers opens soon', description: 'Check back shortly to submit your talk.' },
}

function Heading({ id, children, eyebrow, className = '' }: { id: string; children: ReactNode; eyebrow?: string; className?: string }) {
  return (
    <div className={className}>
      {eyebrow && <p className="text-sm font-semibold tracking-[0.2em] text-accent uppercase">{eyebrow}</p>}
      <h2 id={`${id}-title`} className="font-display mt-2 text-3xl leading-tight font-extrabold tracking-tight text-fg uppercase sm:text-5xl">
        {children}
      </h2>
    </div>
  )
}

/** Whole days until the event, counted on the client so the build date never freezes it. */
function useDaysToGo(date: string) {
  const [days, setDays] = useState<number | null>(null)
  useEffect(() => setDays(Math.max(0, Math.ceil((new Date(date).getTime() - Date.now()) / 86_400_000))), [date])
  return days
}

const pageUrl = () => window.location.href.split('#')[0]

async function copy(text: string, what: string) {
  try {
    await navigator.clipboard.writeText(text)
    toast.success(`${what} copied`)
  } catch {
    toast.error(`Couldn't copy the ${what.toLowerCase()}`)
  }
}

/** Links that add the event to the common calendar apps; Apple and others use the static .ics. */
function calendarLinks(event: EventInfo) {
  const compact = (iso: string) => iso.replace(/[-:]/g, '').replace(/\.\d{3}/, '')
  const title = encodeURIComponent(`${event.title} 2027`)
  const where = encodeURIComponent(`${event.venue.name}, ${event.venue.address.join(', ')}`)
  const details = encodeURIComponent(`A free, one-day conference all about Aspire. ${pageUrl()}`)
  const { start, end } = event.calendar
  const outlook = (host: string) =>
    `https://${host}/calendar/0/deeplink/compose?path=/calendar/action/compose&rru=addevent&subject=${title}&startdt=${start}&enddt=${end}&location=${where}&body=${details}`
  return {
    google: `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${compact(start)}/${compact(end)}&location=${where}&details=${details}`,
    outlook: outlook('outlook.live.com'),
    office: outlook('outlook.office.com'),
    ics: `${base}${event.calendar.ics}`,
  }
}

function AddToCalendar({ event }: { event: EventInfo }) {
  const links = calendarLinks(event)
  const open = (url: string) => window.open(url, '_blank', 'noopener,noreferrer')
  const download = () => {
    const a = Object.assign(document.createElement('a'), { href: links.ics, download: 'aspire-day-london-2027.ics' })
    a.click()
    toast.success('Calendar file downloaded', { description: 'Open it to add Aspire Day to your calendar.' })
  }
  return (
    <GlassMenu>
      <GlassButtonGroup aria-label="Add to calendar" size="md" className="bg-violet-600 text-white">
        <GlassMenuTrigger asChild>
          <GlassButtonGroupItem>
            <HugeiconsIcon icon={CalendarAdd01Icon} />
            Add to calendar
          </GlassButtonGroupItem>
        </GlassMenuTrigger>
      </GlassButtonGroup>
      <GlassMenuContent align="start">
        <GlassMenuItem onSelect={download}>Apple Calendar (.ics)</GlassMenuItem>
        <GlassMenuItem onSelect={() => open(links.google)}>Google Calendar</GlassMenuItem>
        <GlassMenuItem onSelect={() => open(links.outlook)}>Outlook.com</GlassMenuItem>
        <GlassMenuItem onSelect={() => open(links.office)}>Microsoft 365</GlassMenuItem>
        <GlassMenuSeparator />
        <GlassMenuItem onSelect={download}>Other (.ics file)</GlassMenuItem>
      </GlassMenuContent>
    </GlassMenu>
  )
}

function Hero({ event }: { event: EventInfo }) {
  return (
    <section className="dark relative isolate flex min-h-[100dvh] items-center overflow-hidden bg-[#0b0718] pt-20 pb-40 text-fg">
      <img src={`${base}${event.art.backdrop}`} alt="" className="absolute inset-0 -z-20 size-full object-cover object-bottom" fetchPriority="high" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-[#0b0718]/85 via-[#0b0718]/45 via-70% to-[#0b0718] [html:not(.dark)_&]:to-[#f5f3fb]" />
      <div className="mx-auto flex max-w-4xl flex-col items-center px-5 text-center">
        <Reveal>
          <img
            src={`${base}${event.art.badge}`}
            alt={`${event.title} 2027 badge`}
            width={240}
            height={240}
            className="mx-auto size-40 drop-shadow-[0_24px_60px_rgba(81,43,212,0.6)] sm:size-56"
          />
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-8 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-5 py-2 text-xs font-semibold tracking-[0.2em] text-violet-100 uppercase backdrop-blur sm:text-sm">
            {event.dateLabel}
            <span aria-hidden className="text-white/40">/</span>
            {event.city}
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <h1 className="font-display mt-6 text-4xl leading-[1.05] font-extrabold tracking-tight uppercase sm:text-6xl">The conference all about Aspire</h1>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mx-auto mt-6 max-w-xl text-lg text-white/85 sm:text-xl">A free, one-day conference. Real talks, real apps, and the people who build Aspire.</p>
        </Reveal>
        <Reveal delay={0.25}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Cta href={event.links.tickets} label="Get a ticket" primary soon={soon.tickets} />
            <Cta href={event.links.cfp} label="Submit a talk" soon={soon.cfp} />
          </div>
        </Reveal>
      </div>
    </section>
  )
}

const perks = [
  { word: 'Free', dot: '#22c55e' },
  { word: 'Demos', dot: '#2fc6d6' },
  { word: 'Panel', dot: '#e14fd8' },
  { word: 'Q&A', dot: '#ffb547' },
]

function Glance({ event }: { event: EventInfo }) {
  const days = useDaysToGo(event.date)
  const share = (to: 'x' | 'bluesky' | 'linkedin') => {
    const url = encodeURIComponent(pageUrl())
    const text = encodeURIComponent(`${event.title}: a free conference all about Aspire, ${event.shortDate}.`)
    const target = {
      x: `https://x.com/intent/post?text=${text}&url=${url}`,
      bluesky: `https://bsky.app/intent/compose?text=${text}%20${url}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
    }[to]
    window.open(target, '_blank', 'noopener,noreferrer')
  }
  return (
    <section aria-label="At a glance" className="relative z-10 mx-auto -mt-32 max-w-6xl px-5">
      <div className="grid gap-5 md:grid-cols-[1.4fr_1fr]">
        <Reveal>
          <GlassCard className="flex h-full flex-col justify-between gap-6 p-7">
            <div className="flex items-center gap-3 text-fg/75">
              <IconChip icon={Calendar03Icon} tone="violet" size="sm" />
              <span>{event.dateLabel}</span>
            </div>
            <p className="font-display text-6xl leading-none font-extrabold tabular-nums sm:text-7xl">
              {days === null ? '\u00a0' : <GlassCounter value={days} locales="en-GB" />}
              <span className="ml-3 align-middle text-xl font-bold tracking-tight text-fg/70 uppercase sm:text-2xl">days to go</span>
            </p>
          </GlassCard>
        </Reveal>
        <Reveal delay={0.1}>
          <GlassCard className="flex h-full flex-col justify-between gap-6 p-7">
            <div className="flex items-center gap-3 text-fg/75">
              <IconChip icon={Location01Icon} tone="magenta" size="sm" />
              <span>{event.city}</span>
            </div>
            <div>
              <p className="text-2xl font-semibold">{event.venue.name}</p>
              <p className="mt-1 text-fg/70">{event.venue.address.slice(0, 2).join(', ')}</p>
            </div>
            <ul aria-label="What to expect" className="flex flex-wrap gap-2">
              {perks.map((p) => (
                <li key={p.word}>
                  <GlassBadge dotColor={p.dot}>{p.word}</GlassBadge>
                </li>
              ))}
            </ul>
          </GlassCard>
        </Reveal>
      </div>
      <Reveal delay={0.15} className="mt-6 flex flex-wrap items-center justify-center gap-3 md:justify-start">
        <AddToCalendar event={event} />
        <GlassButtonGroup aria-label="Share" size="md">
          <GlassButtonGroupItem reveal="Copy link" onClick={() => copy(pageUrl(), 'Link')}>
            <HugeiconsIcon icon={Link01Icon} />
          </GlassButtonGroupItem>
          <GlassButtonGroupItem reveal="Share on X" onClick={() => share('x')}>
            <HugeiconsIcon icon={NewTwitterIcon} />
          </GlassButtonGroupItem>
          <GlassButtonGroupItem reveal="Share on Bluesky" onClick={() => share('bluesky')}>
            <HugeiconsIcon icon={BlueskyIcon} />
          </GlassButtonGroupItem>
          <GlassButtonGroupItem reveal="Share on LinkedIn" onClick={() => share('linkedin')}>
            <HugeiconsIcon icon={Linkedin01Icon} />
          </GlassButtonGroupItem>
        </GlassButtonGroup>
      </Reveal>
    </section>
  )
}

const highlights: { icon: IconSvgElement; tone: IconTone; title: string; text: string }[] = [
  { icon: Presentation01Icon, tone: 'violet', title: 'Practical sessions', text: 'Talks from people shipping Aspire every day.' },
  { icon: SourceCodeIcon, tone: 'teal', title: 'Live demos', text: 'Real code, real AppHosts, no slideware.' },
  { icon: UserGroupIcon, tone: 'magenta', title: 'The hallway track', text: 'Meet the team and the community.' },
  { icon: Ticket01Icon, tone: 'amber', title: 'Free to attend', text: 'Sponsors keep it free for everyone.' },
]

function About({ event }: { event: EventInfo }) {
  return (
    <section id="about" aria-labelledby="about-title" className="mx-auto grid max-w-6xl scroll-mt-24 items-center gap-12 px-5 py-28 lg:grid-cols-[1.1fr_1fr]">
      <Reveal>
        <img
          src={`${base}${event.art.community}`}
          alt="Illustration of a diverse audience, including wheelchair users, watching a talk at a community conference in London"
          width={1200}
          height={800}
          loading="lazy"
          className="aspect-[3/2] w-full rounded-3xl border border-fg/10 object-cover shadow-[0_30px_80px_-20px_rgba(81,43,212,0.45)]"
        />
      </Reveal>
      <Reveal delay={0.1}>
        <Heading id="about">A full day dedicated to Aspire</Heading>
        <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-fg/80">
          Whether you are wiring up your first AppHost or running Aspire in production, come for practical sessions, live demos and the hallway
          track with the people who build it.
        </p>
        {event.colocated && (
          <p className="mt-4 max-w-[60ch] text-lg leading-relaxed text-fg/80">
            Same building, same day:{' '}
            <a className="font-semibold text-accent underline decoration-accent/40 underline-offset-4 hover:text-fg" href={event.colocated.url}>
              {event.colocated.name}
            </a>{' '}
            runs its own full day of .NET MAUI next door.
          </p>
        )}
        <ul className="mt-10 grid gap-6 sm:grid-cols-2">
          {highlights.map((h) => (
            <li key={h.title} className="flex gap-4">
              <IconChip icon={h.icon} tone={h.tone} />
              <div>
                <p className="font-semibold text-fg">{h.title}</p>
                <p className="mt-1 text-sm text-fg/70">{h.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  )
}

const topics: { icon: IconSvgElement; tone: IconTone; label: string }[] = [
  { icon: Rocket01Icon, tone: 'violet', label: 'Getting started' },
  { icon: Plug01Icon, tone: 'teal', label: 'Integrations' },
  { icon: Analytics01Icon, tone: 'magenta', label: 'Observability' },
  { icon: TestTube01Icon, tone: 'amber', label: 'Testing' },
  { icon: CloudUploadIcon, tone: 'violet', label: 'Deployment' },
]

function Speak({ event }: { event: EventInfo }) {
  return (
    <section id="speak" aria-labelledby="speak-title" className="dark relative isolate scroll-mt-24 overflow-hidden bg-[#0b0718] py-28 text-fg">
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(50rem 30rem at 15% 30%, #3b1fa8 0%, transparent 65%), radial-gradient(40rem 28rem at 85% 70%, #8a1f9e 0%, transparent 65%), radial-gradient(30rem 20rem at 60% 10%, #0d5f78 0%, transparent 70%)',
        }}
      />
      <div aria-hidden className="grain absolute inset-0 -z-10 opacity-25" />
      <div className="mx-auto grid max-w-6xl gap-5 px-5 lg:grid-cols-[1.5fr_1fr]">
        <Reveal>
          <GlassCard material="tinted" className="flex h-full flex-col gap-6 bg-[#120a2c]/60 p-8 sm:p-10">
            <Heading id="speak" eyebrow="Call for speakers">
              Share what you built
            </Heading>
            <p className="max-w-[55ch] text-lg leading-relaxed text-fg/85">
              First-time speakers welcome. Tell us how you use Aspire, from your first AppHost to production.
            </p>
            <ul aria-label="Topics we would love to hear about" className="flex flex-wrap gap-2">
              {topics.map((t) => (
                <li key={t.label} className="flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.06] py-1.5 pr-4 pl-1.5 text-sm font-medium">
                  <IconChip icon={t.icon} tone={t.tone} size="sm" round />
                  {t.label}
                </li>
              ))}
            </ul>
            <div>
              <Cta href={event.links.cfp} label="Submit a talk" primary soon={soon.cfp} />
            </div>
          </GlassCard>
        </Reveal>
        <Reveal delay={0.1}>
          <GlassCard material="tinted" className="flex h-full flex-col justify-between gap-6 bg-[#120a2c]/60 p-8">
            <IconChip icon={Megaphone01Icon} tone="magenta" size="lg" />
            <div>
              <h3 className="font-display text-2xl font-extrabold uppercase">Speakers</h3>
              <p className="mt-3 text-fg/80">The lineup is announced once the call for speakers closes. Your name could be here.</p>
            </div>
          </GlassCard>
        </Reveal>
      </div>
    </section>
  )
}

function slotLook(s: Slot): { icon: IconSvgElement; tone: IconTone } {
  if (s.title.startsWith('Doors')) return { icon: Door01Icon, tone: 'teal' }
  if (s.title === 'Lunch') return { icon: Restaurant01Icon, tone: 'amber' }
  if (s.title.startsWith('Coffee')) return { icon: Coffee01Icon, tone: 'amber' }
  if (s.kind === 'panel') return { icon: UserGroupIcon, tone: 'magenta' }
  if (s.title.startsWith('Welcome')) return { icon: Presentation01Icon, tone: 'violet' }
  return { icon: Mic01Icon, tone: 'violet' }
}

function Agenda({ event }: { event: EventInfo }) {
  const [half, setHalf] = useState<'morning' | 'afternoon'>('morning')
  const slots = event.agenda.filter((s) => (half === 'morning' ? s.time < '12:30' : s.time >= '12:30'))
  return (
    <section id="agenda" aria-labelledby="agenda-title" className="mx-auto max-w-4xl scroll-mt-24 px-5 py-28">
      <Reveal className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <Heading id="agenda">The day</Heading>
          <p className="mt-4 text-fg/70">A draft running order. Sessions land as speakers are confirmed.</p>
        </div>
        <GlassTabs
          aria-label="Part of the day"
          size="lg"
          value={half}
          onValueChange={(v) => setHalf(v as typeof half)}
          options={[
            { value: 'morning', label: 'Morning' },
            { value: 'afternoon', label: 'Afternoon' },
          ]}
        />
      </Reveal>
      <ol className="mt-10 grid gap-3">
        {slots.map((s, i) => {
          const look = slotLook(s)
          return (
            <Reveal key={`${half}-${s.time}`} delay={i * 0.05}>
              <li
                className={`flex items-center gap-4 rounded-2xl px-4 py-4 sm:gap-6 sm:px-5 ${
                  s.kind === 'break' ? '' : s.kind === 'panel' ? 'border border-accent/30 bg-accent/10' : 'border border-fg/10 bg-fg/[0.03]'
                }`}
              >
                <span className="w-14 shrink-0 font-mono text-accent tabular-nums">{s.time}</span>
                <IconChip icon={look.icon} tone={look.tone} size="sm" />
                <div>
                  <p className={s.kind === 'break' ? 'text-fg/65' : 'text-lg font-semibold text-fg'}>{s.title}</p>
                  {s.speaker && <p className="text-sm text-accent">{s.speaker}</p>}
                  {s.note && s.kind !== 'break' && <p className="text-sm text-fg/60">{s.note}</p>}
                </div>
              </li>
            </Reveal>
          )
        })}
      </ol>
    </section>
  )
}

function Venue({ event }: { event: EventInfo }) {
  const { venue } = event
  const query = encodeURIComponent(`${venue.name}, ${venue.address.join(', ')}`)
  const facts: { icon: IconSvgElement; tone: IconTone; label: string; value: string }[] = [
    { icon: UserMultipleIcon, tone: 'violet', label: 'Capacity', value: venue.capacity },
    { icon: Train01Icon, tone: 'teal', label: 'Getting there', value: venue.transit },
    { icon: Car01Icon, tone: 'amber', label: 'Parking', value: venue.parking },
  ]
  return (
    <section id="venue" aria-labelledby="venue-title" className="mx-auto grid max-w-6xl scroll-mt-24 gap-10 px-5 py-28 lg:grid-cols-[2fr_3fr] lg:items-center">
      <Reveal>
        <Heading id="venue" eyebrow="Where we are">
          The venue
        </Heading>
        <div className="mt-8 flex items-start gap-4">
          <IconChip icon={Building03Icon} tone="magenta" />
          <div>
            <h3 className="text-2xl font-semibold text-fg">{venue.name}</h3>
            <address className="mt-1 text-lg text-fg/75 not-italic">
              {venue.address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
          </div>
        </div>
        <dl className="mt-8 grid gap-5">
          {facts.map((f) => (
            <div key={f.label} className="flex items-center gap-4">
              <IconChip icon={f.icon} tone={f.tone} size="sm" />
              <div>
                <dt className="text-sm text-fg/55">{f.label}</dt>
                <dd className="font-semibold text-fg">{f.value}</dd>
              </div>
            </div>
          ))}
        </dl>
        <div className="mt-8">
          <GlassButtonGroup aria-label="Venue" size="lg">
            <GlassButtonGroup>
              <GlassButtonGroupItem onClick={() => window.open(venue.directions, '_blank', 'noopener,noreferrer')}>
                <HugeiconsIcon icon={Navigation03Icon} />
                Get directions
              </GlassButtonGroupItem>
            </GlassButtonGroup>
            <GlassButtonGroup>
              <GlassButtonGroupItem reveal="Copy address" onClick={() => copy(`${venue.name}, ${venue.address.join(', ')}`, 'Address')}>
                <HugeiconsIcon icon={Copy01Icon} />
              </GlassButtonGroupItem>
            </GlassButtonGroup>
          </GlassButtonGroup>
        </div>
      </Reveal>
      <Reveal delay={0.1}>
        <div className="relative h-[420px] overflow-hidden rounded-3xl border border-fg/10 shadow-[0_30px_80px_-20px_rgba(81,43,212,0.45)] lg:h-[560px]">
          <iframe
            title={`Map of ${venue.name}`}
            src={`https://www.google.com/maps?q=${query}&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="size-full border-0 dark:[filter:invert(0.92)_hue-rotate(200deg)_saturate(0.8)_brightness(0.95)]"
          />
        </div>
      </Reveal>
    </section>
  )
}

function Sponsors() {
  return (
    <section id="sponsors" aria-labelledby="sponsors-title" className="relative isolate scroll-mt-24 overflow-hidden py-28">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(45rem_25rem_at_50%_100%,rgba(81,43,212,0.35),transparent_70%)]" />
      <Reveal className="mx-auto flex max-w-3xl flex-col items-center px-5 text-center">
        <div className="flex gap-3">
          <IconChip icon={Restaurant01Icon} tone="amber" size="lg" />
          <IconChip icon={HeartHandshakeIcon} tone="magenta" size="lg" />
        </div>
        <Heading id="sponsors" className="mt-8">
          Keep it free
        </Heading>
        <p className="mx-auto mt-6 max-w-[55ch] text-lg leading-relaxed text-fg/80">
          Aspire Day costs nothing to attend. Sponsors cover lunch and keep it that way. If your team builds on Aspire, we would love to have you.
        </p>
        <div className="mt-10">
          <GlassDialog>
            <GlassDialogTrigger size="lg" material="tinted" className="bg-violet-600 text-white" icon={<HugeiconsIcon icon={HeartHandshakeIcon} />} iconPosition="start">
              Become a sponsor
            </GlassDialogTrigger>
            <GlassDialogContent>
              <GlassDialogTitle>Sponsor Aspire Day</GlassDialogTitle>
              <GlassDialogDescription>
                Your support pays for lunch for everyone in the room, and your logo goes on this site and on the day. Open an issue and the organizers
                will get back to you.
              </GlassDialogDescription>
              <GlassDialogFooter>
                <GlassDialogClose>Cancel</GlassDialogClose>
                <GlassDialogClose variant="solid" onClick={() => window.open(`${SITE}/issues/new?title=Sponsoring%20Aspire%20Day`, '_blank', 'noopener,noreferrer')}>
                  Get in touch
                </GlassDialogClose>
              </GlassDialogFooter>
            </GlassDialogContent>
          </GlassDialog>
        </div>
      </Reveal>
    </section>
  )
}

const faqs = [
  { value: 'cost', q: 'How much does it cost?', a: 'Nothing. Aspire Day is free to attend, thanks to our sponsors.' },
  { value: 'who', q: 'Who is it for?', a: 'Anyone building with .NET and Aspire, from your first AppHost to running it in production.' },
  { value: 'maui', q: 'How does this relate to MAUI Day?', a: 'MAUI Day London runs at the same venue on the same day. They are separate events with separate tickets.' },
  { value: 'record', q: 'Will sessions be recorded?', a: 'Plans for recordings will be shared closer to the day. The closing panel is never recorded.' },
  { value: 'access', q: 'Is the venue accessible?', a: 'Accessibility details for the venue will be shared here. Let the organizers know what you need and we will help.' },
]

function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="relative isolate mx-auto grid max-w-6xl scroll-mt-24 gap-10 px-5 py-28 lg:grid-cols-[1fr_1.4fr]">
      <Reveal>
        <Heading id="faq">Questions</Heading>
        <p className="mt-4 max-w-[40ch] text-fg/70">
          Everyone at Aspire Day follows our{' '}
          <Link to="/code-of-conduct" className="font-semibold text-accent underline underline-offset-4 hover:text-fg">
            code of conduct
          </Link>
          .
        </p>
      </Reveal>
      <Reveal delay={0.1}>
        <GlassAccordion variant="tiles" defaultValue={['cost']} keepMounted>
          {faqs.map((f) => (
            <GlassAccordionItem key={f.value} value={f.value}>
              <GlassAccordionTrigger>{f.q}</GlassAccordionTrigger>
              <GlassAccordionContent>{f.a}</GlassAccordionContent>
            </GlassAccordionItem>
          ))}
        </GlassAccordion>
      </Reveal>
    </section>
  )
}

export function EventPage({ slug: fixedSlug }: { slug?: string }) {
  const params = useParams()
  const event = findEvent(fixedSlug ?? params.slug ?? nextEvent?.slug ?? '')
  if (!event) return <Navigate to="/" replace />
  return (
    <>
      <Hero event={event} />
      <Glance event={event} />
      <About event={event} />
      <Speak event={event} />
      <Agenda event={event} />
      <Venue event={event} />
      <Sponsors />
      <Faq />
    </>
  )
}





