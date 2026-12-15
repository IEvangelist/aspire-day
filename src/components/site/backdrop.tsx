import type { ReactNode } from 'react'

export type BackdropKind = 'brand' | 'london' | 'warm' | 'calm'

const base = import.meta.env.BASE_URL
const fade = 'linear-gradient(to bottom, transparent, #000 15%, #000 85%, transparent)'

/** A full-bleed background that says something about its section, fading out at the edges. */
export function Backdrop({ kind }: { kind: BackdropKind }) {
  let layer: ReactNode = null
  if (kind === 'brand') {
    layer = (
      <>
        <div className="absolute inset-0 bg-[radial-gradient(42rem_26rem_at_75%_55%,rgba(116,85,221,0.16),transparent_70%)]" />
        <img src={`${base}aspire-logo.svg`} alt="" className="absolute top-1/2 right-[-6rem] w-[34rem] -translate-y-1/2 opacity-[0.07] sm:right-[2vw]" />
      </>
    )
  } else if (kind === 'london') {
    layer = (
      <>
        <div className="absolute inset-0 bg-[radial-gradient(40rem_24rem_at_75%_50%,rgba(31,143,255,0.12),transparent_70%)]" />
        <img
          src={`${base}events/london/backdrop.webp`}
          alt=""
          className="absolute inset-x-0 bottom-0 h-[55%] w-full object-cover object-bottom opacity-[0.08] dark:opacity-30"
          style={{ maskImage: 'linear-gradient(to bottom, transparent, #000 70%)', WebkitMaskImage: 'linear-gradient(to bottom, transparent, #000 70%)' }}
        />
      </>
    )
  } else if (kind === 'warm') {
    layer = <div className="absolute inset-0 bg-[radial-gradient(40rem_22rem_at_35%_80%,rgba(246,81,99,0.12),transparent_70%),radial-gradient(40rem_22rem_at_65%_80%,rgba(30,169,140,0.12),transparent_70%)]" />
  } else {
    layer = <div className="absolute inset-0 bg-[radial-gradient(46rem_28rem_at_25%_50%,rgba(116,85,221,0.09),transparent_70%)]" />
  }
  return (
    <div aria-hidden className="pointer-events-none absolute inset-y-0 left-1/2 -z-10 w-screen -translate-x-1/2 overflow-hidden" style={{ maskImage: fade, WebkitMaskImage: fade }}>
      {layer}
    </div>
  )
}




