/**
 * Verified company facts that are not in site.config.ts (docs/CONTENT_SOURCES.md).
 * Hours: Google Business Profile, checked 7.12.2026 (ma–pe 8–16, la–su suljettu).
 * The visible hours list and the live open status both read `schedule`, so they never disagree.
 */

/** Opening minutes per weekday (0 = Sunday), null = closed. */
export const schedule: Record<number, readonly [number, number] | null> = {
  0: null,
  1: [8 * 60, 16 * 60],
  2: [8 * 60, 16 * 60],
  3: [8 * 60, 16 * 60],
  4: [8 * 60, 16 * 60],
  5: [8 * 60, 16 * 60],
  6: null,
}

const DAYS: ReadonlyArray<{ day: number; label: string; short: string }> = [
  { day: 1, label: 'Maanantai', short: 'Ma' },
  { day: 2, label: 'Tiistai', short: 'Ti' },
  { day: 3, label: 'Keskiviikko', short: 'Ke' },
  { day: 4, label: 'Torstai', short: 'To' },
  { day: 5, label: 'Perjantai', short: 'Pe' },
  { day: 6, label: 'Lauantai', short: 'La' },
  { day: 0, label: 'Sunnuntai', short: 'Su' },
]

/** 480 → "8", 990 → "16.30" */
export const clock = (minutes: number) => {
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  return m ? `${h}.${String(m).padStart(2, '0')}` : `${h}`
}

/** "8–16" with a non-breaking en dash range (Prompt §4 word breaks). */
const range = (r: readonly [number, number]) => `${clock(r[0])}⁠–⁠${clock(r[1])}`

export const hours = DAYS.map((d) => {
  const r = schedule[d.day]
  return { ...d, time: r ? range(r) : 'Suljettu' }
})

/** Compact summary for the hero and footer: "Ma–pe 8–16". */
export const hoursSummary = `Ma⁠–⁠pe ${range(schedule[1]!)}`

export const company = {
  street: 'Junnunkuja 9',
  postal: '80260 Joensuu',
  contactPerson: 'Jonne Merenniemi',
  facebook: 'https://www.facebook.com/autokorjaamo.merenniemi.9/',
  google: 'https://www.google.com/maps/search/?api=1&query=Autokorjaamo+Merenniemi&query_place_id=ChIJX8KHZZKHm0YRM6CpdV0szc8',
  reviews: 'https://search.google.com/local/reviews?placeid=ChIJX8KHZZKHm0YRM6CpdV0szc8',
  directions: 'https://www.google.com/maps/dir/?api=1&destination=Autokorjaamo+Merenniemi%2C+Junnunkuja+9%2C+80260+Joensuu&destination_place_id=ChIJX8KHZZKHm0YRM6CpdV0szc8',
  mapEmbed: 'https://www.google.com/maps?q=Autokorjaamo+Merenniemi,+Junnunkuja+9,+80260+Joensuu&z=15&output=embed',
} as const

/** Google Business Profile, checked 7.12.2026. Never shown as structured data (Prompt §6). */
export const googleRating = { value: '4,0', count: 17, checked: '7.12.2026' } as const

/**
 * Positive Google reviews, quoted word for word in their original Finnish (Prompt §6).
 * Names as first name + last-name initial, or the public nickname.
 */
export const reviews = [
  { name: 'Aapo S.', stars: 5, text: 'Nopea ja hyvä palvelu, hinta-arvio piti paikkansa. Korjasi myös samalla muut pienet jutut. 💪' },
  { name: 'Toni J.', stars: 5, text: 'Hyvä Audi ja Vw osaaminen. Myös muut merkit hallussa. Pieni ja edullinen korjaamo.' },
  { name: 'Ilkku', stars: 5, text: 'Mukava asiakaspalvelu ja osaava tekijä' },
  { name: 'Reijo K.', stars: 5, text: 'Osaava ammattitaitoinen, suosittelen muillekin tuttavilleni.' },
] as const
