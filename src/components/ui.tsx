import { ArrowRight, Phone } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { track } from '../core/analytics'
import { ResponsiveImage, type ImageName } from '../core/media/ResponsiveImage'
import { PhoneLink } from '../core/media/links'
import { site } from '../core/runtime'

/** Click-to-call – the workshop's main channel ("Parhaiten tavoitat soittamalla!"). */
export function CallButton({ location, className = 'btn btn-red', label }: { location: string; className?: string; label?: string }) {
  return (
    <PhoneLink phone={site.business.phone} location={location} className={className}>
      <Phone aria-hidden="true" className="size-5 flex-none" strokeWidth={2.2} />
      <span className="whitespace-nowrap">{label ?? `Soita ${site.business.phone}`}</span>
    </PhoneLink>
  )
}

/** Secondary path: the inquiry form on the contact page, optionally preselected. */
export function AskLink({ location, query, className = 'btn btn-line', children = 'Kysy aikaa tai hinta-arviota' }: { location: string; query?: string; className?: string; children?: ReactNode }) {
  return (
    <Link to={`/yhteystiedot${query ? `?${query}` : ''}#lomake`} className={className} onClick={() => track('cta_click', { location, label: 'inquiry_form' })}>
      <span>{children}</span>
      <Arrow />
    </Link>
  )
}

export function Arrow() {
  return <ArrowRight aria-hidden="true" className="size-5 flex-none" strokeWidth={2.2} />
}

/** Section heading with the logo's speed line. */
export function SectionHead({ eyebrow, title, children, id, tone = 'light', className = '', size = 'lg' }: { eyebrow?: string; title: ReactNode; children?: ReactNode; id?: string; tone?: 'light' | 'dark'; className?: string; size?: 'lg' | 'md' }) {
  return (
    <div className={`max-w-3xl ${className}`}>
      {eyebrow ? <p className={`eyebrow ${tone === 'dark' ? 'text-silver' : 'text-graphite'}`}>{eyebrow}</p> : null}
      <h2 id={id} className={`mt-4 ${size === 'md' ? 'text-[clamp(1.7rem,1.1rem+1.6vw,2.5rem)]' : 'text-[clamp(2rem,1.3rem+3vw,3.4rem)]'} ${tone === 'dark' ? 'text-white' : 'text-ink'}`}>
        {title}
      </h2>
      {children ? <div className={`mt-6 text-[1.12rem] ${tone === 'dark' ? 'text-white/85' : 'text-steel'}`}>{children}</div> : null}
    </div>
  )
}

export function Stars({ count = 5, className = 'size-4' }: { count?: number; className?: string }) {
  return (
    <span className="inline-flex gap-0.5 text-red" aria-hidden="true">
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} viewBox="0 0 20 20" className={`${className} ${i < count ? '' : 'opacity-25'}`} fill="currentColor">
          <path d="M10 1.5l2.6 5.6 6.1.7-4.5 4.2 1.2 6-5.4-3-5.4 3 1.2-6L1.3 7.8l6.1-.7z" />
        </svg>
      ))}
    </span>
  )
}

/** Illustrative stock photo in a sized frame, always labelled "Kuvituskuva" (Prompt §8). */
export function StockPhoto({ name, alt, sizes, className = 'aspect-[16/10]', priority, reveal = true }: { name: ImageName; alt: string; sizes: string; className?: string; priority?: boolean; reveal?: boolean }) {
  return (
    <figure className={`relative overflow-hidden rounded-[0.25rem] bg-mist ${className}`} data-reveal={reveal ? 'photo' : undefined}>
      <ResponsiveImage name={name} alt={alt} sizes={sizes} fill priority={priority} imgClassName="h-full w-full object-cover" />
      <figcaption className="stock-tag">Kuvituskuva</figcaption>
    </figure>
  )
}
