/**
 * Live open status in Finnish time ("Auki nyt – suljemme klo 16", "Suljettu nyt – avaamme
 * huomenna klo 8"), computed from the same `schedule` as the visible hours list. Always
 * Europe/Helsinki, whatever the visitor's own time zone (summer time included).
 */
import { clock, schedule as defaultSchedule } from '../data/company'

type Schedule = Record<number, readonly [number, number] | null>

const DAY_NAMES = ['sunnuntaina', 'maanantaina', 'tiistaina', 'keskiviikkona', 'torstaina', 'perjantaina', 'lauantaina']
const WEEKDAY_INDEX: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }

export function helsinkiNow(date: Date) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Europe/Helsinki',
    weekday: 'short',
    hour: 'numeric',
    minute: 'numeric',
    hourCycle: 'h23',
  }).formatToParts(date)
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? ''
  return { day: WEEKDAY_INDEX[get('weekday')] ?? 0, minutes: Number(get('hour')) * 60 + Number(get('minute')) }
}

export interface OpenState {
  open: boolean
  text: string
}

export function openState(date: Date = new Date(), schedule: Schedule = defaultSchedule): OpenState {
  const { day, minutes } = helsinkiNow(date)
  const today = schedule[day]
  if (today && minutes >= today[0] && minutes < today[1]) return { open: true, text: `Auki nyt – suljemme klo ${clock(today[1])}` }
  if (today && minutes < today[0]) return { open: false, text: `Suljettu nyt – avaamme tänään klo ${clock(today[0])}` }
  for (let i = 1; i <= 7; i++) {
    const d = (day + i) % 7
    const next = schedule[d]
    if (next) return { open: false, text: `Suljettu nyt – avaamme ${i === 1 ? 'huomenna' : DAY_NAMES[d]} klo ${clock(next[0])}` }
  }
  return { open: false, text: 'Suljettu nyt' }
}
