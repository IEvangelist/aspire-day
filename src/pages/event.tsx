import {
  AiBrain01Icon,
  ArrowRight02Icon,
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
  Message01Icon,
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
import { motion, useReducedMotion } from 'motion/react'
import { Link, Navigate, useParams } from 'react-router'

import { GlassButtonGroup, GlassButtonGroupItem, GlassCard, GlassTabs } from '@/components/liquid-glass'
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
import { Backdrop } from '@/components/site/backdrop'
import { Cta } from '@/components/site/cta'
import { IconChip, type IconTone } from '@/components/site/icon-chip'
import { Reveal } from '@/components/site/reveal'
import { findEvent, nextEvent, speakerPath, talkPath, type EventInfo, type Slot } from '@/data/events'

const base = import.meta.env.BASE_URL
const SITE = 'https://github.com/IEvangelist/aspire-day'

const soon = {
  tickets: { title: 'Tickets open soon', description: 'Free tickets will be announced here first.' },
  cfp: { title: 'Call for speakers opens 18 December', description: 'Submissions close 16 January.' },
}

function Heading({ id, children, className = '' }: { id: string; children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <h2 id={`${id}-title`} className="font-display text-3xl leading-[1.04] font-bold tracking-tight text-fg uppercase sm:text-5xl">
        {children}
      </h2>
    </div>
  )
}

/** Time left until doors open, ticking each second; null until mounted so a prerendered page never freezes it. */
function useCountdown(start: string) {
  const [left, setLeft] = useState<number | null>(null)
  useEffect(() => {
    // Dev only: ?countdown=5 counts down from 5 seconds to preview the end state.
    const fake = import.meta.env.DEV ? Number(new URLSearchParams(location.search).get('countdown')) : NaN
    const target = fake > 0 ? Date.now() + fake * 1000 : new Date(start).getTime()
    const tick = () => setLeft(Math.max(0, target - Date.now()))
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [start])
  if (left === null) return null
  const s = Math.floor(left / 1000)
  return { total: left, days: Math.floor(s / 86_400), hours: Math.floor((s % 86_400) / 3_600), minutes: Math.floor((s % 3_600) / 60), seconds: s % 60 }
}

function Countdown({ start, venue }: { start: string; venue: string }) {
  const t = useCountdown(start)
  const reduce = useReducedMotion()
  if (t && t.total === 0) {
    return (
      <motion.div initial={reduce ? false : { opacity: 0, y: 12, filter: 'blur(6px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}>
        <p className="flex items-center gap-3 font-display text-4xl font-bold tracking-tight uppercase sm:text-5xl">
          <span className="relative flex size-3">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand-emerald opacity-75 motion-reduce:animate-none" />
            <span className="relative inline-flex size-3 rounded-full bg-brand-emerald" />
          </span>
          Doors are open
        </p>
        <p className="mt-3 text-fg/70">Come find us at {venue}.</p>
      </motion.div>
    )
  }
  const units = [
    { label: 'Days', value: t?.days, pad: 2 },
    { label: 'Hours', value: t?.hours, pad: 2 },
    { label: 'Mins', value: t?.minutes, pad: 2 },
    { label: 'Secs', value: t?.seconds, pad: 2 },
  ]
  return (
    <div>
      <p className="sr-only">{t ? `${t.days} days to go` : 'Counting down to the day'}</p>
      <div aria-hidden className="flex items-start">
        {units.map((u, i) => (
          <div key={u.label} className="flex items-start">
            {i > 0 && <span className="font-display px-1.5 text-3xl leading-none font-bold text-accent/50 sm:px-3 sm:text-5xl">:</span>}
            <div className="flex flex-col items-center">
              <span className="font-display text-4xl leading-none font-bold tabular-nums sm:text-6xl">
                {u.value === undefined ? '00' : <GlassCounter value={u.value} follow locales="en-GB" format={{ minimumIntegerDigits: u.pad }} />}
              </span>
              <span className="mt-2.5 text-[11px] font-semibold tracking-[0.14em] text-fg/55 uppercase sm:text-xs">{u.label}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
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
      <GlassButtonGroup aria-label="Add to calendar" size="md" className="bg-brand-purple text-white">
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
    <section className="dark relative isolate flex min-h-[100dvh] items-center overflow-hidden bg-[#0f0d1d] pt-20 pb-64 md:pb-[28rem] text-fg">
      <img src={`${base}${event.art.backdrop}`} alt="" className="absolute inset-0 -z-20 size-full object-cover object-bottom" fetchPriority="high" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-[#0f0d1d]/85 via-[#0f0d1d]/35 via-75% to-[#0f0d1d]/60" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-24 bg-gradient-to-b from-transparent to-[#0f0d1d] [html:not(.dark)_&]:to-[#f6f4fb]" />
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
          <p className="mt-8 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-5 py-2 text-xs font-semibold tracking-[0.2em] text-brand-muted uppercase backdrop-blur sm:text-sm">
            {event.dateLabel}
            <span aria-hidden className="text-white/40">/</span>
            {event.city}
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <h1 className="font-display mt-6 text-4xl leading-[1.05] font-bold tracking-tight uppercase sm:text-6xl">The conference all about Aspire</h1>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-white/85 sm:text-xl sm:leading-relaxed">A free, one-day conference. Real talks, real apps, and the people who build Aspire.</p>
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

const perks: { icon: IconSvgElement; tone: IconTone; label: string }[] = [
  { icon: Ticket01Icon, tone: 'flamingo', label: 'Free' },
  { icon: SourceCodeIcon, tone: 'mint', label: 'Demos' },
  { icon: UserGroupIcon, tone: 'magenta', label: 'Panel' },
  { icon: Message01Icon, tone: 'purple', label: 'Q&A' },
]

function Glance({ event }: { event: EventInfo }) {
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
    <section aria-label="At a glance" className="relative z-10 mx-auto -mt-56 max-w-6xl px-5 md:-mt-[24rem]">
      <div className="grid gap-5 md:grid-cols-[1.4fr_1fr]">
        <Reveal>
          <GlassCard className="flex h-full flex-col justify-between gap-6 p-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3 text-fg/75">
                <IconChip icon={Calendar03Icon} tone="purple" size="sm" />
                <span>{event.dateLabel}</span>
              </div>
              <span className="text-sm text-fg/60">Doors open 08:30</span>
            </div>
            <Countdown start={event.calendar.start} venue={event.venue.name} />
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
            <ul aria-label="What to expect" className="flex flex-wrap gap-1.5">
              {perks.map((p) => (
                <li key={p.label} className="flex items-center gap-1.5 rounded-full border border-fg/12 bg-fg/[0.06] py-1 pr-3 pl-1 text-[13px] font-medium">
                  <IconChip icon={p.icon} tone={p.tone} size="sm" round />
                  {p.label}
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
  { icon: Presentation01Icon, tone: 'purple', title: 'Practical sessions', text: 'Talks from people shipping Aspire every day.' },
  { icon: SourceCodeIcon, tone: 'sky', title: 'Live demos', text: 'Real code, real AppHosts, no slideware.' },
  { icon: UserGroupIcon, tone: 'magenta', title: 'The hallway track', text: 'Meet the team and the community.' },
  { icon: Ticket01Icon, tone: 'flamingo', title: 'Free to attend', text: 'Sponsors keep it free for everyone.' },
]

function About({ event }: { event: EventInfo }) {
  return (
    <section id="about" aria-labelledby="about-title" className="relative isolate mx-auto grid max-w-6xl scroll-mt-24 items-center gap-12 px-5 py-28 lg:grid-cols-[1.1fr_1fr]">
      <Backdrop kind="brand" />
      <Reveal>
        <img
          src={`${base}${event.art.community}`}
          alt="Illustration of a speaker presenting Aspire AppHost code and the Aspire dashboard resource graph to a diverse audience in London"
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
  { icon: Rocket01Icon, tone: 'purple', label: 'Getting started' },
  { icon: Plug01Icon, tone: 'sky', label: 'Integrations' },
  { icon: Analytics01Icon, tone: 'magenta', label: 'Observability' },
  { icon: TestTube01Icon, tone: 'flamingo', label: 'Testing' },
  { icon: CloudUploadIcon, tone: 'purple', label: 'Deployment' },
  { icon: AiBrain01Icon, tone: 'mint', label: 'Agentic' },
]

function Speak({ event }: { event: EventInfo }) {
  const open = event.agenda.filter((s) => s.title === 'Session slot open')
  const lineup = event.agenda.filter((s) => s.speakers?.length || s.title === 'Session slot open')
  const byId = (id: string) => event.speakers.find((p) => p.id === id)
  return (
    <section id="speak" aria-labelledby="speak-title" className="dark relative isolate scroll-mt-24 overflow-hidden bg-[#0f0d1d] py-28 text-fg">
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(40rem 26rem at 12% 22%, rgba(31,143,255,0.22), transparent 65%), radial-gradient(44rem 30rem at 88% 20%, rgba(116,85,221,0.32), transparent 65%), radial-gradient(40rem 26rem at 55% 105%, rgba(30,169,140,0.2), transparent 70%), linear-gradient(160deg, #171b31 0%, #1d2645 56%, #213051 100%)',
        }}
      />
      <div aria-hidden className="grain absolute inset-0 -z-10 opacity-20" />
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
        <Reveal>
          <Heading id="speak">Share what you built</Heading>
          <p className="mt-6 max-w-[48ch] text-lg leading-relaxed text-fg/85">
            First-time speakers welcome. Tell us how you use Aspire, from your first AppHost to production.
          </p>
          <ul aria-label="Topics we would love to hear about" className="mt-8 grid max-w-md gap-3 sm:grid-cols-2">
            {topics.map((t) => (
              <li key={t.label} className="flex items-center gap-3 text-fg/90">
                <IconChip icon={t.icon} tone={t.tone} size="sm" />
                <span className="font-medium">{t.label}</span>
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <Cta href={event.links.cfp} label="Submit a talk" primary soon={soon.cfp} />
          </div>
          {event.cfpWindow && <p className="mt-4 text-sm text-fg/65">{event.cfpWindow}</p>}
        </Reveal>
        <Reveal delay={0.1}>
          <GlassCard material="tinted" className="bg-[#1f1e33]/60 p-6 sm:p-8">
            <div className="flex items-center justify-between gap-4">
              <h3 className="font-display text-xl font-bold tracking-tight uppercase">The lineup</h3>
              <span className="rounded-full bg-brand-primary/25 px-3 py-1 text-sm font-semibold text-brand-secondary">{event.speakers.length} confirmed, {open.length} open</span>
            </div>
            <ol className="mt-6 grid gap-2.5">
              {lineup.map((s, i) => {
                const people = (s.speakers ?? []).map(byId).filter((p) => p !== undefined)
                if (people.length) {
                  return (
                    <li key={s.time} className="relative flex items-center gap-4 rounded-2xl border border-white/12 bg-white/[0.06] px-4 py-3 transition-colors hover:border-white/30 hover:bg-white/[0.1]">
                      <span className="w-12 shrink-0 text-sm font-semibold text-brand-secondary tabular-nums">{s.time}</span>
                      <span className="flex shrink-0 -space-x-3">
                        {people.map((p) => (
                          <img key={p.id} src={`${base}${p.avatar}`} alt="" width={40} height={40} className="size-10 rounded-full border-2 border-[#1f1e33] object-cover" />
                        ))}
                      </span>
                      <div className="min-w-0">
                        <Link to={s.talk ? talkPath(event, s.talk) : '#'} className="font-semibold after:absolute after:inset-0 after:content-['']">{s.title}</Link>
                        <p className="truncate text-sm text-fg/70">{people.map((p) => p.name).join(' & ')}</p>
                      </div>
                    </li>
                  )
                }
                return (
                  <li key={s.time} className="flex items-center gap-4 rounded-2xl border border-dashed border-white/15 bg-white/[0.03] px-4 py-3">
                    <span className="w-12 shrink-0 text-sm font-semibold text-brand-secondary tabular-nums">{s.time}</span>
                    <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-full border border-dashed border-white/25 text-white/50">
                      <HugeiconsIcon icon={Mic01Icon} className="size-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-semibold">Your talk here</p>
                      <p className="truncate text-sm text-fg/60">Suggested: {topics[i % topics.length].label}</p>
                    </div>
                  </li>
                )
              })}
            </ol>
            <p className="mt-5 text-sm text-fg/60">More speakers are announced once the call for speakers closes.</p>
          </GlassCard>
        </Reveal>
      </div>
    </section>
  )
}

function Speakers({ event }: { event: EventInfo }) {
  return (
    <section id="speakers" aria-labelledby="speakers-title" className="relative isolate mx-auto max-w-6xl scroll-mt-24 px-5 py-28">
      <Backdrop kind="calm" />
      <Reveal>
        <Heading id="speakers">Confirmed speakers</Heading>
        <p className="mt-4 max-w-[55ch] text-fg/70">More names land once the call for speakers closes on 16 January.</p>
      </Reveal>
      <ul className="mt-10 grid gap-5 md:grid-cols-3">
        {event.speakers.map((p, i) => (
          <Reveal key={p.id} delay={i * 0.08} className="h-full">
            <li className="relative flex h-full flex-col rounded-3xl border border-fg/10 bg-fg/[0.03] p-6 transition-colors hover:border-accent/40 hover:bg-fg/[0.06]">
              <div className="flex items-center gap-4">
                <img src={`${base}${p.avatar}`} alt={p.name} width={80} height={80} loading="lazy" className="size-20 rounded-2xl object-cover shadow-[0_12px_30px_-12px_rgba(81,43,212,0.6)]" />
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${p.role === 'Keynote' ? 'bg-brand-purple text-white' : 'bg-brand-primary/15 text-accent'}`}>{p.role}</span>
              </div>
              <h3 className="mt-5 text-xl font-semibold text-fg">{p.name}</h3>
              <p className="text-sm text-accent">{p.title}</p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-fg/75">{p.bio}</p>
              <Link to={speakerPath(event, p.id)} className="mt-5 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-accent underline-offset-4 hover:underline after:absolute after:inset-0 after:content-['']">
                About {p.name.split(' ')[0]}
                <HugeiconsIcon icon={ArrowRight02Icon} className="size-4" />
              </Link>
            </li>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}
function slotLook(s: Slot): { icon: IconSvgElement; tone: IconTone } {
  if (s.title.startsWith('Doors')) return { icon: Door01Icon, tone: 'mint' }
  if (s.title === 'Lunch') return { icon: Restaurant01Icon, tone: 'flamingo' }
  if (s.title.startsWith('Coffee')) return { icon: Coffee01Icon, tone: 'flamingo' }
  if (s.kind === 'panel') return { icon: UserGroupIcon, tone: 'magenta' }
  if (s.title === 'Keynote') return { icon: Presentation01Icon, tone: 'purple' }
  return { icon: Mic01Icon, tone: 'purple' }
}

function Agenda({ event }: { event: EventInfo }) {
  const [half, setHalf] = useState<'morning' | 'afternoon'>('morning')
  const slots = event.agenda.filter((s) => (half === 'morning' ? s.time < '12:30' : s.time >= '12:30'))
  return (
    <section id="agenda" aria-labelledby="agenda-title" className="relative isolate mx-auto max-w-4xl scroll-mt-24 px-5 py-28">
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
      <ol className="relative mt-10 grid gap-3">
        <span aria-hidden className="absolute top-8 bottom-8 left-[103px] w-0.5 rounded-full bg-gradient-to-b from-brand-primary/80 via-brand-sky/60 to-brand-flamingo/70 sm:left-[115px]" />
        {slots.map((s, i) => {
          const look = slotLook(s)
          return (
            <Reveal key={`${half}-${s.time}`} delay={i * 0.05}>
              <li
                className={`flex items-center gap-4 rounded-2xl px-4 py-4 sm:gap-6 sm:px-5 ${
                  s.kind === 'break' ? '' : s.kind === 'panel' ? 'border border-accent/30 bg-accent/10' : 'border border-fg/10 bg-fg/[0.03]'
                }`}
              >
                <span className="w-14 shrink-0 font-semibold text-accent tabular-nums">{s.time}</span>
                <IconChip icon={look.icon} tone={look.tone} size="sm" />
                <div>
                  {s.talk ? (
                  <Link to={talkPath(event, s.talk)} className="text-lg font-semibold text-fg underline-offset-4 hover:text-accent hover:underline">{s.title}</Link>
                ) : (
                  <p className={s.kind === 'break' ? 'text-fg/65' : 'text-lg font-semibold text-fg'}>{s.title}</p>
                )}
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
    { icon: UserMultipleIcon, tone: 'purple', label: 'Capacity', value: venue.capacity },
    { icon: Train01Icon, tone: 'mint', label: 'Getting there', value: venue.transit },
    { icon: Car01Icon, tone: 'flamingo', label: 'Parking', value: venue.parking },
  ]
  return (
    <section id="venue" aria-labelledby="venue-title" className="relative isolate mx-auto grid max-w-6xl scroll-mt-24 gap-10 px-5 py-28 lg:grid-cols-[2fr_3fr] lg:items-center">
      <Backdrop kind="london" />
      <Reveal>
        <Heading id="venue">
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
      <Backdrop kind="warm" />
      <Reveal className="mx-auto flex max-w-3xl flex-col items-center px-5 text-center">
        <div className="flex gap-3">
          <IconChip icon={Restaurant01Icon} tone="flamingo" size="lg" />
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
            <GlassDialogTrigger size="lg" material="tinted" className="bg-brand-purple text-white" icon={<HugeiconsIcon icon={HeartHandshakeIcon} />} iconPosition="start">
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
        <ul aria-label="Sponsor spots" className="mt-14 grid w-full max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4">
          {['Lunch', 'Coffee', 'Swag', 'Community'].map((spot) => (
            <li key={spot} className="flex h-20 flex-col items-center justify-center rounded-2xl border border-dashed border-fg/20 bg-fg/[0.03] text-sm">
              <span className="font-semibold text-fg/75">Your logo</span>
              <span className="text-xs text-fg/50">{spot} sponsor</span>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  )
}

const faqs = [
  { value: 'cost', q: 'How much does it cost?', a: 'Nothing. Aspire Day is free to attend, thanks to our sponsors.' },
  { value: 'who', q: 'Who is it for?', a: "Anyone building distributed apps. Aspire's code-first AppHost, in C# or TypeScript, models and runs your services in Python, JavaScript, Go, Java, .NET and containers, then observes and deploys them. Bring your stack." },
  { value: 'maui', q: 'How does this relate to MAUI Day?', a: 'MAUI Day London runs at the same venue on the same day. They are separate events with separate tickets.' },
  { value: 'record', q: 'Will sessions be recorded?', a: 'No. Talks are not recorded, so the day is about being in the room together.' },
  { value: 'access', q: 'Is the venue accessible?', a: 'Accessibility details for the venue will be shared here. Let the organizers know what you need and we will help.' },
]

function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="relative isolate mx-auto grid max-w-6xl scroll-mt-24 gap-10 px-5 py-28 lg:grid-cols-[1fr_1.4fr]">
      <Backdrop kind="calm" />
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
      <Speakers event={event} />
      <Agenda event={event} />
      <Venue event={event} />
      <Sponsors />
      <Faq />
    </>
  )
}

























