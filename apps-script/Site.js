/**
 * Site-specific settings for the contact form backend (Code.js).
 * Nothing secret here: TURNSTILE_SECRET and TO_EMAIL live only in the Apps Script project's
 * Script properties.
 *
 * STARTER DEFAULT: mirrors the Hermes simple contact form (src/core/forms/presets.ts →
 * contactForm). The unit test apps-script/site-sync.test.ts fails if these fields drift from
 * the frontend form registered under `formId` in src/forms.ts.
 */
var SITE = {
  /** Frontend form this backend serves (src/forms.ts). */
  formId: 'inquiry',
  name: 'Autokorjaamo Merenniemi',
  senderName: 'Autokorjaamo Merenniemen verkkosivut',
  subjectPrefix: 'Uusi yhteydenotto verkkosivuilta',
  /** Turnstile action. Must match site.config.ts → forms.captchaAction. */
  captchaAction: 'contact',
  /**
   * Hostnames a Turnstile token may come from (subdomains included). Keep the list identical to
   * the Turnstile widget's domains (`npm run turnstile -- show`): the customer's production
   * domain and, while testing, the GitHub Pages host. An empty list would accept any hostname:
   * never deploy that.
   */
  allowedHostnames: ['localhost'],
  /** Accent colour of the long-text blocks in the notification email. */
  accentColor: '#D9382A',
  /**
   * Form fields in email order – the same keys and limits as the frontend form.
   * type: 'email' | 'phone' | 'long' (multi-line) | omitted (one line)
   * options: { value: 'Label', ... } limits the value to a fixed list.
   */
  fields: [
    { key: 'ajoneuvo', label: 'Ajoneuvo', required: true, max: 200, options: { auto: 'Henkilöauto', moto: 'Moottoripyörä tai mopo', kelkka: 'Moottorikelkka tai mönkijä' } },
    { key: 'asia', label: 'Asia', required: true, max: 200, options: { huolto: 'Huolto', korjaus: 'Vika tai korjaus', renkaat: 'Rengastyöt', muu: 'Muu asia' } },
    { key: 'malli', label: 'Merkki, malli ja vuosimalli', max: 100 },
    { key: 'message', label: 'Kuvaus', max: 2000, type: 'long' },
    { key: 'name', label: 'Nimi', required: true, min: 2, max: 80 },
    { key: 'phone', label: 'Puhelinnumero', required: true, max: 30, type: 'phone' },
    { key: 'email', label: 'Sähköposti', max: 120, type: 'email' },
  ],
}
