import { Link } from 'react-router'
import { Logo } from '../components/brand'
import { DemoNotice } from '../core/demo/DemoNotice'
import { ExternalLink, PhoneLink } from '../core/media/links'
import { PrivacyLink } from '../core/privacy/PrivacyNotice'
import { HomeLink } from '../core/routing/links'
import { site } from '../core/runtime'
import { company, hours } from '../data/company'
import { services } from '../data/services'

const head = 'eyebrow text-silver'

export function Footer() {
  return (
    <footer className="on-dark track-lines bg-night pb-24 text-white/80 lg:pb-0">
      <div className="wrap grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <HomeLink className="inline-block">
            <Logo tone="dark" className="h-auto w-[15rem]" />
          </HomeLink>
          <p className="mt-6 max-w-xs">Palveleva autokorjaamo Joensuussa. Henkilöautojen huollot ja korjaukset kaikille merkeille, moottoripyörät, mopot, kelkat, mönkijät ja rengastyöt.</p>
        </div>
        <div>
          <h2 className={head}>Ota yhteyttä</h2>
          <ul className="mt-4 space-y-2">
            <li>
              <PhoneLink phone={site.business.phone} location="footer" className="text-link font-display text-[1.35rem] font-bold whitespace-nowrap text-white italic" />
            </li>
            <li>Parhaiten tavoitat soittamalla.</li>
            <li>
              <Link to="/yhteystiedot#lomake" className="text-link text-white">
                Yhteydenottolomake
              </Link>
            </li>
            <li>
              <ExternalLink href={company.facebook} className="text-link text-white">
                Facebook
              </ExternalLink>
            </li>
          </ul>
        </div>
        <div>
          <h2 className={head}>Aukioloajat</h2>
          <dl className="mt-4 space-y-1">
            {hours
              .filter((_, i) => i === 0 || i >= 5)
              .map((h, i) => (
                <div key={h.short} className="flex gap-3">
                  <dt className="w-16 font-semibold text-white">{i === 0 ? 'Ma\u2060–\u2060pe' : h.short}</dt>
                  <dd>{h.time}</dd>
                </div>
              ))}
          </dl>
          <p className="mt-4">
            {company.street}
            <br />
            {company.postal}
          </p>
          <ExternalLink href={company.directions} className="text-link mt-2 inline-block text-white">
            Reittiohjeet
          </ExternalLink>
        </div>
        <nav aria-label="Alatunnisteen linkit">
          <h2 className={head}>Palvelut</h2>
          <ul className="mt-4 space-y-2">
            {services.map((s) => (
              <li key={s.id}>
                <Link to={s.slug ? `/palvelut/${s.slug}` : `/palvelut#${s.id}`} className="hover:text-white hover:underline">
                  {s.name}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/yritys" className="hover:text-white hover:underline">
                Yritys
              </Link>
            </li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/15">
        <div className="wrap flex flex-col gap-3 py-6 text-[0.95rem] md:flex-row md:items-center md:justify-between">
          <p>
            © {site.business.legalName} · Y-tunnus {site.business.businessId}
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <PrivacyLink className="underline underline-offset-4 hover:text-white" />
            <DemoNotice className="text-white/80">– Hades Designin konsepti Autokorjaamo Merenniemelle, ei yrityksen virallinen verkkosivusto.</DemoNotice>
          </div>
        </div>
      </div>
    </footer>
  )
}
