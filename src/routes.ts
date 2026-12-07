/**
 * Autokorjaamo Merenniemi – route registry (Apollo). Pure data: Playwright and Node load this file
 * too (registry-purity.test.ts).
 */
import { site } from '../site.config'
import { defineRoutes, type RouteDef } from './core/routing/routes'
import { faqJsonLd, serviceJsonLd } from './core/seo/jsonld'
import { generalFaq, servicePagesList } from './data/services'

const descriptions: Record<string, string> = {
  'autohuolto-ja-korjaus':
    'Henkilöautojen huollot ja korjaukset kaikille merkeille Joensuussa – myös vanhemmat autot. Vika etsitään, ei vain vaihdeta osia. Soita 040 552 8058.',
  'vw-audi-skoda-seat':
    'Volkswagen-, Audi-, Škoda- ja Seat-huolto ja korjaus Joensuussa. Autokorjaamo Merenniemellä on erityisen pitkä kokemus VW-konsernin merkeistä.',
  'moottoripyorat-ja-mopot':
    'Moottoripyörien ja mopojen huollot ja korjaukset Joensuussa, Junnunkuja 9. Autokorjaamo Merenniemi – soita ja sovi aika: 040 552 8058.',
  'moottorikelkat-ja-monkijat':
    'Moottorikelkkojen ja mönkijöiden huollot ja korjaukset Joensuussa. Autokorjaamo Merenniemi, Junnunkuja 9 – soita ja sovi aika: 040 552 8058.',
}

const titles: Record<string, string> = {
  'autohuolto-ja-korjaus': 'Autohuolto ja autokorjaus Joensuussa – kaikki merkit',
  'vw-audi-skoda-seat': 'VW-, Audi-, Škoda- ja Seat-huolto Joensuussa',
  'moottoripyorat-ja-mopot': 'Moottoripyörien ja mopojen huolto ja korjaus Joensuussa',
  'moottorikelkat-ja-monkijat': 'Moottorikelkkojen ja mönkijöiden huolto ja korjaus Joensuussa',
}

const serviceRoutes: RouteDef[] = servicePagesList.map((s) => ({
  id: `service-${s.id}`,
  path: `/palvelut/${s.slug}`,
  title: titles[s.slug],
  breadcrumbLabel: s.name,
  description: descriptions[s.slug],
  jsonLd: ({ url, siteUrl }) => [serviceJsonLd({ name: s.title, description: s.summary, url, siteUrl, areaServed: site.business.areaServed })],
}))

export const routes = defineRoutes(
  [
    {
      id: 'home',
      path: '/',
      title: 'Palveleva autokorjaamo Joensuussa',
      description:
        'Autokorjaamo Merenniemi, Junnunkuja 9, Joensuu: henkilöautojen huollot ja korjaukset kaikille merkeille, VW-konsernin erikoisosaaminen, moottoripyörät, mopot, kelkat ja mönkijät.',
      nav: { label: 'Etusivu', order: 0 },
    },
    {
      id: 'services',
      path: '/palvelut',
      title: 'Palvelut – autot, moottoripyörät, mopot, kelkat ja mönkijät',
      description:
        'Autokorjaamo Merenniemen palvelut Joensuussa: henkilöautojen huollot ja korjaukset, VW-konsernin merkit, moottoripyörät, mopot, moottorikelkat, mönkijät ja rengastyöt.',
      nav: { label: 'Palvelut', order: 10 },
      sections: [{ id: 'renkaat', label: 'Rengastyöt' }],
    },
    ...serviceRoutes,
    {
      id: 'company',
      path: '/yritys',
      title: 'Yritys – yli 20 vuotta autojen sielunelämässä',
      description:
        'Autokorjaamo Merenniemi on joensuulainen korjaamo, jonka ammattitaitoa on kartutettu yli 20 vuotta pienemmissä korjaamoissa ja merkkihuollossa. Palvelu on henkilökohtaista.',
      nav: { label: 'Yritys', order: 20 },
    },
    {
      id: 'contact',
      path: '/yhteystiedot',
      title: 'Yhteystiedot ja ajanvaraus',
      description:
        'Ota yhteyttä Autokorjaamo Merenniemeen: puh. 040 552 8058, Junnunkuja 9, 80260 Joensuu. Avoinna ma–pe 8–16. Kysy aikaa tai hinta-arviota.',
      nav: { label: 'Yhteystiedot', order: 30 },
      sections: [{ id: 'lomake', label: 'Yhteydenottolomake' }],
      jsonLd: () => [faqJsonLd(generalFaq)],
    },
    {
      id: 'privacy',
      path: '/tietosuojaseloste',
      title: 'Tietosuojaseloste',
      description: 'Autokorjaamo Merenniemen verkkosivuston tietosuojaseloste: mitä tietoja yhteydenottolomake käsittelee ja miten karttaupotus toimii.',
    },
    {
      id: 'notFound',
      path: '/404',
      kind: 'notFound',
      title: 'Sivua ei löytynyt',
      description: 'Hakemaasi sivua ei löytynyt. Palaa etusivulle tai soita Autokorjaamo Merenniemeen numeroon 040 552 8058.',
    },
  ],
  site,
)
