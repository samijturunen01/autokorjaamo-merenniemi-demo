import { Link } from 'react-router'
import { CtaBand } from '../components/CtaBand'
import { Faq } from '../components/Faq'
import { PageHead } from '../components/PageHead'
import { SectionLink } from '../core/routing/links'
import { AskLink, Arrow, SectionHead, StockPhoto } from '../components/ui'
import { generalFaq, services } from '../data/services'

export function Services() {
  return (
    <>
      <PageHead crumbs={[{ to: '/palvelut', label: 'Palvelut' }]} eyebrow="Palvelut" title="Autot, moottoripyörät, mopot, kelkat ja mönkijät">
        <p>Henkilöautojen huollot ja korjaukset kaikille merkeille, erityisen pitkä kokemus VW-konsernin merkeistä – ja autojen lisäksi muutkin moottoriajoneuvot. Myös rengastyöt hoituvat meillä.</p>
        <nav aria-label="Palvelut tällä sivulla" className="mt-8">
          <ul className="flex flex-wrap gap-2.5">
            {services.map((s) => (
              <li key={s.id}>
                <SectionLink to={`/palvelut#${s.id}`} className="inline-flex min-h-11 items-center rounded-[0.25rem] border-2 border-line bg-white px-4 font-semibold text-ink transition-colors hover:border-ink">
                  {s.name}
                </SectionLink>
              </li>
            ))}
          </ul>
        </nav>
      </PageHead>

      <div className="divide-y divide-line">
        {services.map((s, i) => {
          const headingId = `palvelu-${s.id}`
          return (
            <section key={s.id} id={s.id} aria-labelledby={headingId} className="scroll-mt-[var(--header-offset)] py-14 sm:py-20">
              <div className="wrap grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
                <StockPhoto
                  name={s.image}
                  alt={s.imageAlt}
                  sizes="(min-width: 1280px) 590px, (min-width: 1024px) 46vw, calc(100vw - 2.5rem)"
                  className={`aspect-[16/10] ${i % 2 ? 'lg:order-2' : ''}`}
                  priority={i === 0}
                  reveal={i !== 0}
                />
                <div>
                  <SectionHead id={headingId} eyebrow={String(i + 1).padStart(2, '0')} title={s.title} size="md">
                    <p>{s.summary}</p>
                  </SectionHead>
                  <ul className="speed-list mt-6 grid gap-x-8 gap-y-1.5 font-semibold sm:grid-cols-2">
                    {s.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap gap-3">
                    {s.slug ? (
                      <Link to={`/palvelut/${s.slug}`} className="btn btn-ink">
                        <span>{s.cta}: lue lisää</span>
                        <Arrow />
                      </Link>
                    ) : null}
                    <AskLink location={`services_${s.id}`} query={s.formQuery} className={s.slug ? 'btn btn-line' : 'btn btn-ink'}>
                      {s.id === 'renkaat' ? 'Kysy rengastöistä' : 'Kysy aikaa tai hinta-arviota'}
                    </AskLink>
                  </div>
                </div>
              </div>
            </section>
          )
        })}
      </div>

      <section aria-labelledby="ukk-otsikko" className="border-t border-line bg-paper py-16 sm:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <SectionHead id="ukk-otsikko" eyebrow="Kysyttyä" title="Usein kysyttyä" />
          <Faq items={generalFaq} />
        </div>
      </section>

      <CtaBand id="cta-otsikko" location="services_cta" title="Soita, niin sovitaan aika">
        <p>Kerro ajoneuvo ja mitä sille pitäisi tehdä. Jos et ehdi soittaa, jätä yhteydenottopyyntö lomakkeella.</p>
      </CtaBand>
    </>
  )
}
