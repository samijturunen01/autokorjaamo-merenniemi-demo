# Content sources – Autokorjaamo Merenniemi

Research date: 7.12.2026. Internal document (the old website's URLs may appear here as sources only).

## Sources checked

| Source | URL | Checked | Notes |
|---|---|---|---|
| Existing website (single page, Sivujetti, "Sivusto: Räikee Oy") | https://autokorjaamomerenniemi.fi/ | 7.12.2026 | Last modified 20.6.2024 (`article:modified_time`). No sitemap, no subpages. |
| Google Business Profile | https://www.google.com/maps/search/Autokorjaamo+Merenniemi+Junnunkuja+9+Joensuu?hl=fi (place id `ChIJX8KHZZKHm0YRM6CpdV0szc8`, CID `0x469b87926587c25f:0xcfcd2c5d75a9a033`) | 7.12.2026 | Preloaded data JSON read as described in Prompt.md §2. |
| Facebook | https://www.facebook.com/autokorjaamo.merenniemi.9/ | 7.12.2026 (Claude in Chrome, signed in) | A personal-type profile ("Lisää kaveri"). Bio: "Autokorjaamo Merenniemi on joensuulainen autokorjaamo", Joensuu. Only two posts: profile and cover photo update 28.10.2020 – both the logo. No services, prices, hours or work photos. |
| Finnish Trade Register / YTJ open data | https://avoindata.prh.fi/opendata-ytj-api/v3/companies?businessId=2425262-4 | 7.12.2026 | See company facts. |
| Instagram | – | 7.12.2026 | No account linked anywhere; none used. |

## Verified company facts

| Fact | Value | Source |
|---|---|---|
| Trade name | Autokorjaamo Merenniemi | Website, Google, Facebook |
| Legal name | **Merenniemi Oy** (auxiliary name "ElliNea consulting") | YTJ |
| Business ID | 2425262-4 (registered 10.11.2011), main line 95312 "Muu moottoriajoneuvojen huolto ja korjaus" | YTJ |
| Address | Junnunkuja 9, 80260 Joensuu | Website, Google, YTJ |
| Phone | 040 552 8058 ("Parhaiten tavoitat soittamalla!") | Website, Google |
| Contact person | Jonne Merenniemi | Website |
| Email | **none published** | – |
| Opening hours | Ma–pe 8–16, la–su suljettu | Google (not on the website) |
| Google category | Autokorjaamo | Google |
| Google attributes | Esteetön pysäköintialue, esteetön sisäänkäynti, mekaanikko, ajanvarausta suositellaan, debit- ja credit-kortit, NFC-mobiilimaksu, Mastercard | Google |
| Google rating | 4,0 / 17 arvostelua (distribution 12×5, 1×4, 0×3, 0×2, 4×1) | Google, 7.12.2026 |
| Website link on Google | none | Google |
| Experience | "ammattitaito, jota on kartutettu yli 20 vuoden ajan sekä pienemmissä korjaamoissa että merkkihuollossa, niin töissä kuin vapaa-ajalla" | Website (2024) |
| Approach | "meillä korjaaminen ei tarkoita pelkkää varaosien vaihtamista, vaan pyrimme aina etsimään vian ja korjaamaan sen. Meillä palvellaan henkilökohtaisesti ja joustavasti. Ystävälliseksikin ovat palveluamme kehuneet." | Website |
| Brands | All makes; "Erityisen pitkä kokemus meillä on VW-konsernin merkeistä: Volkswagen, Audi, Skoda, Seat" | Website |
| Services | Henkilöautojen huollot ja korjaukset; myös vanhempien autojen huollot ja korjaukset; moottoripyörät, mopot, moottorikelkat, mönkijät; rengastyöt | Website |
| Slogan | "Palveleva autokorjaamo Joensuussa" (kept as the H1) | Website |

Not found anywhere (so not shown): prices, certifications, guarantees, founding year of the workshop, staff count, email, booking system, response times.

## Google reviews used on the site (quoted word for word, original Finnish)

Listing checked 7.12.2026. Only 4–5 star reviews whose text supports the company; the true average (4,0) and count (17) are shown next to them with the check date, plus a link to all reviews.

| Shown as | Stars | Text | Google age on 7.12.2026 |
|---|---|---|---|
| Aapo S. | 5 | "Nopea ja hyvä palvelu, hinta-arvio piti paikkansa. Korjasi myös samalla muut pienet jutut. 💪" (line break joined) | 8 kk |
| Toni J. | 5 | "Hyvä Audi ja Vw osaaminen. Myös muut merkit hallussa. Pieni ja edullinen korjaamo." | 4 v |
| Ilkku | 5 | "Mukava asiakaspalvelu ja osaava tekijä" | 1 v |
| Reijo K. | 5 | "Osaava ammattitaitoinen, suosittelen muillekin tuttavilleni." | 6 v |

Not shown: Wilhelmiina V. (4, about referring elsewhere), and three 1-star reviews (Jarkko H. 11 kk, martti t. 1 v, Mikko M. 2 v) criticising price and customer service, and one about part prices not being itemised on the receipt. **Decision:** 4,0 with 13/17 positive is not a weak or mostly negative rating, so the review section is shown with the true rating; the customer should know the recent critical reviews exist (they are one click away). Refresh quotes and rating before production (Google Places API possible later).

## Conflicts and items for the customer to confirm

1. **Company name in the footer:** the old site says "© Autokorjaamo Merenniemi Oy"; the Trade Register name is **Merenniemi Oy** (no registered auxiliary name "Autokorjaamo Merenniemi"). The new site uses Merenniemi Oy as the legal name and Autokorjaamo Merenniemi as the trade name.
2. **Opening hours** ma–pe 8–16 come from Google only; confirm, and tell where holiday hours are announced.
3. **Email address** for the contact page (none published) and the recipient of form messages in production.
4. **"Yli 20 vuotta"** – the website text is from 2024; confirm the figure is still how the company wants to express it.
5. **Rengastyöt** – which vehicles (cars only, or also motorcycles/ATVs) and whether tyre storage is offered (not stated anywhere, so not claimed).
6. **Payment methods and accessibility** come from Google attributes; confirm.
7. **Facebook** is a personal-type profile with no content since 2020; consider a business Page (linking it is optional).
8. Photos: there are no photographs of the workshop, its work or its people – see IMAGE_REPLACEMENT_LIST.md.

## Content to migrate / not migrated

The old site has one page; all of its factual content is migrated (services, brands, approach, contact). Nothing is linked to the old domain.
