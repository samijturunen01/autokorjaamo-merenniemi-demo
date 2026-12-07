# PROJECT STATUS – Autokorjaamo Merenniemi

_Keep this file current at every milestone (Master Prompt §20). A new session must be able to
continue from this file alone._

| | |
|---|---|
| Target company | Autokorjaamo Merenniemi (Merenniemi Oy, 2425262-4), Junnunkuja 9, 80260 Joensuu |
| Original website | https://autokorjaamomerenniemi.fi/ (one page) |
| Package | apollo |
| Languages | fi |
| Mode | demo |
| Repository | https://github.com/samijturunen01/autokorjaamo-merenniemi-demo |
| Live demo | https://samijturunen01.github.io/autokorjaamo-merenniemi-demo/ |
| Starter | Hades Design Technical Starter v2.4.1 (`package.json` → `hadesStarter`), initialised 2026-12-07 |

## Project-specific requirements and user instructions

- "Read C:\VERKKOSIVUT\Prompt.md and follow its instructions. Target website: https://autokorjaamomerenniemi.fi/. Build the Apollo package." (7.12.2026)

## Conversion strategy

Primary goal: phone call (the company: "Parhaiten tavoitat soittamalla!"; Google: ajanvarausta suositellaan). Secondary: short inquiry form (vehicle + matter, preselected from service pages), directions, service pages. Details: docs/CONVERSION_STRATEGY.md.

## Brand kit

- **Logo colours** (measured with `npm run brand:colors` from `source-assets/original/website/merenniemi-logo-c.png`): red **#ED4537** (AUTOKORJAAMO, car, underline), graphite **#4D5356** (MERENNIEMI, swoosh head), silver **#AFB2B4** (swoosh tail). The Facebook JPEG of the same logo reads #EE090A / #2A2A28 (compressed, saturated); the website PNG values are used.
- **Colour tokens** (`src/styles/index.css`): `red` #ed4537 (logo); `red-strong` #d9382a (derived, button fill, white text 4.6:1); `red-ink` #c2301f (derived, red text on light 5.6:1); `red-glow` #f0675b (derived, red text on night 4.8:1); `graphite` #4d5356 (logo); `ink` #1e2325, `steel` #5c6366, `night` #23282b, `night-2` (graphite darkened); `silver` #afb2b4 (logo); `line` #d9dcdd, `mist` #e6e8e9, `paper` #f3f4f4 (silver tints). Functional green #2f9e5b only for the "Auki nyt" dot. Light base – the logo is designed for a white background; dark night bands for contrast (brand strip, approach, CTA, footer).
- **Fonts:** Saira Variable italic, weight 750–800, width 112 % (wide, squared, italic sans – echoes the extended italic techno wordmark MERENNIEMI and the heavy italic AUTOKORJAAMO); narrowed to 96 % on phones so Finnish compounds never break. Body: Barlow 400/600 (squarish grotesk, automotive, good Finnish).
- **Motifs:** (1) the red **speed line** with a slanted left end (the logo's underline) – eyebrows, rules under headings, bullets, active nav, review cards, CTA band top edge; (2) the **12° italic slant** of the wordmark – parallelogram button plates, hero paper plate; (3) the **swoosh arc** – page-head background arcs, and the hero layer that sweeps in.
- **Brand in the wild:** no photos of premises, vehicles or workwear exist online (Google: Street View only; Facebook: logo only).
- **Voice:** relaxed, warm, a little humorous ("Sen verran syvällä autojen sielunelämässä ollaan…", "Ystävälliseksikin ovat palveluamme kehuneet"); the company says **"me/meillä"**, uses passive forms ("Meillä palvellaan…") and addresses the customer indirectly; slogan **"Palveleva autokorjaamo Joensuussa"** kept as the H1.

## Creative direction

- **Concept:** "Ratakaarre" – the logo's car, swoosh and speed line as a calm, sporty workshop identity: white base, graphite night bands, red only where it matters (CTA, speed lines, the word "autokorjaamo").
- **Hero composition** (§4): material inventory – 0 authentic photos (logo only); 9 licensed stock photos 2400 px. Candidates: (A) full-bleed stock workshop photo with text – rejected: stock in the first screen would look like the company's premises and prove nothing; (B) text left / stock photo right – rejected for the same reason; (C) **brand-led: H1 + CTAs left, the logo's car and swoosh enlarged on a slanted paper plate right** – chosen: strongest authentic material is the logo itself. Phones: text and CTAs first, the plate below (decorative). The plate and car are inside the hero at all tested sizes (test in `tests/site/merenniemi.spec.ts`).
- **Signature moment** (≈1.4 s, `html.intro`): the car rolls in from the left behind a red and silver streak, the swoosh layer wipes down beside it, the speed lines draw. Decorative only; ends with `endIntro()`.
- **Motion:** photos settle in their frame and regain colour; speed rules draw; no vertical text motion.
- **Selector:** five vehicles/services (tab pattern, equal height, mouse-hover preview).

## Current phase

Phase 13–14: deployed; handover.

## Completed

- Research (website, Google Business Profile, Facebook, YTJ), docs/CONTENT_SOURCES.md
- Logo traced to SVG (3 colour layers; mark split for the hero), favicon, OG image, theme colour
- Pages: Etusivu, Palvelut (+ in-page jump links), 4 service pages, Yritys, Yhteystiedot (form first, map, hours, FAQ), Tietosuojaseloste, 404
- Live open status (Europe/Helsinki) with unit tests; inquiry form (demo) with preselection; Google reviews section with true rating
- Customer report MD + PDF (visual QA done, 6 pages), strategy, measurement, provenance, image list

## Remaining / production

Customer confirmations (CONTENT_SOURCES.md → "Conflicts"), own photos, email/recipient, Apps Script + Turnstile (`npm run turnstile -- create`), privacy retention + approval, refresh reviews, domain/DNS, analytics with consent.

## Design decisions

- Reviews shown although 4 of 17 are 1-star: average 4,0 and 13/17 positive; true rating + link to all reviews next to the quotes.
- Stock photos are always labelled "Kuvituskuva"; the Envato image of the old site is not reused (licence not ours).
- "Henkilökohtaisesti" replaced by "Joustavasti" in Yritys values so the word never overflows a column.

## Known issues

- None open. Facebook profile is a personal-type profile – linked as the company's own channel.

## Asset permissions

Company logo: authorised (Prompt §8). Stock: Pexels licence. Brand logos: identification only (VW group experience verified). See docs/ASSET_PROVENANCE.md.

## Testing status

7.12.2026: `npm run validate` passed – lint, typecheck, 148 unit tests (1 skipped), build (9 routes + 404), check-dist 0 errors / 0 warnings, check-secrets clean, Playwright 160 passed (desktop, mobile, production-preview; incl. customer tests: hero frame at 7 viewports, word breaks at 320–1366 px, selector height/hover, demo form, open status, map). `verify:deploy` OK. GitHub Actions CI + Deploy green. Live smoke test: all routes 200, unknown URL 404, noindex, no console errors, form preselection works. Customer report PDF: 6 pages, automatic checks passed, every page inspected.

## Deployment status

Deployed 7.12.2026 via GitHub Actions (Pages source: GitHub Actions, `DEPLOY_ENABLED=true`). The old site's third-party stock images were purged from the repository history (force-push right after creation).

## Next recommended action

Present the demo and the PDF report to the customer; collect the confirmations and photos.
