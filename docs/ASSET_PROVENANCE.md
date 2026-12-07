# Asset provenance – Autokorjaamo Merenniemi

Checked 7.12.2026. Authorisation for the company's own logo and photos: user authorisation in
Prompt.md §8. Raw Facebook downloads live only in the git-ignored `source-assets/facebook-raw/`;
stock originals only in the git-ignored `source-assets/stock/`.

## Company assets

| Local file | Source | Platform | Description | Used for | Rights |
|---|---|---|---|---|---|
| `source-assets/original/website/merenniemi-logo-c.png` | https://autokorjaamomerenniemi.fi/public/uploads/merenniemi-logo-c.png | Existing website | Logo 872×163, transparent PNG | Colour measurement (`npm run brand:colors`) | Authorised |
| `source-assets/facebook-raw/merenniemi-fb-001.jpg` (raw, not committed) | https://www.facebook.com/photo/?fbid=111533134085343 (profile photo; the cover photo fbid=111530557418934 is the same image) | Company's own Facebook profile, 28.10.2020 | Logo on a black square, 1152×1152 | Shape trace (smoother edges than the website PNG, whose slanted edges are stair-stepped) | Authorised |
| `public/brand/logo.svg`, `logo-white.svg` | traced from the Facebook logo with potrace, three colour layers; colours from the website PNG (#ED4537, #4D5356, #AFB2B4) | – | Full logo; white variant for dark backgrounds (wordmark white, swoosh tail #8D9396) | Header, footer | Authorised |
| `public/brand/mark.svg`, `mark-car.svg`, `mark-swoosh.svg` | same trace, car + swoosh only | – | The logo's symbol, also split into two layers | Hero signature moment, Yritys, 404, favicon | Authorised |
| `public/favicon.svg`, `public/og.jpg` | `npm run brand:assets` from the traced logo / mark | – | Favicon (car mark on white), share image (logo + one line) | Favicon, Open Graph | Authorised |

Not used from the old website (not the company's own photos): `asyrafunk-rktw-2ehrbs1gefy-unsplash-c.jpg` (Unsplash stock, engine bay), `repair-man-fixing-car-in-repair-station-2022-05-17-05-58-23-utc-c.jpg` (Envato Elements stock – licence belongs to the old site's maker), `3d-rendering-brandless-generic-red-car-white-studio-environment-c1.png` (stock 3D render). Reference copies are kept only in the git-ignored `source-assets/stock/old-site/` (not published).

## Third-party brand logos (identification only – Prompt §8 "Other brands' logos")

Connection verified on the old website: "Erityisen pitkä kokemus meillä on VW-konsernin merkeistä". Shown with the text "Erityisen pitkä kokemus" / "Kaikki merkit – erityisen pitkä kokemus VW-konsernista" – never as an authorised dealer or partner.

| Brand | Source | Edits | Use |
|---|---|---|---|
| Volkswagen | https://commons.wikimedia.org/wiki/File:Volkswagen_logo_2019.svg (original in `source-assets/brands/vw.svg`) | Paths extracted into `src/data/brand-logos.generated.json`, fill set to `currentColor` (one neutral colour). No scripts or external references. | Home brand band, Henkilöautot and VW pages |
| Audi | https://commons.wikimedia.org/wiki/File:Audi-Logo_2016.svg | as above; Inkscape metadata removed | as above |
| Škoda | https://commons.wikimedia.org/wiki/File:%C5%A0koda_Auto_2022_text_logo.svg | as above | as above |
| SEAT | https://commons.wikimedia.org/wiki/File:SEAT_Logo_from_2017.svg | as above | as above |

## Illustrative stock (Pexels licence – https://www.pexels.com/license/ – free commercial use, no attribution required)

Labelled "Kuvituskuva" on the site (caption on every frame and in the alt text); never presented as the company's work, people or premises. Processed with `npm run images` (WebP + JPEG fallback in `public/images/`).

| Name | Pexels URL | Subject | Edits | Used on |
|---|---|---|---|---|
| `stock-moottori` | https://www.pexels.com/photo/8478259/ | Mechanic's hands in an engine bay | – | Home selector, Henkilöautot page, Palvelut |
| `stock-golf` | https://www.pexels.com/photo/17110449/ | Red VW Golf with the hood open | **Licence plate of the car in the background blurred** (`photos.config.mjs`) | Home selector, VW page, Palvelut |
| `stock-golf-mk2` | https://www.pexels.com/photo/14056666/ | Old white VW Golf by a lake | **Licence plate blurred**; cropped | Home (Yritys teaser), VW page |
| `stock-moottoripyora` | https://www.pexels.com/photo/3806255/ | Mechanic tightening a motorcycle wheel | – | Home selector, Moottoripyörät page, Palvelut |
| `stock-mopo` | https://www.pexels.com/photo/12741656/ | Scooter on a service lift | – | Moottoripyörät page |
| `stock-moottorikelkka` | https://www.pexels.com/photo/15576521/ | Snowmobile on a snowy field | – | Kelkat page |
| `stock-monkija` | https://www.pexels.com/photo/19552020/ | ATV in a snowy pine forest | cropped | Home selector, Kelkat page, Palvelut |
| `stock-renkaat` | https://www.pexels.com/photo/5260115/ | Tyre on a tyre changer | cropped | Home selector, Henkilöautot page, Palvelut |
| `stock-alusta` | https://www.pexels.com/photo/4489749/ | Mechanic inspecting the underside of a car on a lift | – | Home ("Näin me korjaamme") |

## Not used

- Street View imagery (the only photos on the Google listing) – never used.
- Customer review photos – none exist.
