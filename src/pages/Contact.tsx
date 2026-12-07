import { Clock, MapPin, MessageCircle, Phone } from 'lucide-react'
import type { ReactNode } from 'react'
import { Faq } from '../components/Faq'
import { InquiryForm } from '../components/InquiryForm'
import { OpenStatus } from '../components/OpenStatus'
import { PageHead } from '../components/PageHead'
import { SectionHead } from '../components/ui'
import { track } from '../core/analytics'
import { ClickToLoadEmbed } from '../core/media/ClickToLoadEmbed'
import { ExternalLink, PhoneLink } from '../core/media/links'
import { site } from '../core/runtime'
import { company, hours, hoursSummary } from '../data/company'
import { generalFaq } from '../data/services'

function Channel({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <li className="flex gap-4 border-b border-line py-5 last:border-b-0">
      <span className="grid size-11 flex-none place-items-center rounded-[0.25rem] bg-mist text-red-ink">{icon}</span>
      <div className="min-w-0">
        <h3 className="font-sans text-[0.98rem] font-semibold tracking-normal text-steel not-italic [font-stretch:100%]">{title}</h3>
        <div className="mt-0.5">{children}</div>
      </div>
    </li>
  )
}

export function Contact() {
  return (
    <>
      <PageHead crumbs={[{ to: '/yhteystiedot', label: 'Yhteystiedot' }]} eyebrow="Yhteystiedot" title="Soita tai jätä viesti">
        <p>Parhaiten tavoitat meidät soittamalla. Ajanvarausta suositellaan – jos et ehdi soittaa, kerro asiasi alla olevalla lomakkeella.</p>
        <OpenStatus className="mt-5 text-ink" />
      </PageHead>

      {/* Inquiry form first (Prompt §7) */}
      <section id="lomake" aria-labelledby="lomake-otsikko" className="scroll-mt-[var(--header-offset)] bg-paper py-14 sm:py-20">
        <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)] lg:gap-16">
          <div className="relative rounded-[0.25rem] border border-line bg-white p-6 sm:p-10">
            <span aria-hidden="true" className="absolute top-0 left-6 h-[0.35rem] w-24 bg-red [clip-path:polygon(0.3rem_0,100%_0,100%_100%,0_100%)] sm:left-10" />
            <h2 id="lomake-otsikko" className="text-[clamp(1.9rem,1.4rem+2vw,2.6rem)] text-ink">
              Kysy aikaa tai hinta-arviota
            </h2>
            <p className="mt-3 mb-8 text-steel">Kerro ajoneuvo ja asia, niin otamme yhteyttä.</p>
            <InquiryForm headingId="lomake-otsikko" />
          </div>

          <aside aria-label="Muut yhteystavat">
            <ul>
              <Channel icon={<Phone aria-hidden="true" className="size-5" />} title="Puhelin – parhaiten tavoitat soittamalla">
                <PhoneLink phone={site.business.phone} location="contact" className="text-link font-display text-[1.7rem] font-bold whitespace-nowrap italic" />
                <p className="text-[0.98rem] text-steel">{company.contactPerson}</p>
              </Channel>
              <Channel icon={<Clock aria-hidden="true" className="size-5" />} title="Aukioloajat">
                <p className="font-semibold">{hoursSummary}</p>
                <p className="text-[0.98rem] text-steel">La–su suljettu</p>
              </Channel>
              <Channel icon={<MapPin aria-hidden="true" className="size-5" />} title="Käyntiosoite">
                <p className="font-semibold">
                  {company.street}, {company.postal}
                </p>
                <ExternalLink href={company.directions} onClick={() => track('directions_click', { location: 'contact_aside' })} className="text-link text-[0.98rem]">
                  Katso reittiohjeet
                </ExternalLink>
              </Channel>
              <Channel icon={<MessageCircle aria-hidden="true" className="size-5" />} title="Facebook">
                <ExternalLink href={company.facebook} className="text-link font-semibold">
                  Autokorjaamo Merenniemi
                </ExternalLink>
              </Channel>
            </ul>
          </aside>
        </div>
      </section>

      {/* Hours + map */}
      <section aria-labelledby="aukiolo-otsikko" className="border-t border-line bg-white py-16 sm:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <div>
            <SectionHead id="aukiolo-otsikko" eyebrow="Aukioloajat" title="Milloin olemme paikalla" />
            <OpenStatus className="mt-8 text-ink" />
            <dl className="mt-4 divide-y divide-line border-y border-line text-[1.1rem]">
              {hours.map((h) => (
                <div key={h.label} className="flex justify-between gap-6 py-3">
                  <dt className="font-semibold">{h.label}</dt>
                  <dd className="whitespace-nowrap">{h.time}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-[0.98rem] text-steel">Pyhäpäivinä aukioloajat voivat poiketa. Varmista poikkeusajat soittamalla.</p>
            <div className="mt-10">
              <h3 className="text-[1.6rem] text-ink">Yritystiedot</h3>
              <p className="mt-3">
                {site.business.legalName} (Autokorjaamo Merenniemi)
                <br />
                {company.street}, {company.postal}
                <br />
                Y-tunnus {site.business.businessId}
              </p>
              <p className="mt-3 text-[0.98rem] text-steel">Maksukortit, luottokortit ja lähimaksu puhelimella käyvät. Esteetön sisäänkäynti ja pysäköinti.</p>
            </div>
          </div>
          <div>
            <ClickToLoadEmbed
              title="Kartta: Autokorjaamo Merenniemi, Junnunkuja 9, Joensuu"
              src={company.mapEmbed}
              buttonLabel="Näytä kartta"
              className="relative grid aspect-[4/3] place-items-center overflow-hidden rounded-[0.25rem] bg-night text-white sm:aspect-[16/10]"
              frameClassName="absolute inset-0 h-full w-full border-0"
              buttonClassName="btn btn-white relative z-10 mt-4"
            >
              <div className="track-lines absolute inset-0" aria-hidden="true" />
              <div className="relative z-10 px-6 text-center">
                <MapPin aria-hidden="true" className="mx-auto size-9 text-red-glow" />
                <p className="mt-3 font-display text-[1.6rem] font-bold italic">{company.street}, Joensuu</p>
                <p className="mt-2 max-w-sm text-white/80">Kartta ladataan Google Mapsista vasta, kun avaat sen.</p>
              </div>
            </ClickToLoadEmbed>
            <div className="mt-5 flex flex-wrap gap-3">
              <ExternalLink href={company.directions} onClick={() => track('directions_click', { location: 'contact' })} className="btn btn-ink">
                <MapPin aria-hidden="true" className="size-5" />
                <span>Katso reittiohjeet</span>
              </ExternalLink>
              <ExternalLink href={company.google} className="btn btn-line">
                Avaa Google Mapsissa
              </ExternalLink>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="ukk-otsikko" className="border-t border-line bg-paper py-16 sm:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <SectionHead id="ukk-otsikko" eyebrow="Kysyttyä" title="Ennen kuin tulet" />
          <Faq items={generalFaq} />
        </div>
      </section>
    </>
  )
}
