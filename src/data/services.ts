/**
 * Services – only what the company itself lists (existing website, checked 7.12.2026):
 * henkilöautojen huollot ja korjaukset (kaikki merkit, erityisen pitkä kokemus VW-konsernista),
 * vanhempien autojen huollot ja korjaukset, moottoripyörät, mopot, moottorikelkat, mönkijät ja
 * rengastyöt. Images are illustrative Pexels photos (labelled "Kuvituskuva" on the site).
 */
import type { ImageName } from '../core/media/ResponsiveImage'

export interface Faq {
  question: string
  answer: string
}

export interface Service {
  id: string
  /** URL segment under /palvelut; empty = no own page (shown on /palvelut only). */
  slug: string
  name: string
  /** Tab label in the home selector. */
  tab: string
  title: string
  summary: string
  /** Who it is for / what the customer gets – short, scannable. */
  points: readonly string[]
  image: ImageName
  imageAlt: string
  /** ?ajoneuvo= / ?asia= preselection for the inquiry form. */
  formQuery: string
  cta: string
}

export const services: readonly Service[] = [
  {
    id: 'autot',
    slug: 'autohuolto-ja-korjaus',
    name: 'Henkilöautot',
    tab: 'Henkilöautot',
    title: 'Henkilöautojen huollot ja korjaukset',
    summary:
      'Huollamme ja korjaamme kaikkia automerkkejä – myös vanhempia autoja. Meillä korjaaminen ei tarkoita pelkkää varaosien vaihtamista: vika etsitään ja korjataan.',
    points: ['Huollot kaikille merkeille', 'Korjaukset – vika etsitään ensin', 'Myös vanhemmat autot', 'Myös rengastyöt'],
    image: 'stock-moottori',
    imageAlt: 'Mekaanikon kädet auton moottoritilassa (kuvituskuva)',
    formQuery: 'ajoneuvo=auto',
    cta: 'Henkilöautot',
  },
  {
    id: 'vw',
    slug: 'vw-audi-skoda-seat',
    name: 'VW, Audi, Škoda ja Seat',
    tab: 'VW-konserni',
    title: 'Erityisen pitkä kokemus VW-konsernin merkeistä',
    summary:
      'Huollamme kaikkia merkkejä, mutta erityisen pitkä kokemus meillä on Volkswagenista, Audista, Škodasta ja Seatista. Ammattitaitoa on kartutettu yli 20 vuoden ajan sekä pienemmissä korjaamoissa että merkkihuollossa.',
    points: ['Volkswagen', 'Audi', 'Škoda', 'Seat'],
    image: 'stock-golf',
    imageAlt: 'Punainen Volkswagen Golf konepelti auki (kuvituskuva)',
    formQuery: 'ajoneuvo=auto',
    cta: 'VW-konsernin merkit',
  },
  {
    id: 'moto',
    slug: 'moottoripyorat-ja-mopot',
    name: 'Moottoripyörät ja mopot',
    tab: 'Moottoripyörät ja mopot',
    title: 'Moottoripyörien ja mopojen huollot ja korjaukset',
    summary:
      'Meillä ymmärretään muidenkin moottoriajoneuvojen päälle kuin autojen. Moottoripyörä tai mopo huolletaan ja korjataan samalla otteella: vika etsitään, ei arvata.',
    points: ['Moottoripyörien huollot ja korjaukset', 'Mopojen huollot ja korjaukset', 'Kysy aikaa ennen ajokautta'],
    image: 'stock-moottoripyora',
    imageAlt: 'Mekaanikko kiristää moottoripyörän takapyörää (kuvituskuva)',
    formQuery: 'ajoneuvo=moto',
    cta: 'Moottoripyörät ja mopot',
  },
  {
    id: 'kelkat',
    slug: 'moottorikelkat-ja-monkijat',
    name: 'Moottorikelkat ja mönkijät',
    tab: 'Kelkat ja mönkijät',
    title: 'Moottorikelkkojen ja mönkijöiden huollot ja korjaukset',
    summary:
      'Pohjois-Karjalassa kelkka ja mönkijä ovat työkaluja yhtä lailla kuin harrastusta. Huollamme ja korjaamme ne Joensuussa, jotta ne käynnistyvät silloin kun niitä tarvitaan.',
    points: ['Moottorikelkkojen huollot ja korjaukset', 'Mönkijöiden huollot ja korjaukset', 'Kysy aikaa hyvissä ajoin ennen kautta'],
    image: 'stock-monkija',
    imageAlt: 'Mönkijä lumisessa metsässä (kuvituskuva)',
    formQuery: 'ajoneuvo=kelkka',
    cta: 'Kelkat ja mönkijät',
  },
  {
    id: 'renkaat',
    slug: '',
    name: 'Rengastyöt',
    tab: 'Rengastyöt',
    title: 'Rengastyöt hoituvat samassa paikassa',
    summary: 'Myös rengastyöt hoituvat meillä. Soita ja sovi aika – kerro samalla, jos autossa on muutakin katsottavaa.',
    points: ['Rengastyöt', 'Sovi aika puhelimessa', 'Kerro samalla muut toiveet'],
    image: 'stock-renkaat',
    imageAlt: 'Mekaanikko vaihtaa rengasta vanteelle (kuvituskuva)',
    formQuery: 'asia=renkaat',
    cta: 'Rengastyöt',
  },
]

export const servicePagesList = services.filter((s) => s.slug)

export const serviceById = (id: string) => services.find((s) => s.id === id)!

/** Questions answered from verified facts only. */
export const generalFaq: readonly Faq[] = [
  {
    question: 'Miten varaan ajan?',
    answer: 'Parhaiten tavoitat meidät soittamalla numeroon 040 552 8058 arkisin klo 8–16. Ajanvarausta suositellaan, joten soita ennen kuin tuot ajoneuvon. Voit myös jättää yhteydenottopyynnön lomakkeella.',
  },
  {
    question: 'Huollatteko kaikkia automerkkejä?',
    answer: 'Kyllä. Huollamme ja korjaamme kaikkia merkkejä. Erityisen pitkä kokemus meillä on VW-konsernin merkeistä: Volkswagen, Audi, Škoda ja Seat.',
  },
  {
    question: 'Korjaatteko myös vanhempia autoja?',
    answer: 'Kyllä. Myös vanhempien autojen huollot ja korjaukset hoituvat meillä.',
  },
  {
    question: 'Mitä muita ajoneuvoja korjaatte?',
    answer: 'Autojen lisäksi huollamme ja korjaamme moottoripyöriä, mopoja, moottorikelkkoja ja mönkijöitä. Myös rengastyöt hoituvat meillä.',
  },
  {
    question: 'Paljonko korjaus maksaa?',
    answer: 'Hinta riippuu ajoneuvosta ja siitä, mitä sille pitää tehdä. Kerro puhelimessa tai lomakkeella ajoneuvon merkki, malli ja oire, niin saat hinta-arvion.',
  },
  {
    question: 'Miten voin maksaa?',
    answer: 'Maksukortit, luottokortit ja lähimaksu puhelimella käyvät.',
  },
]
