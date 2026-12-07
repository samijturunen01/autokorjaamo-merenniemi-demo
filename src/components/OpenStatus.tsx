/**
 * Live open status, rendered only in the browser (the prerendered HTML cannot know the visitor's
 * moment). Re-evaluated on every full minute and when the visitor returns to the tab (Prompt §7).
 */
import { useEffect, useState } from 'react'
import { openState, type OpenState } from '../lib/hours'

export function useOpenState(): OpenState | null {
  const [state, setState] = useState<OpenState | null>(null)
  useEffect(() => {
    let timer: number | undefined
    const tick = () => {
      setState(openState())
      window.clearTimeout(timer)
      timer = window.setTimeout(tick, 60_000 - (Date.now() % 60_000) + 50)
    }
    const onVisible = () => {
      if (document.visibilityState === 'visible') tick()
    }
    tick()
    document.addEventListener('visibilitychange', onVisible)
    return () => {
      window.clearTimeout(timer)
      document.removeEventListener('visibilitychange', onVisible)
    }
  }, [])
  return state
}

export function OpenStatus({ className = '', tone = 'light' }: { className?: string; tone?: 'light' | 'dark' }) {
  const state = useOpenState()
  return (
    <p className={`inline-flex min-h-7 items-center gap-2.5 font-semibold ${className}`} data-open-status={state ? (state.open ? 'open' : 'closed') : undefined}>
      {state ? (
        <>
          <span
            aria-hidden="true"
            className={`inline-block size-3 flex-none rounded-full ${state.open ? 'bg-[#2f9e5b] shadow-[0_0_0_4px_rgb(47_158_91/0.22)]' : tone === 'dark' ? 'bg-white/45' : 'bg-silver'}`}
          />
          <span>{state.text}</span>
        </>
      ) : null}
    </p>
  )
}
