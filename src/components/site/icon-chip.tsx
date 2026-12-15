import { HugeiconsIcon, type IconSvgElement } from '@hugeicons/react'

// Aspire brand kit colours: purple foundation, with sky, mint, magenta and flamingo as supporting accents.
const tones = {
  purple: 'from-[#7455dd] to-[#512bd4] shadow-[0_6px_14px_-6px_rgba(81,43,212,0.55)]',
  sky: 'from-[#4aa6ff] to-[#1f8fff] shadow-[0_6px_14px_-6px_rgba(31,143,255,0.5)]',
  mint: 'from-[#2fc4a2] to-[#0b7e84] shadow-[0_6px_14px_-6px_rgba(30,169,140,0.5)]',
  magenta: 'from-[#d6359f] to-[#b30f87] shadow-[0_6px_14px_-6px_rgba(179,15,135,0.5)]',
  flamingo: 'from-[#ff7480] to-[#f65163] shadow-[0_6px_14px_-6px_rgba(246,81,99,0.5)]',
}

export type IconTone = keyof typeof tones

const sizes = {
  sm: 'size-8 rounded-lg [&_svg]:size-4',
  md: 'size-11 rounded-xl [&_svg]:size-5',
  lg: 'size-14 rounded-2xl [&_svg]:size-7',
}

/** A Hugeicons glyph on a brand-gradient tile with a lit top edge. */
export function IconChip({ icon, tone = 'purple', size = 'md', round = false }: { icon: IconSvgElement; tone?: IconTone; size?: keyof typeof sizes; round?: boolean }) {
  return (
    <span
      aria-hidden
      className={`relative inline-grid shrink-0 place-items-center overflow-hidden border border-white/20 bg-gradient-to-br text-white ${tones[tone]} ${sizes[size]} ${round ? '!rounded-full' : ''}`}
    >
      <span className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/25 to-transparent" />
      <HugeiconsIcon icon={icon} strokeWidth={1.8} className="relative drop-shadow-[0_1px_1px_rgba(0,0,0,0.3)]" />
    </span>
  )
}
