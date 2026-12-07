/**
 * Home hero – brand-led composition (docs/PROJECT_STATUS.md → Creative direction): the company has
 * no own photographs, so the first screen is built from the logo itself. Left: H1, value
 * proposition, call and inquiry CTAs, live open status and the Google rating. Right: the logo's car
 * and swoosh, enlarged, on the logo's speed line.
 *
 * Signature moment (Prompt §5, ~1.4 s, html.intro): the car rolls in along a red streak and the
 * logo's swoosh sweeps down beside it, then the speed lines draw. Decorative layers only –
 * the H1, the CTAs and the navigation are final from the first paint.
 */
import { Star } from 'lucide-react'
import { useEffect } from 'react'
import { endIntro, hasIntro } from '../core/intro'
import { ExternalLink } from '../core/media/links'
import { asset } from '../core/runtime'
import { company, googleRating, hoursSummary } from '../data/company'
import { OpenStatus } from './OpenStatus'
import { AskLink, CallButton } from './ui'

export function Hero() {
  useEffect(() => {
    if (!hasIntro()) return
    const t = window.setTimeout(endIntro, 1500)
    return () => window.clearTimeout(t)
  }, [])

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden bg-white">
      <div className="wrap relative grid items-center gap-x-10 gap-y-8 pt-9 pb-12 sm:pt-12 lg:min-h-[min(44rem,calc(100svh-4.75rem))] lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:py-12">
        <div>
          <p className="eyebrow text-graphite">Junnunkuja 9 · Joensuu</p>
          <h1 id="hero-title" className="mt-4 text-[clamp(2.05rem,1rem+4.6vw,min(4.9rem,10.2svh))] text-ink">
            Palveleva <span className="text-red-strong">autokorjaamo</span> Joensuussa
          </h1>
          <span aria-hidden="true" className="hero-rule speed-rule mt-5 w-[min(100%,15rem)]!" />
          <p className="mt-6 max-w-[36rem] text-[1.12rem] text-steel sm:text-[1.2rem]">
            Henkilöautojen huollot ja korjaukset kaikille merkeille – erityisen pitkä kokemus Volkswagenista, Audista, Škodasta ja Seatista. Myös moottoripyörät, mopot, kelkat ja mönkijät. Meillä vika etsitään ja
            korjataan, ei vain vaihdeta osia.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <CallButton location="hero" />
            <AskLink location="hero" />
          </div>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.98rem] text-steel">
            <OpenStatus className="text-ink" />
            <span className="font-semibold text-ink">{hoursSummary}</span>
            <ExternalLink href={company.reviews} className="inline-flex items-center gap-1.5 hover:text-ink">
              <Star aria-hidden="true" className="size-4 fill-red text-red" />
              <span>
                <span className="font-semibold text-ink">{googleRating.value}</span> Googlessa ({googleRating.count} arvostelua)
              </span>
            </ExternalLink>
          </div>
        </div>

        <div className="hero-frame relative mx-auto w-full max-w-[21rem] sm:max-w-[28rem] lg:max-w-none" aria-hidden="true">
          {/* A paper plate in the wordmark's slant frames the logo's own car and swoosh. */}
          <div className="absolute inset-x-[6%] inset-y-0 -skew-x-12 rounded-[0.4rem] bg-paper" />
          <div className="relative px-[9%] pt-[12%] pb-[16%]">
            <div className="hero-stage relative aspect-[275/172] w-full">
              <span className="hero-streak absolute top-[80%] left-[-10%] block h-[0.45rem] w-[70%] bg-red [clip-path:polygon(0.4rem_0,100%_0,100%_100%,0_100%)]" />
              <span className="hero-streak absolute top-[88%] left-[-4%] block h-[0.22rem] w-[46%] bg-silver [animation-delay:0.08s]!" />
              <img src={asset('brand/mark-swoosh.svg')} alt="" width={275} height={172} className="hero-swoosh absolute inset-0 h-full w-full" draggable={false} />
              <img src={asset('brand/mark-car.svg')} alt="" width={275} height={172} className="hero-car absolute inset-0 h-full w-full" draggable={false} />
            </div>
            <span className="hero-rule-2 speed-rule absolute right-[12%] bottom-[9%] w-[64%]!" />
          </div>
        </div>
      </div>
    </section>
  )
}
