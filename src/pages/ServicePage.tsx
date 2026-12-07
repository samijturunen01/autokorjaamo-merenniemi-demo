import type { ComponentType, ReactNode } from 'react'
import { Link } from 'react-router'
import { BrandLogo, brandKeys } from '../components/brand'
import { CtaBand } from '../components/CtaBand'
import { Faq } from '../components/Faq'
import { PageHead } from '../components/PageHead'
import { AskLink, Arrow, CallButton, SectionHead, Stars, StockPhoto } from '../components/ui'
import type { ImageName } from '../core/media/ResponsiveImage'
import { reviews } from '../data/company'
import { generalFaq, servicePagesList, services, type Faq as FaqItem, type Service } from '../data/services'

interface Detail {
  lead: ReactNode
  /** What the customer gets – headed blocks. */
  blocks: ReadonlyArray<{ title: string; text: string }>
  second?: { name: ImageName; alt: string }
  review: number
  faq: readonly FaqItem[]
  brands?: boolean
}

const faq = (...questions: string[]) => generalFaq.filter((f) => questions.some((q) => f.question.startsWith(q)))

const details: Record<string, Detail> = {
  autot: {
    lead: 'Auto tarvitsee huollon, vikavalo palaa tai jokin ei tunnu oikealta? Tuo se meille. Huollamme ja korjaamme kaikkia merkkejä, ja meillä vika etsitään ennen kuin osia vaihdetaan.',
    blocks: [
      { title: 'Huollot', text: 'Henkilöautojen huollot kaikille merkeille. Kerro ajanvarauksen yhteydessä auton merkki, malli ja mitä huollossa halutaan tehdä, niin saat hinta-arvion.' },
      { title: 'Korjaukset', text: 'Meillä korjaaminen ei tarkoita pelkkää varaosien vaihtamista: pyrimme aina etsimään vian ja korjaamaan sen. Silloin rahaa ei mene osiin, joita auto ei tarvinnut.' },
      { title: 'Vanhemmat autot', text: 'Myös vanhempien autojen huollot ja korjaukset hoituvat meillä. Vanhempi auto ei ole meille ongelma, vaan tuttu asiakas.' },
      { title: 'Rengastyöt', text: 'Rengastyöt hoituvat samassa paikassa. Sovi aika puhelimessa ja kerro samalla, jos autossa on muutakin katsottavaa.' },
    ],
    second: { name: 'stock-renkaat', alt: 'Rengas vaihtokoneessa korjaamolla (kuvituskuva)' },
    review: 0,
    faq: faq('Huollatteko', 'Korjaatteko', 'Paljonko', 'Miten varaan'),
    brands: true,
  },
  vw: {
    lead: 'Volkswagen, Audi, Škoda tai Seat? Konsernin autot ovat meille erityisen tuttuja. Ammattitaitoa on kartutettu yli 20 vuoden ajan sekä pienemmissä korjaamoissa että merkkihuollossa – niin töissä kuin vapaa-ajalla.',
    blocks: [
      { title: 'Huollot ja korjaukset', text: 'Huollamme ja korjaamme VW-konsernin henkilöautot – samoin kuin kaikki muutkin merkit. Kerro auton malli ja vuosimalli, niin saat hinta-arvion.' },
      { title: 'Vianetsintä', text: 'Meillä vika etsitään ja korjataan, eikä osia vaihdeta arvailemalla. Pitkä kokemus samoista merkeistä auttaa tunnistamaan, mistä oire tulee.' },
      { title: 'Myös vanhemmat mallit', text: 'Uudempi Golf tai vanhempi Passat – myös vanhempien autojen huollot ja korjaukset hoituvat meillä.' },
    ],
    second: { name: 'stock-golf-mk2', alt: 'Vanha valkoinen Volkswagen Golf järven rannalla (kuvituskuva)' },
    review: 1,
    faq: faq('Huollatteko', 'Korjaatteko', 'Paljonko', 'Miten varaan'),
    brands: true,
  },
  moto: {
    lead: 'Autojen lisäksi meillä ymmärretään muidenkin moottoriajoneuvojen päälle. Moottoripyörät ja mopot huolletaan ja korjataan Junnunkujalla samalla otteella kuin autot.',
    blocks: [
      { title: 'Moottoripyörät', text: 'Moottoripyörien huollot ja korjaukset. Kerro merkki, malli ja mitä pyörälle pitäisi tehdä, niin saat hinta-arvion.' },
      { title: 'Mopot', text: 'Mopojen huollot ja korjaukset – myös silloin, kun mopo ei vain lähde käyntiin ja syy pitää etsiä.' },
      { title: 'Hyvissä ajoin ennen kautta', text: 'Kun sovit huollon hyvissä ajoin ennen ajokautta, pyörä on kunnossa, kun ajokeli alkaa.' },
    ],
    second: { name: 'stock-mopo', alt: 'Skootteri huoltotasolla korjaamossa (kuvituskuva)' },
    review: 2,
    faq: faq('Mitä muita', 'Paljonko', 'Miten varaan'),
  },
  kelkat: {
    lead: 'Moottorikelkka ja mönkijä ovat Pohjois-Karjalassa monelle yhtä tärkeitä kuin auto. Huollamme ja korjaamme ne Joensuussa, jotta ne lähtevät käyntiin silloin kun niitä tarvitaan.',
    blocks: [
      { title: 'Moottorikelkat', text: 'Moottorikelkkojen huollot ja korjaukset. Kerro merkki, malli ja oire, niin saat hinta-arvion.' },
      { title: 'Mönkijät', text: 'Mönkijöiden huollot ja korjaukset – työkoneena tai harrastuksessa käytettäville.' },
      { title: 'Ennen kautta', text: 'Huolto kannattaa sopia hyvissä ajoin ennen lumia tai metsäkautta, jolloin kelkka tai mönkijä on valmis, kun sitä tarvitaan.' },
    ],
    second: { name: 'stock-moottorikelkka', alt: 'Moottorikelkka lumisella pellolla (kuvituskuva)' },
    review: 3,
    faq: faq('Mitä muita', 'Paljonko', 'Miten varaan'),
  },
}

function ServicePage({ service }: { service: Service }) {
  const d = details[service.id]
  const r = reviews[d.review]
  const others = servicePagesList.filter((s) => s.id !== service.id)
  return (
    <>
      <PageHead crumbs={[{ to: '/palvelut', label: 'Palvelut' }, { to: `/palvelut/${service.slug}`, label: service.name }]} eyebrow={service.name} title={service.title}>
        <p>{d.lead}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <CallButton location={`service_${service.id}`} />
          <AskLink location={`service_${service.id}`} query={service.formQuery} />
        </div>
      </PageHead>

      <section aria-labelledby="mita-otsikko" className="py-16 sm:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-16">
          <div className="space-y-5">
            <StockPhoto name={service.image} alt={service.imageAlt} sizes="(min-width: 1280px) 560px, (min-width: 1024px) 44vw, calc(100vw - 2.5rem)" className="aspect-[4/3]" priority reveal={false} />
            {d.second ? <StockPhoto name={d.second.name} alt={d.second.alt} sizes="(min-width: 1280px) 560px, (min-width: 1024px) 44vw, calc(100vw - 2.5rem)" className="aspect-[16/9]" /> : null}
          </div>
          <div>
            <SectionHead id="mita-otsikko" eyebrow="Mitä teemme" title={`${service.name} Joensuussa`} />
            <div className="mt-10 divide-y divide-line border-y border-line">
              {d.blocks.map((b) => (
                <div key={b.title} className="grid gap-2 py-6 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-6">
                  <h3 className="text-[1.35rem] text-ink">{b.title}</h3>
                  <p className="text-steel">{b.text}</p>
                </div>
              ))}
            </div>
            {d.brands ? (
              <div className="mt-10">
                <p className="eyebrow text-graphite">Erityisen pitkä kokemus</p>
                <ul className="mt-5 flex flex-wrap items-center gap-x-10 gap-y-5 text-ink" aria-label="VW-konsernin merkit">
                  {brandKeys.map((b) => (
                    <li key={b}>
                      <BrandLogo brand={b} />
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            <figure className="mt-12 rounded-[0.25rem] bg-paper p-7">
              <Stars count={r.stars} />
              <blockquote className="mt-3 text-[1.18rem] leading-relaxed text-ink">”{r.text}”</blockquote>
              <figcaption className="mt-3 text-[0.95rem] text-steel">
                <span className="font-semibold text-ink">{r.name}</span> · Google-arvostelu, poimittu sellaisinaan yrityksen Google-profiilista
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section aria-labelledby="ukk-otsikko" className="border-t border-line bg-paper py-16 sm:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <SectionHead id="ukk-otsikko" eyebrow="Kysyttyä" title="Ennen kuin soitat" />
          <Faq items={d.faq} />
        </div>
      </section>

      <section aria-labelledby="muut-otsikko" className="py-14 sm:py-20">
        <div className="wrap">
          <h2 id="muut-otsikko" className="text-[1.8rem] text-ink">
            Muut palvelut
          </h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-3">
            {others.map((s) => (
              <li key={s.id}>
                <Link to={`/palvelut/${s.slug}`} className="group flex min-h-16 items-center justify-between gap-4 rounded-[0.25rem] border-2 border-line px-5 py-4 font-display text-[1.15rem] font-bold text-ink italic transition-colors hover:border-ink">
                  {s.name}
                  <Arrow />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand id="cta-otsikko" location={`service_${service.id}_cta`} query={service.formQuery} title="Soita ja sovi aika">
        <p>Ajanvarausta suositellaan. Kerro puhelimessa ajoneuvo ja mitä sille pitäisi tehdä.</p>
      </CtaBand>
    </>
  )
}

/** Route id → page component for every service with its own page. */
export const servicePages: Record<string, ComponentType> = Object.fromEntries(
  services
    .filter((s) => s.slug)
    .map((s) => {
      const Page = () => <ServicePage service={s} />
      Page.displayName = `ServicePage_${s.id}`
      return [`service-${s.id}`, Page]
    }),
)
