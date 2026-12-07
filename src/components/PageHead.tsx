import type { ReactNode } from 'react'
import { Link } from 'react-router'

/**
 * Subpage heading: breadcrumbs, eyebrow, H1 and a short lead, with the logo's swoosh arc as a quiet
 * background motif on the right.
 */
export function PageHead({ crumbs, eyebrow, title, children }: { crumbs: ReadonlyArray<{ to: string; label: string }>; eyebrow: string; title: ReactNode; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-paper">
      <svg aria-hidden="true" viewBox="0 0 400 400" className="pointer-events-none absolute -right-24 -bottom-40 w-[32rem] text-silver/50 sm:-right-10 lg:right-[4%] lg:-bottom-48 lg:w-[38rem]" fill="none">
        <path d="M330 40 C 400 140, 330 300, 160 370" stroke="currentColor" strokeWidth="22" strokeLinecap="round" />
        <path d="M300 70 C 350 170, 290 300, 140 350" stroke="var(--color-silver)" strokeOpacity="0.35" strokeWidth="6" strokeLinecap="round" />
      </svg>
      <div className="wrap relative py-12 sm:py-16 lg:py-20">
        <nav aria-label="Murupolku">
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.95rem] text-steel">
            <li>
              <Link to="/" className="hover:text-ink hover:underline">
                Etusivu
              </Link>
            </li>
            {crumbs.map((c, i) => (
              <li key={c.to} className="flex items-center gap-2">
                <span aria-hidden="true">/</span>
                {i === crumbs.length - 1 ? (
                  <span aria-current="page" className="font-semibold text-ink">
                    {c.label}
                  </span>
                ) : (
                  <Link to={c.to} className="hover:text-ink hover:underline">
                    {c.label}
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <p className="eyebrow mt-8 text-graphite">{eyebrow}</p>
        <h1 className="mt-4 max-w-4xl text-[clamp(1.75rem,1rem+3.8vw,4.4rem)] text-ink">{title}</h1>
        <span className="speed-rule mt-6" data-reveal="rule" aria-hidden="true" />
        {children ? <div className="mt-7 max-w-2xl text-[1.15rem] text-steel">{children}</div> : null}
      </div>
    </section>
  )
}
