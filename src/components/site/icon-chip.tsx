import { HugeiconsIcon, type IconSvgElement } from '@hugeicons/react'

const tones = {
  violet: 'from-[#7c5cff] to-[#3b1fa8] shadow-[0_6px_14px_-6px_rgba(124,92,255,0.55)]',
  magenta: 'from-[#e14fd8] to-[#8a1f9e] shadow-[0_6px_14px_-6px_rgba(225,79,216,0.5)]',
  teal: 'from-[#2fc6d6] to-[#0d5f78] shadow-[0_6px_14px_-6px_rgba(47,198,214,0.45)]',
  amber: 'from-[#ffb547] to-[#c2560f] shadow-[0_6px_14px_-6px_rgba(255,181,71,0.45)]',
}

export type IconTone = keyof typeof tones

const sizes = {
  sm: 'size-8 rounded-lg [&_svg]:size-4',
  md: 'size-11 rounded-xl [&_svg]:size-5',
  lg: 'size-14 rounded-2xl [&_svg]:size-7',
}

/** A Hugeicons glyph on a gradient tile with a grain texture and a lit top edge. */
export function IconChip({ icon, tone = 'violet', size = 'md', round = false }: { icon: IconSvgElement; tone?: IconTone; size?: keyof typeof sizes; round?: boolean }) {
  return (
    <span
      aria-hidden
      className={`relative inline-grid shrink-0 place-items-center overflow-hidden border border-white/20 bg-gradient-to-br text-white ${tones[tone]} ${sizes[size]} ${round ? '!rounded-full' : ''}`}
    >
      <span className="grain absolute inset-0" />
      <span className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/25 to-transparent" />
      <HugeiconsIcon icon={icon} strokeWidth={1.8} className="relative drop-shadow-[0_1px_1px_rgba(0,0,0,0.35)]" />
    </span>
  )
}

