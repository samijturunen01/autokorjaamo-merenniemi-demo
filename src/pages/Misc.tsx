import { Link } from 'react-router'
import { Mark } from '../components/brand'
import { PageHead } from '../components/PageHead'
import { Arrow, CallButton } from '../components/ui'
import { PrivacyNotice, usePrivacyNotice } from '../core/privacy/PrivacyNotice'
import { forms } from '../forms'
import { services } from '../data/services'

const allForms = Object.values(forms)
const fieldNames = ['ajoneuvon tyyppi', 'asia', 'ajoneuvon merkki, malli ja vuosimalli', 'kuvaus', 'nimi', 'puhelinnumero', 'sähköposti (vapaaehtoinen)']

export function Privacy() {
  const notice = usePrivacyNotice(allForms, fieldNames)
  return (
    <>
      <PageHead crumbs={[{ to: '/tietosuojaseloste', label: 'Tietosuojaseloste' }]} eyebrow="Tietosuoja" title={notice.title} />
      <section className="py-14 sm:py-20">
        <div className="wrap">
          <PrivacyNotice
            forms={allForms}
            fieldNames={fieldNames}
            className="max-w-3xl space-y-4 text-[1.08rem] text-ink"
            headingClassName="mt-10 font-display text-[1.6rem] font-extrabold italic [font-stretch:110%] text-ink"
            listClassName="speed-list space-y-1.5"
            linkClassName="text-link"
          />
        </div>
      </section>
    </>
  )
}

export function NotFound() {
  return (
    <section aria-labelledby="nf-otsikko" className="relative overflow-hidden bg-paper py-16 sm:py-24">
      <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center">
        <div>
          <p className="eyebrow text-graphite">Virhe 404</p>
          <h1 id="nf-otsikko" className="mt-4 text-[clamp(2.2rem,1.4rem+3.6vw,4.4rem)] text-ink">
            Tämä tie päättyi – sivua ei löytynyt
          </h1>
          <span className="speed-rule mt-6" aria-hidden="true" />
          <p className="mt-7 max-w-xl text-[1.15rem] text-steel">Osoite voi olla vanhentunut tai kirjoitettu väärin. Palaa etusivulle, katso palvelut tai soita suoraan korjaamolle.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/" className="btn btn-ink">
              <span>Etusivulle</span>
              <Arrow />
            </Link>
            <CallButton location="404" />
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2">
            {services
              .filter((s) => s.slug)
              .map((s) => (
                <li key={s.id}>
                  <Link to={`/palvelut/${s.slug}`} className="text-link font-semibold text-ink">
                    {s.name}
                  </Link>
                </li>
              ))}
          </ul>
        </div>
        <Mark className="mx-auto h-auto w-full max-w-[24rem] opacity-90" />
      </div>
    </section>
  )
}
