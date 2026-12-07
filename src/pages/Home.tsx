import { Link } from 'react-router'
import { BrandRow } from '../components/brand'
import { CtaBand } from '../components/CtaBand'
import { Hero } from '../components/Hero'
import { Reviews } from '../components/Reviews'
import { ServiceSelector } from '../components/ServiceSelector'
import { Arrow, SectionHead, StockPhoto } from '../components/ui'
import { PhoneLink } from '../core/media/links'
import { site } from '../core/runtime'
import { company } from '../data/company'

const steps = [
  { n: '01', title: 'Soita', text: 'Parhaiten tavoitat meidät soittamalla arkisin klo 8–16. Kerro ajoneuvo ja mikä sitä vaivaa – jos et ehdi soittaa, jätä viesti lomakkeella.' },
  { n: '02', title: 'Sovitaan aika', text: 'Ajanvarausta suositellaan, joten sovitaan aika, jolloin ajoneuvon voi tuoda Junnunkujalle.' },
  { n: '03', title: 'Vika etsitään ja korjataan', text: 'Emme vain vaihda osia kokeeksi, vaan etsimme vian ja korjaamme sen. Palvelemme henkilökohtaisesti ja joustavasti.' },
]

export function Home() {
  return (
    <>
      <Hero />

      {/* Brand strip: the verified VW-group experience, with the brands' own logos. */}
      <section aria-labelledby="merkit-otsikko" className="on-dark bg-night text-white">
        <div className="wrap grid gap-6 py-9 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-12">
          <div>
            <h2 id="merkit-otsikko" className="font-display text-[1.35rem] leading-snug text-white sm:text-[1.6rem]">
              Kaikki merkit – erityisen pitkä kokemus VW-konsernista
            </h2>
            <p className="mt-1.5 text-white/75">Huollamme ja korjaamme kaikkia merkkejä. Volkswagen, Audi, Škoda ja Seat ovat meille erityisen tuttuja.</p>
          </div>
          <BrandRow className="text-white" />
        </div>
      </section>

      <section aria-labelledby="palvelut-otsikko" className="py-16 sm:py-24">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHead id="palvelut-otsikko" eyebrow="Palvelut" title="Mikä ajoneuvo tänään?">
              <p>Autojen lisäksi meillä ymmärretään muidenkin moottoriajoneuvojen päälle. Valitse ajoneuvo, niin näet mitä teemme.</p>
            </SectionHead>
            <Link to="/palvelut" className="text-link inline-flex items-center gap-2 font-semibold text-ink">
              Kaikki palvelut yhdellä sivulla
              <Arrow />
            </Link>
          </div>
          <div className="mt-12">
            <ServiceSelector />
          </div>
        </div>
      </section>

      {/* The company's own promise: find the fault, don't just swap parts. */}
      <section aria-labelledby="tapa-otsikko" className="on-dark track-lines relative overflow-hidden bg-night py-16 text-white sm:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center lg:gap-16">
          <div>
            <p className="eyebrow text-silver">Näin me korjaamme</p>
            <h2 id="tapa-otsikko" className="mt-4 text-[clamp(2.1rem,1.3rem+3.4vw,3.8rem)]">
              Korjaaminen ei ole pelkkää <span className="text-red-glow">osien vaihtamista</span>
            </h2>
            <span className="speed-rule mt-6" data-reveal="rule" aria-hidden="true" />
            <blockquote className="mt-8 max-w-2xl border-l-4 border-red pl-6 text-[1.2rem] leading-relaxed text-white/90 sm:text-[1.3rem]">
              ”Sen verran syvällä autojen sielunelämässä ollaan, että meillä korjaaminen ei tarkoita pelkkää varaosien vaihtamista, vaan pyrimme aina etsimään vian ja korjaamaan sen.”
            </blockquote>
            <dl className="mt-10 grid gap-6 sm:grid-cols-3">
              <div>
                <dt className="font-display text-[2.4rem] leading-none font-extrabold text-white italic">20+</dt>
                <dd className="mt-2 text-white/75">vuotta ammattitaitoa pienemmistä korjaamoista ja merkkihuollosta</dd>
              </div>
              <div>
                <dt className="font-display text-[2.4rem] leading-none font-extrabold text-white italic">Kaikki</dt>
                <dd className="mt-2 text-white/75">automerkit – myös vanhemmat autot</dd>
              </div>
              <div>
                <dt className="font-display text-[2.4rem] leading-none font-extrabold text-white italic">VW</dt>
                <dd className="mt-2 text-white/75">konsernin merkeistä erityisen pitkä kokemus</dd>
              </div>
            </dl>
          </div>
          <StockPhoto name="stock-alusta" alt="Mekaanikko tarkastaa auton alustaa nostimella (kuvituskuva)" sizes="(min-width: 1280px) 560px, (min-width: 1024px) 44vw, calc(100vw - 2.5rem)" className="aspect-[4/3]" />
        </div>
      </section>

      <section aria-labelledby="asiointi-otsikko" className="py-16 sm:py-24">
        <div className="wrap">
          <SectionHead id="asiointi-otsikko" eyebrow="Asiointi" title="Kolme askelta korjaamolle" />
          <ol className="mt-12 grid gap-px overflow-hidden rounded-[0.25rem] border border-line bg-line md:grid-cols-3">
            {steps.map((s) => (
              <li key={s.n} className="relative bg-white p-7 sm:p-9">
                <span className="block font-display text-[3.2rem] leading-none font-extrabold text-mist italic before:content-[attr(data-n)]" data-n={s.n} aria-hidden="true" />
                <h3 className="mt-3 text-[1.6rem] text-ink">{s.title}</h3>
                <p className="mt-3 text-steel">{s.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-[1.1rem] text-steel">
            Parhaiten tavoitat soittamalla:{' '}
            <PhoneLink phone={site.business.phone} location="steps" className="text-link font-display text-[1.3rem] font-bold whitespace-nowrap text-ink italic" />
          </p>
        </div>
      </section>

      <Reviews />

      <section aria-labelledby="yritys-otsikko" className="py-16 sm:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-16">
          <StockPhoto name="stock-golf-mk2" alt="Vanha valkoinen Volkswagen Golf järven rannalla (kuvituskuva)" sizes="(min-width: 1280px) 520px, (min-width: 1024px) 42vw, calc(100vw - 2.5rem)" className="aspect-[3/2]" />
          <SectionHead id="yritys-otsikko" eyebrow="Yritys" title="Pieni korjaamo, henkilökohtainen palvelu">
            <p>
              Autokorjaamo Merenniemellä palvellaan henkilökohtaisesti ja joustavasti. Ammattitaitoa on kartutettu yli 20 vuoden ajan sekä pienemmissä korjaamoissa että merkkihuollossa – niin töissä kuin vapaa-ajalla.
              Ystävälliseksikin ovat palveluamme kehuneet.
            </p>
            <p className="mt-6">
              <Link to="/yritys" className="btn btn-line">
                <span>Tutustu yritykseen</span>
                <Arrow />
              </Link>
            </p>
            <p className="mt-4 text-[1rem]">Yhteyshenkilö: {company.contactPerson}</p>
          </SectionHead>
        </div>
      </section>

      <CtaBand id="cta-otsikko" location="home_cta" title="Soita, niin katsotaan mikä vaivaa">
        <p>Kerro ajoneuvo ja oire, niin sovitaan aika. Jos et ehdi soittaa, jätä yhteydenottopyyntö lomakkeella.</p>
      </CtaBand>
    </>
  )
}
