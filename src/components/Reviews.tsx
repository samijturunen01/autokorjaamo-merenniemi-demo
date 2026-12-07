/**
 * Genuine Google reviews, quoted word for word (Prompt §6): the true overall rating and count with
 * the check date, the source statement and a link to all reviews. No review markup in JSON-LD.
 */
import { ArrowUpRight } from 'lucide-react'
import { ExternalLink } from '../core/media/links'
import { company, googleRating, reviews } from '../data/company'
import { Stars } from './ui'

export function Reviews({ headingId = 'arviot-otsikko', title = 'Asiakkaat Googlessa', limit = 4 }: { headingId?: string; title?: string; limit?: number }) {
  return (
    <section aria-labelledby={headingId} className="border-t border-line bg-paper py-16 sm:py-24">
      <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-16">
        <div>
          <p className="eyebrow text-graphite">Google-arvostelut</p>
          <h2 id={headingId} className="mt-4 text-[clamp(2rem,1.3rem+3vw,3.4rem)] text-ink">
            {title}
          </h2>
          <div className="mt-8 flex items-end gap-4">
            <p className="font-display text-[4.4rem] leading-none font-extrabold text-ink italic [font-stretch:112%]">{googleRating.value}</p>
            <div className="pb-2">
              <Stars count={4} className="size-5" />
              <p className="mt-1 text-[0.98rem] text-steel">
                {googleRating.count} arvostelua · tarkistettu {googleRating.checked}
              </p>
            </div>
          </div>
          <p className="mt-6 max-w-md text-[0.98rem] text-steel">
            Arvostelut on poimittu sellaisinaan yrityksen Google-profiilista. Näytämme valikoiman myönteisiä arvioita – kaikki arviot, myös kriittiset, voit lukea Googlesta.
          </p>
          <ExternalLink href={company.reviews} className="text-link mt-5 inline-flex items-center gap-1.5 font-semibold text-ink">
            Lue kaikki arvostelut Googlessa
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </ExternalLink>
        </div>
        <ul className="grid gap-5 sm:grid-cols-2">
          {reviews.slice(0, limit).map((r) => (
            <li key={r.name} className="relative flex flex-col rounded-[0.25rem] border border-line bg-white p-6 pt-7">
              <span aria-hidden="true" className="absolute top-0 left-6 h-[0.3rem] w-12 bg-red [clip-path:polygon(0.25rem_0,100%_0,100%_100%,0_100%)]" />
              <Stars count={r.stars} />
              <span className="sr-only">{r.stars} / 5 tähteä</span>
              <blockquote className="mt-4 flex-1 text-[1.12rem] leading-relaxed text-ink">”{r.text}”</blockquote>
              <p className="mt-5 text-[0.95rem] text-steel">
                <span className="font-semibold text-ink">{r.name}</span> · Google-arvostelu
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
