import { Plus } from 'lucide-react'
import type { Faq as FaqItem } from '../data/services'

/** Native <details> accordion: keyboard and screen-reader support built in. */
export function Faq({ items }: { items: readonly FaqItem[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((f) => (
        <details key={f.question} className="group">
          <summary className="flex min-h-16 list-none items-center justify-between gap-6 py-4 font-display text-[1.18rem] font-bold italic [font-stretch:106%] text-ink marker:hidden [&::-webkit-details-marker]:hidden">
            {f.question}
            <Plus aria-hidden="true" className="size-5 flex-none text-red-ink transition-transform duration-300 group-open:rotate-45" />
          </summary>
          <p className="max-w-3xl pb-6 text-steel">{f.answer}</p>
        </details>
      ))}
    </div>
  )
}
