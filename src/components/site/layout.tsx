import type { ReactNode } from 'react'
import { Link } from 'react-router'

import { GlassButton } from '@/components/liquid-glass'
import { nextEvent } from '@/data/events'

const backdrop = [
  'radial-gradient(40rem 28rem at 12% 8%, #7c3aed 0%, transparent 70%)',
  'radial-gradient(36rem 30rem at 92% 18%, #2563eb 0%, transparent 70%)',
  'radial-gradient(40rem 32rem at 70% 85%, #db2777 0%, transparent 70%)',
  'radial-gradient(30rem 24rem at 8% 80%, #0891b2 0%, transparent 70%)',
  'linear-gradient(180deg, #0b0718 0%, #120a2a 100%)',
].join(', ')

const sections = [
  { id: 'about', label: 'About' },
  { id: 'speakers', label: 'Speakers' },
  { id: 'agenda', label: 'Agenda' },
  { id: 'venue', label: 'Venue' },
  { id: 'sponsors', label: 'Sponsors' },
]

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-dvh text-white" style={{ background: backdrop, backgroundAttachment: 'fixed' }}>
      <header className="absolute inset-x-0 top-0 z-20 mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <Link to="/" className="flex items-center gap-3 font-semibold tracking-tight">
          <img src={`${import.meta.env.BASE_URL}aspire-logo.svg`} alt="" className="size-8" />
          <span className="font-display text-lg font-extrabold tracking-tight uppercase">Aspire Day</span>
        </Link>
        <nav aria-label="Sections" className="hidden items-center gap-6 text-sm text-white/80 md:flex">
          {sections.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="hover:text-white">
              {s.label}
            </a>
          ))}
        </nav>
        {nextEvent?.links.tickets ? (
          <GlassButton asChild size="md" material="tinted" className="bg-violet-600 text-white">
            <a href={nextEvent.links.tickets}>Get a ticket</a>
          </GlassButton>
        ) : (
          <GlassButton asChild size="md">
            <a href="#call-for-speakers">Speak at Aspire Day</a>
          </GlassButton>
        )}
      </header>
      <main>{children}</main>
      <footer className="mx-auto max-w-6xl px-5 py-12 text-sm text-white/60">
        <p>
          Aspire Day is a free, community-run event. Questions? Open an issue on{' '}
          <a className="underline hover:text-white" href="https://github.com/IEvangelist/aspire-day">
            GitHub
          </a>
          .
        </p>
      </footer>
    </div>
  )
}

