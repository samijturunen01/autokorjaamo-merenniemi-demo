import { asset } from '../core/runtime'
import logos from '../data/brand-logos.generated.json'

/**
 * The authentic logo, traced from the company's own artwork (public/brand/logo.svg). Shown as an
 * <img> of the SVG file so it is cached once for every page (speed rule, TECHNICAL_ARCHITECTURE §10).
 */
export function Logo({ className = '', tone = 'light' }: { className?: string; tone?: 'light' | 'dark' }) {
  return <img src={asset(tone === 'dark' ? 'brand/logo-white.svg' : 'brand/logo.svg')} alt="Autokorjaamo Merenniemi" width={1065} height={174} className={className} />
}

/** The logo's car and swoosh without the wordmark (decorative). */
export function Mark({ className = '' }: { className?: string }) {
  return <img src={asset('brand/mark.svg')} alt="" width={275} height={172} className={className} draggable={false} />
}

type BrandKey = keyof typeof logos
const names: Record<BrandKey, string> = { vw: 'Volkswagen', audi: 'Audi', skoda: 'Škoda', seat: 'Seat' }
/** Equal visual weight: area-based heights (Prompt §8 "Other brands' logos"). */
const heights: Record<BrandKey, string> = { vw: 'h-11', audi: 'h-8', skoda: 'h-[1.15rem]', seat: 'h-10' }

/**
 * Official logos of the brands the company has particular experience with (VW group), one neutral
 * colour (currentColor). Sources and edits: docs/ASSET_PROVENANCE.md.
 */
export function BrandLogo({ brand, className = '' }: { brand: BrandKey; className?: string }) {
  const l = logos[brand]
  return (
    <svg viewBox={l.viewBox} role="img" aria-label={names[brand]} className={`w-auto ${heights[brand]} ${className}`} fill="currentColor">
      <g transform={l.groupTransform || undefined}>
        {l.paths.map((p, i) => (
          <path key={i} d={p.d} transform={'transform' in p ? (p as { transform: string }).transform : undefined} />
        ))}
      </g>
    </svg>
  )
}

export const brandKeys = Object.keys(names) as BrandKey[]

export function BrandRow({ className = '' }: { className?: string }) {
  return (
    <ul className={`grid grid-cols-2 items-center gap-x-8 gap-y-6 min-[560px]:flex min-[560px]:flex-wrap min-[560px]:gap-x-9 ${className}`} aria-label="VW-konsernin merkit">
      {brandKeys.map((b) => (
        <li key={b} className="flex items-center">
          <BrandLogo brand={b} />
        </li>
      ))}
    </ul>
  )
}
