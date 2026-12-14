import type { ReactNode } from 'react'
import { Navigate, useParams } from 'react-router'

import { GlassBadge, GlassButton, GlassCard } from '@/components/liquid-glass'
import { findEvent, nextEvent } from '@/data/events'

function Cta({ href, label, primary }: { href?: string; label: string; primary?: boolean }) {
  const style = primary ? { material: 'tinted' as const, className: 'bg-violet-600 text-white' } : {}
  if (!href) {
    return (
      <GlassButton size="lg" disabled {...style}>
        {label}
      </GlassButton>
    )
  }
  return (
    <GlassButton asChild size="lg" {...style}>
      <a href={href}>{label}</a>
    </GlassButton>
  )
}

function Section({ id, eyebrow, title, children }: { id: string; eyebrow: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-20 pb-20">
      <p className="text-sm font-medium tracking-widest text-violet-200 uppercase">{eyebrow}</p>
      <h2 id={`${id}-title`} className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
        {title}
      </h2>
      {children}
    </section>
  )
}

export function EventPage({ slug: fixedSlug }: { slug?: string }) {
  const params = useParams()
  const event = findEvent(fixedSlug ?? params.slug ?? '')
  if (!event) return <Navigate to="/" replace />

  const opensSoon = !event.links.tickets || !event.links.cfp
  const { venue } = event

  return (
    <div className="mx-auto max-w-6xl px-5">
      <section className="py-16 sm:py-24">
        <div className="flex flex-wrap items-center gap-3">
          <GlassBadge dotColor="#22c55e">Free</GlassBadge>
          {event === nextEvent && (
            <p className="text-sm text-white/80">
              Next event: {event.shortDate} in {event.city}
            </p>
          )}
        </div>
        <h1 className="mt-6 max-w-4xl text-5xl font-semibold tracking-tight sm:text-7xl">{event.title}</h1>
        <p className="mt-4 text-xl text-white/85">{event.dateLabel}</p>
        <p className="mt-6 max-w-2xl text-lg text-white/80">
          A free, one-day, in-person conference all about Aspire. Speakers from around the world, a full day of sessions on building,
          running and shipping distributed apps, and a closing panel that never gets recorded.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <Cta href={event.links.tickets} label="Get a ticket" primary />
          <Cta href={event.links.cfp} label="Submit a talk" />
        </div>
        {opensSoon && <p className="mt-4 text-sm text-white/60">Tickets and the call for speakers open soon.</p>}
      </section>

      <section aria-label="Event details" className="grid gap-5 pb-20 sm:grid-cols-3">
        {[
          { label: 'When', value: event.dateLabel },
          { label: 'Where', value: `${venue.name}, ${event.city}` },
          { label: 'Cost', value: 'Free' },
        ].map((d) => (
          <GlassCard key={d.label} className="p-6">
            <p className="text-sm text-white/70">{d.label}</p>
            <p className="mt-1 text-lg font-semibold">{d.value}</p>
          </GlassCard>
        ))}
      </section>

      <Section id="about" eyebrow="About the event" title="A full day dedicated to Aspire">
        <div className="mt-4 grid gap-6 text-lg text-white/80 lg:grid-cols-2">
          <p>
            Aspire Day is a community-run day for developers who build distributed apps with Aspire. Whether you are wiring up your
            first AppHost or running Aspire in production, come for practical sessions, live demos and the hallway track with the
            people who build it.
          </p>
          {event.colocated && (
            <p>
              We share the venue with{' '}
              <a className="text-violet-200 underline hover:text-white" href={event.colocated.url}>
                {event.colocated.name}
              </a>
              , which runs its own full day of .NET MAUI content next door. Same building, same day, two separate events.
            </p>
          )}
        </div>
      </Section>

      <Section id="call-for-speakers" eyebrow="Have you considered speaking?" title="Call for speakers">
        <p className="mt-4 max-w-2xl text-lg text-white/80">
          We are looking for speakers who use Aspire in the real world. First-time speakers are welcome. Talks can range from getting
          started to deep dives on integrations, observability and deployment.
        </p>
        <div className="mt-6">
          <Cta href={event.links.cfp} label="Submit a talk" primary />
        </div>
      </Section>

      <Section id="speakers" eyebrow="Meet the experts" title="Speakers">
        <p className="mt-4 max-w-2xl text-lg text-white/80">Speakers will be announced once the call for speakers closes.</p>
      </Section>

      <Section id="agenda" eyebrow="The day" title="Agenda">
        <p className="mt-2 text-white/70">Draft. Times and sessions will change as speakers are confirmed.</p>
        <ol className="mt-6 divide-y divide-white/10 rounded-2xl border border-white/10 bg-black/20">
          {event.agenda.map((s) => (
            <li key={s.time} className="grid grid-cols-[4.5rem_1fr] gap-4 p-4 sm:grid-cols-[6rem_1fr]">
              <span className="font-mono text-white/70 tabular-nums">{s.time}</span>
              <div>
                <p className={s.kind === 'break' ? 'text-white/70' : 'font-semibold'}>{s.title}</p>
                {s.speaker && <p className="text-sm text-violet-200">{s.speaker}</p>}
                {s.note && <p className="text-sm text-white/60">{s.note}</p>}
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="venue" eyebrow="Where we are" title="The venue">
        <div className="mt-6 grid gap-5 lg:grid-cols-[1.2fr_1fr]">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="text-xl font-semibold">{venue.name}</h3>
            <address className="mt-2 text-white/80 not-italic">
              {venue.address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <div className="mt-6">
              <GlassButton asChild size="md">
                <a href={venue.directions}>Get directions</a>
              </GlassButton>
            </div>
          </div>
          <dl className="grid gap-3 rounded-2xl border border-white/10 bg-white/5 p-6">
            {[
              { label: 'Capacity', value: venue.capacity },
              { label: 'Transit', value: venue.transit },
              { label: 'Parking', value: venue.parking },
            ].map((d) => (
              <div key={d.label} className="flex items-baseline justify-between gap-4">
                <dt className="text-white/70">{d.label}</dt>
                <dd className="text-right font-semibold">{d.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section id="sponsors" eyebrow="We couldn't do it without you" title="Sponsors">
        <p className="mt-4 max-w-2xl text-lg text-white/80">
          Aspire Day is free for everyone. Sponsors cover lunch and keep it that way. If your team builds on Aspire, we would love to
          have you.
        </p>
        <div className="mt-6">
          <Cta href={event.links.sponsor} label="Interested in sponsoring?" primary />
        </div>
      </Section>
    </div>
  )
}

