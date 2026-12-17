import { ArrowRight02Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'

import { GlassButton, type GlassButtonSize } from '@/components/liquid-glass'
import { toast } from '@/components/liquid-glass/glass-toast'

type CtaProps = {
  href?: string
  label: string
  /** What the toast says while the link is not live yet. */
  soon: { title: string; description: string }
  primary?: boolean
  size?: GlassButtonSize
}

export function Cta({ href, label, soon, primary, size = 'lg' }: CtaProps) {
  const look = primary
    ? { material: 'tinted' as const, className: 'bg-brand-purple text-white', icon: <HugeiconsIcon icon={ArrowRight02Icon} /> }
    : {}
  if (href) {
    return (
      <GlassButton asChild size={size} {...look}>
        <a href={href} {...(/^https?:/.test(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{label}</a>
      </GlassButton>
    )
  }
  return (
    <GlassButton size={size} {...look} onClick={() => toast(soon.title, { description: soon.description })}>
      {label}
    </GlassButton>
  )
}

