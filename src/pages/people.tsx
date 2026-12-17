import { ArrowLeft02Icon, ArrowRight02Icon, Calendar03Icon, Location01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { Link, Navigate, useParams } from 'react-router'

import { GlassButton } from '@/components/liquid-glass'
import { Backdrop } from '@/components/site/backdrop'
import { usePageMeta } from '@/components/site/page-meta'
import { Reveal } from '@/components/site/reveal'
import { findEvent, speakerPath, talkPath, type EventInfo } from '@/data/events'

const base = import.meta.env.BASE_URL

function BackLink({ event, hash }: { event: EventInfo; hash: string }) {
  return (
    <Link to={{ pathname: `/${event.slug}`, hash }} className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-fg">
      <HugeiconsIcon icon={ArrowLeft02Icon} className="size-4" />
      {event.title}
    </Link>
  )
}

function EventFacts({ event, time }: { event: EventInfo; time?: string }) {
  return (
    <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-fg/70">
      <li className="flex items-center gap-2">
        <HugeiconsIcon icon={Calendar03Icon} className="size-4 text-accent" />
        {event.dateLabel}
        {time && `, ${time}`}
      </li>
      <li className="flex items-center gap-2">
        <HugeiconsIcon icon={Location01Icon} className="size-4 text-accent" />
        {event.venue.name}, {event.city}
      </li>
    </ul>
  )
}

export function SpeakerPage() {
  const { slug = '', speakerId = '' } = useParams()
  const event = findEvent(slug)
  const speaker = event?.speakers.find((s) => s.id === speakerId)
  usePageMeta(speaker ? `${speaker.name} | ${event!.title} 2027` : 'Aspire Day', speaker?.bio)
  if (!event || !speaker) return <Navigate to="/" replace />
  const talks = event.talks.filter((t) => t.speakers.includes(speaker.id))
  return (
    <article className="relative isolate mx-auto max-w-5xl px-5 pt-32 pb-12">
      <Backdrop kind="brand" />
      <BackLink event={event} hash="speakers" />
      <Reveal className="mt-10 grid gap-10 md:grid-cols-[18rem_1fr] md:items-start">
        <img
          src={`${base}${speaker.avatar}`}
          alt={speaker.name}
          width={288}
          height={288}
          className="aspect-square w-48 rounded-3xl object-cover shadow-[0_30px_80px_-24px_rgba(81,43,212,0.65)] md:w-full"
        />
        <div>
          <span className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${speaker.role === 'Keynote' ? 'bg-brand-purple text-white' : 'bg-brand-primary/15 text-accent'}`}>
            {speaker.role}
          </span>
          <h1 className="font-display mt-4 text-4xl leading-[1.04] font-bold tracking-tight uppercase sm:text-6xl">{speaker.name}</h1>
          <p className="mt-3 text-lg text-accent">{speaker.title}</p>
          <div className="mt-6 grid max-w-[62ch] gap-4 text-lg leading-relaxed text-fg/80">
            {speaker.about.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>
          <ul aria-label={`${speaker.name} elsewhere`} className="mt-8 flex flex-wrap gap-2">
            {speaker.links.map((l) => (
              <li key={l.url}>
                <GlassButton asChild size="md">
                  <a href={l.url} target="_blank" rel="noopener noreferrer">
                    {l.label}
                  </a>
                </GlassButton>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
      {talks.length > 0 && (
        <Reveal className="mt-16">
          <h2 className="font-display text-2xl font-bold tracking-tight uppercase">At {event.title}</h2>
          <ul className="mt-5 grid gap-3">
            {talks.map((t) => (
              <li key={t.id}>
                <Link
                  to={talkPath(event, t.id)}
                  className="group flex items-center gap-5 rounded-2xl border border-fg/10 bg-fg/[0.03] px-5 py-4 transition-colors hover:border-accent/40 hover:bg-fg/[0.06]"
                >
                  <span className="w-14 shrink-0 font-semibold text-accent tabular-nums">{t.time}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-lg font-semibold">{t.title}</span>
                    <span className="block text-sm text-fg/60">{t.kind}</span>
                  </span>
                  <HugeiconsIcon icon={ArrowRight02Icon} className="size-5 text-fg/50 transition-transform group-hover:translate-x-1 group-hover:text-accent" />
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      )}
    </article>
  )
}

export function TalkPage() {
  const { slug = '', talkId = '' } = useParams()
  const event = findEvent(slug)
  const talk = event?.talks.find((t) => t.id === talkId)
  usePageMeta(talk ? `${talk.title} | ${event!.title} 2027` : 'Aspire Day', talk?.abstract[0])
  if (!event || !talk) return <Navigate to="/" replace />
  const people = talk.speakers.map((id) => event.speakers.find((s) => s.id === id)).filter((s) => s !== undefined)
  return (
    <article className="relative isolate mx-auto max-w-4xl px-5 pt-32 pb-12">
      <Backdrop kind="brand" />
      <BackLink event={event} hash="agenda" />
      <Reveal className="mt-10">
        <span className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${talk.kind === 'Keynote' ? 'bg-brand-purple text-white' : 'bg-brand-primary/15 text-accent'}`}>
          {talk.kind}
        </span>
        <h1 className="font-display mt-4 text-4xl leading-[1.04] font-bold tracking-tight uppercase sm:text-6xl">{talk.title}</h1>
        <EventFacts event={event} time={talk.time} />
        <div className="mt-8 grid max-w-[62ch] gap-4 text-lg leading-relaxed text-fg/80">
          {talk.abstract.map((para) => (
            <p key={para}>{para}</p>
          ))}
        </div>
      </Reveal>
      <Reveal className="mt-14">
        <h2 className="font-display text-2xl font-bold tracking-tight uppercase">{people.length > 1 ? 'Speakers' : 'Speaker'}</h2>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2">
          {people.map((p) => (
            <li key={p.id}>
              <Link
                to={speakerPath(event, p.id)}
                className="group flex items-center gap-4 rounded-2xl border border-fg/10 bg-fg/[0.03] p-4 transition-colors hover:border-accent/40 hover:bg-fg/[0.06]"
              >
                <img src={`${base}${p.avatar}`} alt="" width={64} height={64} className="size-16 rounded-2xl object-cover" />
                <span className="min-w-0 flex-1">
                  <span className="block text-lg font-semibold">{p.name}</span>
                  <span className="block truncate text-sm text-accent">{p.title}</span>
                </span>
                <HugeiconsIcon icon={ArrowRight02Icon} className="size-5 text-fg/50 transition-transform group-hover:translate-x-1 group-hover:text-accent" />
              </Link>
            </li>
          ))}
        </ul>
      </Reveal>
    </article>
  )
}
