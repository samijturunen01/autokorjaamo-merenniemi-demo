import { MapPin } from 'lucide-react'
import type { ReactNode } from 'react'
import { track } from '../core/analytics'
import { ExternalLink } from '../core/media/links'
import { company, hoursSummary } from '../data/company'
import { OpenStatus } from './OpenStatus'
import { AskLink, CallButton } from './ui'

/** Closing call to action on a dark band: the phone first, the form and directions next to it. */
export function CtaBand({ id, title, children, query, location }: { id: string; title: ReactNode; children?: ReactNode; query?: string; location: string }) {
  return (
    <section aria-labelledby={id} className="on-dark track-lines relative overflow-hidden bg-night py-16 text-white sm:py-24">
      <span aria-hidden="true" className="absolute top-0 left-0 h-[0.45rem] w-[38%] bg-red [clip-path:polygon(0_0,100%_0,calc(100%-0.5rem)_100%,0_100%)]" data-reveal="rule" style={{ transformOrigin: 'left' }} />
      <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-end">
        <div>
          <p className="eyebrow text-silver">Soita, niin sovitaan aika</p>
          <h2 id={id} className="mt-4 max-w-3xl text-[clamp(2.1rem,1.3rem+3.4vw,3.9rem)]">
            {title}
          </h2>
          {children ? <div className="mt-6 max-w-2xl text-[1.12rem] text-white/85">{children}</div> : null}
          <div className="mt-9 flex flex-wrap gap-3">
            <CallButton location={location} />
            <AskLink location={location} query={query} className="btn btn-ghost-dark" />
          </div>
        </div>
        <div className="border-l-2 border-white/15 pl-6 text-white/85">
          <OpenStatus tone="dark" className="text-white" />
          <p className="mt-3 font-display text-[1.3rem] font-bold text-white italic">{hoursSummary}</p>
          <p className="mt-4">
            {company.street}, {company.postal}
          </p>
          <ExternalLink href={company.directions} onClick={() => track('directions_click', { location })} className="text-link mt-3 inline-flex items-center gap-2 font-semibold text-white">
            <MapPin aria-hidden="true" className="size-4" />
            Katso reittiohjeet
          </ExternalLink>
        </div>
      </div>
    </section>
  )
}
