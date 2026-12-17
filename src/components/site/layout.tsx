import { Menu01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'

import { GlassButton } from '@/components/liquid-glass'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuSeparator, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassToaster } from '@/components/liquid-glass/glass-toast'
import { Cta } from '@/components/site/cta'
import { socials } from '@/components/site/socials'
import { ThemeSwitch } from '@/components/site/theme-switch'
import { findEvent, nextEvent } from '@/data/events'

export const sections = [
  { id: 'about', label: 'About' },
  { id: 'speakers', label: 'Speakers' },
  { id: 'speak', label: 'Speak' },
  { id: 'agenda', label: 'Agenda' },
  { id: 'venue', label: 'Venue' },
  { id: 'sponsors', label: 'Sponsors' },
  { id: 'faq', label: 'FAQ' },
]

const base = import.meta.env.BASE_URL
const ticketsSoon = { title: 'Tickets open soon', description: 'Free tickets will be announced here first.' }

/** Scrolls to the hash after every navigation, or to the top when the page changes. */
function useScrollToHash() {
  const { pathname, hash, key } = useLocation()
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0 })
      return
    }
    const frame = requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView())
    return () => cancelAnimationFrame(frame)
  }, [pathname, hash, key])
}

/** The id of the section in the middle of the viewport. */
function useActiveSection(pathname: string) {
  const [active, setActive] = useState<string | null>(null)
  useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.id)).filter((el): el is HTMLElement => !!el)
    if (!els.length) return setActive(null)
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [pathname])
  return active
}

function Header() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const active = useActiveSection(pathname)
  const [scrolled, setScrolled] = useState(false)
  const sentinel = useRef<HTMLDivElement>(null)
  const segment = pathname.split('/')[1]
  const page = findEvent(segment) ? `/${segment}` : '/'
  const onEventPage = pathname === '/' || pathname.replace(/\/$/, '') === page

  useEffect(() => {
    const el = sentinel.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => setScrolled(!entry.isIntersecting))
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // Over the hero the bar is part of the dark artwork; once scrolled it takes the page's theme.
  const overHero = !scrolled && onEventPage

  return (
    <>
      <div ref={sentinel} aria-hidden className="absolute inset-x-0 top-0 h-4" />
      <header
        className={`fixed inset-x-0 top-0 z-30 text-fg transition-[background-color,border-color] duration-300 ${
          overHero ? 'dark border-b border-transparent' : 'border-b border-fg/10 bg-ink/75 backdrop-blur-xl'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
          <Link to="/" className="flex shrink-0 items-center gap-3">
            <img src={`${base}aspire-logo.svg`} alt="" className="size-8" />
            <span className="font-display text-lg font-bold tracking-tight uppercase">Aspire Day</span>
          </Link>
          <nav aria-label="Sections" className="hidden items-center gap-1 lg:flex">
            {sections.map((s) => (
              <Link
                key={s.id}
                to={{ pathname: page, hash: s.id }}
                aria-current={active === s.id ? 'true' : undefined}
                className={`rounded-full px-3 py-1.5 text-sm transition-colors ${active === s.id ? 'bg-fg/10 text-fg' : 'text-fg/70 hover:text-fg'}`}
              >
                {s.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <ThemeSwitch />
            <div className="hidden sm:block">
              <Cta href={nextEvent?.links.tickets} label="Get a ticket" size="md" primary soon={ticketsSoon} />
            </div>
            <div className="lg:hidden">
              <GlassMenu>
                <GlassMenuTrigger aria-label="Sections" className="w-10 px-0">
                  <HugeiconsIcon icon={Menu01Icon} />
                </GlassMenuTrigger>
                <GlassMenuContent align="end">
                  {sections.map((s) => (
                    <GlassMenuItem key={s.id} onSelect={() => navigate({ pathname: page, hash: s.id })}>
                      {s.label}
                    </GlassMenuItem>
                  ))}
                  <GlassMenuSeparator />
                  <GlassMenuItem onSelect={() => navigate('/code-of-conduct')}>Code of conduct</GlassMenuItem>
                </GlassMenuContent>
              </GlassMenu>
            </div>
          </div>
        </div>
      </header>
    </>
  )
}

function Footer() {
  const columns = [
    { title: 'The event', links: sections.filter((s) => s.id !== 'speak').map((s) => ({ label: s.label, to: `/#${s.id}` })) },
    {
      title: 'Get involved',
      links: [
        { label: 'Submit a talk', to: '/#speak' },
        { label: 'Become a sponsor', to: '/#sponsors' },
        { label: 'Code of conduct', to: '/code-of-conduct' },
      ],
    },
    {
      title: 'Aspire',
      links: [
        { label: 'aspire.dev', href: 'https://aspire.dev' },
        { label: 'Documentation', href: 'https://aspire.dev/get-started/what-is-aspire/' },
        { label: 'MAUI Day London', href: 'https://mauiday.net/london/' },
      ],
    },
  ]
  return (
    <footer className="relative isolate mt-12 overflow-hidden border-t border-fg/10">
      <img src={`${base}${nextEvent?.art.backdrop}`} alt="" className="absolute inset-x-0 bottom-0 -z-20 h-full w-full object-cover object-bottom opacity-35 dark:opacity-45" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-ink via-ink/90 to-ink/50" />
      <div className="mx-auto grid max-w-6xl gap-12 px-5 pt-16 lg:grid-cols-[1fr_1.6fr]">
        <div>
          <Link to="/" className="flex items-center gap-3">
            <img src={`${base}aspire-logo.svg`} alt="" className="size-11" />
            <span className="font-display text-3xl font-bold tracking-tight uppercase">Aspire Day</span>
          </Link>
          <p className="mt-4 max-w-sm text-lg text-fg/70">Free, community-run days for everyone building with Aspire.</p>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {columns.map((col) => (
            <div key={col.title}>
              <p className="text-sm font-semibold text-fg">{col.title}</p>
              <ul className="mt-3 grid gap-1 text-fg/70">
                {col.links.map((l) => (
                  <li key={l.label}>
                    {'to' in l ? (
                      <Link to={l.to} className="inline-block py-1.5 hover:text-fg">
                        {l.label}
                      </Link>
                    ) : (
                      <a href={l.href} target="_blank" rel="noopener noreferrer" className="inline-block py-1.5 hover:text-fg">
                        {l.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-5 pt-14 pb-12">
        <p className="font-display text-xl font-bold tracking-tight uppercase">Follow Aspire</p>
        <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {socials.map((s) => (
            <li key={s.label}>
              <GlassButton asChild size="lg" icon={<HugeiconsIcon icon={s.icon} />} iconPosition="start" className="w-full justify-start">
                <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`${s.label} (opens in a new tab)`}>
                  {s.label}
                </a>
              </GlassButton>
            </li>
          ))}
        </ul>
      </div>
      <div className="mx-auto flex max-w-6xl flex-col gap-2 border-t border-fg/10 px-5 py-6 text-sm text-fg/60 sm:flex-row sm:justify-between">
        <p>&copy; {new Date().getFullYear()} Aspire Day. A free, community-run event.</p>
        <a className="hover:text-fg" href="https://github.com/IEvangelist/aspire-day" target="_blank" rel="noopener noreferrer">
          Source on GitHub
        </a>
      </div>
    </footer>
  )
}

export function Layout({ children }: { children: ReactNode }) {
  useScrollToHash()
  return (
    <div className="relative min-h-dvh bg-ink text-fg">
      <Header />
      <main className="overflow-x-clip">{children}</main>
      <Footer />
      <GlassToaster title="Aspire Day" />
    </div>
  )
}



