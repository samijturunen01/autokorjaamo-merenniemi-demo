import { CtaBand } from '../components/CtaBand'
import { Mark } from '../components/brand'
import { PageHead } from '../components/PageHead'
import { Reviews } from '../components/Reviews'
import { SectionHead } from '../components/ui'
import { site } from '../core/runtime'
import { company } from '../data/company'

const values = [
  { title: 'Vika etsitään', text: 'Meillä korjaaminen ei tarkoita pelkkää varaosien vaihtamista, vaan pyrimme aina etsimään vian ja korjaamaan sen.' },
  { title: 'Joustavasti', text: 'Meillä palvellaan henkilökohtaisesti ja joustavasti. Ystävälliseksikin ovat palveluamme kehuneet.' },
  { title: 'Laaja osaaminen', text: 'Kaikki automerkit, erityisesti VW-konserni – ja autojen lisäksi moottoripyörät, mopot, moottorikelkat ja mönkijät.' },
]

export function Company() {
  return (
    <>
      <PageHead crumbs={[{ to: '/yritys', label: 'Yritys' }]} eyebrow="Yritys" title="Yli 20 vuotta autojen sielunelämässä">
        <p>Autokorjaamo Merenniemi on joensuulainen autokorjaamo Junnunkujalla. Ammattitaitoa on kartutettu yli 20 vuoden ajan sekä pienemmissä korjaamoissa että merkkihuollossa, niin töissä kuin vapaa-ajalla.</p>
      </PageHead>

      <section aria-labelledby="tarina-otsikko" className="py-16 sm:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center lg:gap-16">
          <div>
            <SectionHead id="tarina-otsikko" eyebrow="Meidän tapamme" title="Syvällä autojen sielunelämässä">
              <p>
                Sen verran syvällä autojen sielunelämässä ollaan, että meillä korjaaminen ei tarkoita pelkkää varaosien vaihtamista, vaan pyrimme aina etsimään vian ja korjaamaan sen. Meillä palvellaan
                henkilökohtaisesti ja joustavasti.
              </p>
              <p className="mt-4">
                Huollamme ja korjaamme kaikkia merkkejä. Erityisen pitkä kokemus meillä on VW-konsernin merkeistä: Volkswagen, Audi, Škoda ja Seat. Autojen lisäksi meillä ymmärretään muidenkin moottoriajoneuvojen
                päälle – meillä voi korjauttaa ja huoltaa myös moottoripyörät, mopot, moottorikelkat ja mönkijät. Myös rengastyöt hoituvat meillä.
              </p>
            </SectionHead>
          </div>
          <div className="relative overflow-hidden rounded-[0.25rem] bg-paper p-8 sm:p-12">
            <Mark className="relative mx-auto h-auto w-full max-w-[22rem]" />
            <span aria-hidden="true" className="speed-rule mx-auto mt-6 w-[80%]!" data-reveal="rule" />
            <dl className="mt-10 grid gap-5 text-[1rem]">
              <div className="flex justify-between gap-6 border-b border-line pb-3">
                <dt className="text-steel">Yhteyshenkilö</dt>
                <dd className="font-semibold text-ink">{company.contactPerson}</dd>
              </div>
              <div className="flex justify-between gap-6 border-b border-line pb-3">
                <dt className="text-steel">Osoite</dt>
                <dd className="text-right font-semibold text-ink">
                  {company.street}, {company.postal}
                </dd>
              </div>
              <div className="flex justify-between gap-6 border-b border-line pb-3">
                <dt className="text-steel">Yritys</dt>
                <dd className="font-semibold text-ink">{site.business.legalName}</dd>
              </div>
              <div className="flex justify-between gap-6">
                <dt className="text-steel">Y-tunnus</dt>
                <dd className="font-semibold text-ink">{site.business.businessId}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section aria-labelledby="arvot-otsikko" className="on-dark track-lines bg-night py-16 text-white sm:py-24">
        <div className="wrap">
          <SectionHead id="arvot-otsikko" eyebrow="Mihin voit luottaa" title="Kolme asiaa, jotka eivät muutu" tone="dark" />
          <ul className="mt-12 grid gap-8 md:grid-cols-3">
            {values.map((v, i) => (
              <li key={v.title} className="border-t-2 border-white/15 pt-6">
                <span className="font-display text-[1rem] font-bold text-red-glow italic">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-2 text-[1.7rem]">{v.title}</h3>
                <p className="mt-3 text-white/80">{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>


      <Reviews headingId="arviot-otsikko" title="Mitä asiakkaat sanovat" />

      <CtaBand id="cta-otsikko" location="company_cta" title="Soita, niin katsotaan mikä vaivaa">
        <p>Parhaiten tavoitat meidät soittamalla arkisin klo 8–16.</p>
      </CtaBand>
    </>
  )
}
