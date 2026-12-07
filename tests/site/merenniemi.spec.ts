/**
 * Autokorjaamo Merenniemi – customer-specific checks: conversion paths, verified facts, the hero
 * frame fully visible, the signature moment, the service selector (equal height, hover preview),
 * reveals without vertical motion, word breaks in display text, the contact page order, the
 * demo form, the open status and the absence of links to the old website.
 */
import { expect, test, type Page } from '@playwright/test'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import path from 'node:path'
import { pages, ready, trackErrors, url } from '../starter/helpers'

const TEL = 'tel:+358405528058'

test('home: H1, value proposition and the call CTA are in the first screen; verified facts', async ({ page }) => {
  const errors = trackErrors(page)
  await page.goto(url('/'))
  await ready(page)
  await expect(page.locator('h1')).toHaveText('Palveleva autokorjaamo Joensuussa')
  await expect(page.locator('h1')).toBeInViewport()
  await expect(page.locator(`section[aria-labelledby="hero-title"] a[href="${TEL}"]`)).toBeInViewport()
  await expect(page.locator('section[aria-labelledby="hero-title"] a[href*="/yhteystiedot"]')).toBeInViewport()
  await expect(page.locator('footer')).toContainText('2425262-4')
  await expect(page.locator('footer')).toContainText('Junnunkuja 9')
  await expect(page.locator('footer [data-demo-notice]')).toContainText('Konseptidemo')
  expect(errors).toEqual([])
})

for (const [w, h] of [
  [1920, 1080],
  [1536, 864],
  [1366, 768],
  [1280, 720],
  [1024, 768],
  [390, 844],
  [360, 740],
] as const) {
  test(`hero ${w}×${h}: the logo plate is fully inside the hero, below the header`, async ({ page }) => {
    await page.setViewportSize({ width: w, height: h })
    await page.goto(url('/'))
    await ready(page)
    await expect(page.locator('html')).not.toHaveClass(/(^|\s)intro(\s|$)/, { timeout: 4000 })
    const b = await page.evaluate(() => {
      const section = document.querySelector('section[aria-labelledby="hero-title"]')!.getBoundingClientRect()
      const frame = document.querySelector('.hero-frame')!.getBoundingClientRect()
      const car = document.querySelector('.hero-car')!.getBoundingClientRect()
      const header = document.querySelector('header')!.getBoundingClientRect()
      return { section, frame, car, header }
    })
    for (const r of [b.frame, b.car]) {
      expect(r.top).toBeGreaterThanOrEqual(Math.max(b.section.top, b.header.bottom) + 12)
      expect(r.left).toBeGreaterThanOrEqual(b.section.left + 12)
      expect(r.right).toBeLessThanOrEqual(b.section.right - 12)
      expect(r.bottom).toBeLessThanOrEqual(b.section.bottom - 12)
    }
    // Desktop: the brand visual is part of the first screen.
    if (w >= 1024) expect(b.frame.bottom).toBeLessThanOrEqual(h + 1)
  })
}

test('signature moment never hides the H1/CTA, ends itself and does not replay internally', async ({ page }) => {
  await page.goto(url('/'))
  await expect(page.locator('h1')).toBeVisible()
  await expect(page.locator(`#main a[href="${TEL}"]`).first()).toBeVisible()
  await ready(page)
  await expect(page.locator('html')).not.toHaveClass(/(^|\s)intro(\s|$)/, { timeout: 4000 })
  await page.getByRole('link', { name: 'Kaikki palvelut yhdellä sivulla' }).click()
  await expect(page).toHaveURL(/\/palvelut$/)
  await page.locator('[data-home-link]').first().click()
  await expect(page.locator('h1')).toBeVisible()
  await expect(page.locator('html')).not.toHaveClass(/(^|\s)intro(\s|$)/)
})

test('service selector: every option keeps the same height (click and keyboard)', async ({ page }) => {
  await page.goto(url('/'))
  await ready(page)
  const tabs = page.locator('[data-service-selector] [role="tab"]')
  const below = page.locator('#tapa-otsikko')
  await tabs.first().scrollIntoViewIfNeeded()
  const y0 = await below.evaluate((el) => el.getBoundingClientRect().top + window.scrollY)
  const n = await tabs.count()
  expect(n).toBe(5)
  for (let i = 0; i < n; i++) {
    await tabs.nth(i).click()
    await expect(tabs.nth(i)).toHaveAttribute('aria-selected', 'true')
    expect(await below.evaluate((el) => el.getBoundingClientRect().top + window.scrollY)).toBe(y0)
  }
  await tabs.nth(n - 1).focus()
  await page.keyboard.press('Home')
  await expect(tabs.first()).toHaveAttribute('aria-selected', 'true')
  await page.keyboard.press('ArrowDown')
  await expect(tabs.nth(1)).toHaveAttribute('aria-selected', 'true')
  expect(await below.evaluate((el) => el.getBoundingClientRect().top + window.scrollY)).toBe(y0)
})

test('service selector: mouse hover previews without selecting and returns on leave', async ({ page, isMobile }) => {
  test.skip(isMobile, 'mouse hover only')
  await page.goto(url('/'))
  await ready(page)
  const tabs = page.locator('[data-service-selector] [role="tab"]')
  await tabs.first().scrollIntoViewIfNeeded()
  await tabs.nth(3).hover()
  await expect(page.locator('[data-service-panel="kelkat"]')).toBeVisible()
  await expect(tabs.nth(3)).toHaveAttribute('aria-selected', 'false')
  await expect(tabs.first()).toHaveAttribute('aria-selected', 'true')
  await page.locator('[data-service-panel="kelkat"] h3').hover()
  await expect(page.locator('[data-service-panel="kelkat"]')).toBeVisible()
  await page.mouse.move(5, 5)
  await expect(page.locator('[data-service-panel="autot"]')).toBeVisible()
  await expect(page.locator('[data-service-panel="kelkat"]')).toBeHidden()
})

test('scroll reveals have no vertical offset and text is visible before they play', async ({ page }) => {
  await page.goto(url('/'))
  await ready(page)
  const offsets = await page.evaluate(() =>
    [...document.querySelectorAll('[data-reveal]')].map((el) => {
      const targets = [el, ...el.querySelectorAll('img')]
      return targets.map((t) => new DOMMatrixReadOnly(getComputedStyle(t).transform === 'none' ? undefined : getComputedStyle(t).transform).m42)
    }),
  )
  for (const list of offsets) for (const y of list) expect(y).toBe(0)
  await expect(page.locator('#arviot-otsikko')).toHaveCSS('opacity', '1')
})

test('reviews show the true Google rating, the source and a link to all reviews', async ({ page }) => {
  await page.goto(url('/'))
  const section = page.locator('section[aria-labelledby="arviot-otsikko"]')
  await expect(section.getByText('17 arvostelua')).toBeVisible()
  await expect(section.getByText('4,0', { exact: true })).toBeVisible()
  await expect(section.getByText('Arvostelut on poimittu sellaisinaan yrityksen Google-profiilista')).toBeVisible()
  await expect(section.locator('a[href*="placeid=ChIJX8KHZZKHm0YRM6CpdV0szc8"]')).toBeVisible()
})

/** Display text whose word letters end up on two lines (Prompt §4 "Word breaks"). */
async function brokenWords(page: Page) {
  return page.evaluate(() => {
    const out: string[] = []
    const els = document.querySelectorAll('h1, h2, h3, .btn, .eyebrow, [role="tab"], nav a, dt')
    for (const el of els) {
      if (!(el as HTMLElement).offsetParent && getComputedStyle(el).position !== 'fixed') continue
      if ((el as HTMLElement).closest('[inert], .invisible, [hidden]')) continue
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT)
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        const text = node.textContent ?? ''
        for (const m of text.matchAll(/[^\s⁠–-]+/g)) {
          const range = document.createRange()
          range.setStart(node, m.index!)
          range.setEnd(node, m.index! + m[0].length)
          const tops = new Set([...range.getClientRects()].filter((r) => r.width > 0).map((r) => Math.round(r.top)))
          if (tops.size > 1) out.push(`${el.tagName.toLowerCase()}: ${m[0]}`)
        }
      }
      const h = el as HTMLElement
      if (h.scrollWidth > h.clientWidth + 1 && /^H[123]$/.test(h.tagName)) out.push(`${h.tagName.toLowerCase()} overflows: ${h.textContent}`)
    }
    return out
  })
}

for (const width of [320, 360, 390, 768, 1024, 1366]) {
  test(`no word in display text is split across lines at ${width} px`, async ({ page }) => {
    test.setTimeout(60_000)
    await page.setViewportSize({ width, height: 900 })
    for (const route of pages) {
      await page.goto(url(route.path))
      await ready(page)
      expect(await brokenWords(page), route.path).toEqual([])
    }
  })
}

test('contact page: the inquiry form is the first content after the page heading', async ({ page }) => {
  await page.goto(url('/yhteystiedot'))
  await ready(page)
  const order = await page.evaluate(() => [...document.querySelectorAll('#main > section')].map((s) => s.id || s.querySelector('h1, h2')?.textContent || ''))
  expect(order[0]).toContain('Soita tai jätä viesti')
  expect(order[1]).toBe('lomake')
})

test('service page CTA preselects the vehicle in the form', async ({ page }) => {
  await page.goto(url('/palvelut/moottorikelkat-ja-monkijat'))
  await ready(page)
  await page.locator('#main section').first().getByRole('link', { name: 'Kysy aikaa tai hinta-arviota' }).click()
  await expect(page).toHaveURL(/yhteystiedot\?ajoneuvo=kelkka#lomake$/)
  await expect(page.locator('form[data-form="inquiry"] input[value="kelkka"]')).toBeChecked()
})

test('inquiry form: validation keeps input, demo submission sends nothing and says so', async ({ page }) => {
  await page.goto(url('/yhteystiedot'))
  await ready(page)
  const origin = new URL(page.url()).origin
  const requests: string[] = []
  page.on('request', (r) => {
    if (new URL(r.url()).origin !== origin) requests.push(r.url())
  })
  const form = page.locator('form[data-form="inquiry"]')
  await form.getByLabel('Merkki, malli ja vuosimalli').fill('Volkswagen Passat 2014')
  await form.locator('button[type="submit"]').click()
  await expect(form.locator('[data-error-summary]')).toBeVisible()
  await expect(form.getByLabel('Merkki, malli ja vuosimalli')).toHaveValue('Volkswagen Passat 2014')
  await form.locator('label', { hasText: 'Henkilöauto' }).click()
  await form.locator('label', { hasText: 'Vika tai korjaus' }).click()
  await form.getByLabel('Kerro lyhyesti, mitä pitäisi tehdä').fill('Vikavalo palaa ja moottori nykii kylmänä.')
  await form.getByLabel('Nimi').fill('Testi Asiakas')
  await form.getByLabel('Puhelinnumero').fill('040 123 4567')
  await form.locator('button[type="submit"]').click()
  await expect(form.locator('[data-form-status]')).toContainText('Demoversio – viestiä ei lähetetty.')
  expect(requests).toEqual([])
})

test('live open status is rendered in the browser next to the hours', async ({ page }) => {
  await page.goto(url('/yhteystiedot'))
  await ready(page)
  await expect(page.locator('[data-open-status]').first()).toHaveText(/^(Auki nyt – suljemme klo 16|Suljettu nyt – avaamme (tänään|huomenna|maanantaina) klo 8)$/)
})

test('map loads only on request and points to the verified address; directions link is present', async ({ page }) => {
  await page.goto(url('/yhteystiedot'))
  await ready(page)
  await expect(page.locator('iframe')).toHaveCount(0)
  await page.getByRole('button', { name: 'Näytä kartta' }).click()
  await expect(page.locator('iframe')).toHaveAttribute('src', /Junnunkuja\+9/)
  await expect(page.locator('a[href*="google.com/maps/dir/"]').first()).toBeVisible()
})

test('no link, image or file reference points to the old website', () => {
  const dist = path.resolve('dist')
  const files: string[] = []
  const walk = (dir: string) => {
    for (const f of readdirSync(dir)) {
      const p = path.join(dir, f)
      if (statSync(p).isDirectory()) walk(p)
      else if (/\.(html|js|css|json|xml|txt|svg)$/.test(f)) files.push(p)
    }
  }
  walk(dist)
  for (const f of files) expect(readFileSync(f, 'utf8'), f).not.toContain('autokorjaamomerenniemi.fi')
})
