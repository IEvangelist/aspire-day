import { useSyncExternalStore } from 'react'
import { Moon02Icon, Sun03Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'

import { GlassButton } from '@/components/liquid-glass'
import { sweepFrom, sweepPage } from '@/components/liquid-glass/glass-sweep'

// The kit's own theme-turn tuning (from the sweepPage docs): a quick lean, a narrow band, a soft edge between themes.
const TURN = { gather: 620, hold: 1, strike: 1, snap: 440, release: 220, run: 2700, tight: 28, curve: 0.12, alpha: 1.1, brightness: 1.15, dim: 1.15, swell: 0.15, tones: 0, soft: 1.2, dusk: 0.09 }
// Aspire logo colours, deep to pale.
const ASPIRE = ['#1f1e33', '#512bd4', '#7455dd', '#dcd5f6']

const listeners = new Set<() => void>()
const subscribe = (fn: () => void) => {
  listeners.add(fn)
  return () => listeners.delete(fn)
}
const isDark = () => document.documentElement.classList.contains('dark')

function apply(dark: boolean) {
  document.documentElement.classList.toggle('dark', dark)
  try {
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  } catch {
    // Storage can be unavailable (private mode); the theme still applies for this visit.
  }
  listeners.forEach((fn) => fn())
}

export function ThemeSwitch() {
  const dark = useSyncExternalStore(subscribe, isDark, () => true)
  const label = dark ? 'Switch to light theme' : 'Switch to dark theme'
  const turn = (button: Element) => {
    const change = () => apply(!dark)
    if (!sweepPage({ ...sweepFrom(button, 'top'), tune: TURN, colors: ASPIRE, work: Promise.resolve(), change })) change()
  }
  return (
    <GlassButton size="md" className="w-10 !px-0" aria-label={label} title={label} onClick={(e) => turn(e.currentTarget)}>
      <HugeiconsIcon icon={dark ? Sun03Icon : Moon02Icon} />
    </GlassButton>
  )
}

