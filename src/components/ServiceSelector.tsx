/**
 * Service list selector (tab pattern), Prompt §9:
 *  - every panel sits in the same grid cell, so the area always has the height of the tallest panel
 *    and choosing a service never moves the page below it;
 *  - a mouse hover previews a service after a short intent delay without selecting it; the preview
 *    stays while the pointer moves into the panel and returns to the selected service when the
 *    pointer leaves the whole selector. Touch, pen and keyboard select as usual.
 */
import { useId, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { Link } from 'react-router'
import { track } from '../core/analytics'
import { services } from '../data/services'
import { Arrow, StockPhoto } from './ui'

const INTENT_MS = 100

export function ServiceSelector() {
  const [selected, setSelected] = useState(0)
  const [preview, setPreview] = useState<number | null>(null)
  const timer = useRef<number | undefined>(undefined)
  const tabs = useRef<Array<HTMLButtonElement | null>>([])
  const base = useId()
  const shown = preview ?? selected

  const select = (i: number, focus = false) => {
    window.clearTimeout(timer.current)
    setPreview(null)
    setSelected(i)
    track('service_interest', { service: services[i].id, location: 'home_selector' })
    if (focus) tabs.current[i]?.focus()
  }

  const onTabEnter = (i: number) => (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setPreview(i), INTENT_MS)
  }
  const onTabLeave = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    window.clearTimeout(timer.current)
  }
  const onSelectorLeave = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    window.clearTimeout(timer.current)
    setPreview(null)
  }

  const onKeyDown = (e: KeyboardEvent) => {
    const last = services.length - 1
    const map: Record<string, number> = {
      ArrowDown: selected === last ? 0 : selected + 1,
      ArrowRight: selected === last ? 0 : selected + 1,
      ArrowUp: selected === 0 ? last : selected - 1,
      ArrowLeft: selected === 0 ? last : selected - 1,
      Home: 0,
      End: last,
    }
    if (!(e.key in map)) return
    e.preventDefault()
    select(map[e.key], true)
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14" onPointerLeave={onSelectorLeave} data-service-selector>
      <div role="tablist" aria-label="Palvelut" aria-orientation="vertical" className="grid grid-cols-1 gap-2 self-start sm:grid-cols-2 lg:grid-cols-1 lg:gap-0" onKeyDown={onKeyDown}>
        {services.map((s, i) => {
          const isSel = i === selected
          const isPrev = preview === i && !isSel
          return (
            <button
              key={s.id}
              ref={(el) => {
                tabs.current[i] = el
              }}
              type="button"
              role="tab"
              id={`${base}-tab-${i}`}
              aria-selected={isSel}
              aria-controls={`${base}-panel-${i}`}
              tabIndex={isSel ? 0 : -1}
              onClick={() => select(i)}
              onPointerEnter={onTabEnter(i)}
              onPointerLeave={onTabLeave}
              data-preview={isPrev ? 'true' : undefined}
              className={`group relative flex min-h-14 items-center gap-4 overflow-hidden rounded-[0.25rem] border-2 px-4 py-3 text-left transition-colors sm:last:col-span-2 lg:min-h-[4.6rem] lg:rounded-none lg:border-0 lg:border-b lg:border-line lg:px-1 lg:last:col-span-1 ${
                isSel ? 'border-ink bg-ink text-white lg:bg-transparent lg:text-ink' : isPrev ? 'border-silver bg-mist text-ink lg:bg-transparent' : 'border-line bg-white text-steel hover:text-ink lg:bg-transparent'
              }`}
            >
              <span aria-hidden="true" className={`hidden font-display text-[0.95rem] font-bold italic tabular-nums lg:block ${isSel ? 'text-red-ink' : 'text-silver'}`}>
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="font-display text-[1.15rem] leading-tight font-extrabold italic [font-stretch:110%] sm:text-[1.25rem] lg:text-[1.6rem]">{s.tab}</span>
              <span
                aria-hidden="true"
                className={`ml-auto hidden h-[0.32rem] flex-none bg-red transition-[width] duration-300 [clip-path:polygon(0.25rem_0,100%_0,100%_100%,0_100%)] lg:block ${isSel ? 'w-14' : isPrev ? 'w-7 bg-silver' : 'w-0'}`}
              />
            </button>
          )
        })}
      </div>

      <div className="grid grid-cols-[minmax(0,1fr)]">
        {services.map((s, i) => {
          const active = i === shown
          const to = s.slug ? `/palvelut/${s.slug}` : `/palvelut#${s.id}`
          return (
            <div
              key={s.id}
              role="tabpanel"
              id={`${base}-panel-${i}`}
              aria-labelledby={`${base}-tab-${i}`}
              inert={!active}
              className={`flex flex-col [grid-area:1/1] ${active ? 'visible' : 'invisible'}`}
              data-service-panel={s.id}
            >
              <StockPhoto name={s.image} alt={s.imageAlt} sizes="(min-width: 1280px) 700px, (min-width: 1024px) 56vw, calc(100vw - 2.5rem)" reveal={false} />
              <h3 className="mt-7 text-[clamp(1.6rem,1.2rem+1.4vw,2.2rem)] text-ink">{s.title}</h3>
              <p className="mt-3 max-w-2xl text-steel">{s.summary}</p>
              <ul className="speed-list mt-5 grid gap-x-8 gap-y-1.5 font-semibold sm:grid-cols-2">
                {s.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <div className="mt-auto flex flex-wrap gap-x-3 gap-y-3 pt-8">
                <Link to={to} className="btn btn-ink">
                  <span>{s.slug ? `${s.cta}: lue lisää` : 'Lue lisää palveluista'}</span>
                  <Arrow />
                </Link>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
