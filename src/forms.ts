/**
 * Autokorjaamo Merenniemi – form registry. One form on the contact page: "Kysy aikaa tai
 * hinta-arviota". Few fields: vehicle and matter chips, make/model, a short description, name and
 * phone (email optional) – the workshop is best reached by phone, so it calls back.
 * apps-script/Site.js mirrors these fields (apps-script/site-sync.test.ts).
 */
import type { FormSpec } from './core/forms/types'

export const vehicleOptions = [
  { value: 'auto', label: 'Henkilöauto' },
  { value: 'moto', label: 'Moottoripyörä tai mopo' },
  { value: 'kelkka', label: 'Moottorikelkka tai mönkijä' },
] as const

export const subjectOptions = [
  { value: 'huolto', label: 'Huolto' },
  { value: 'korjaus', label: 'Vika tai korjaus' },
  { value: 'renkaat', label: 'Rengastyöt' },
  { value: 'muu', label: 'Muu asia' },
] as const

export const inquiryForm: FormSpec = {
  id: 'inquiry',
  fields: [
    { name: 'ajoneuvo', label: 'Mikä ajoneuvo?', type: 'radio', required: true, options: vehicleOptions, messages: { required: 'Valitse ajoneuvon tyyppi.' } },
    { name: 'asia', label: 'Mitä tarvitset?', type: 'radio', required: true, options: subjectOptions, messages: { required: 'Valitse asia – tai ”Muu asia”.' } },
    { name: 'malli', label: 'Merkki, malli ja vuosimalli', type: 'text', maxLength: 100 },
    { name: 'message', label: 'Kerro lyhyesti, mitä pitäisi tehdä', type: 'textarea', maxLength: 2000 },
    { name: 'name', label: 'Nimi', type: 'text', required: true, minLength: 2, maxLength: 80, autoComplete: 'name' },
    { name: 'phone', label: 'Puhelinnumero', type: 'tel', required: true, maxLength: 30, autoComplete: 'tel', messages: { required: 'Anna puhelinnumero, jotta voimme ottaa yhteyttä.' } },
    { name: 'email', label: 'Sähköposti', type: 'email', maxLength: 120, autoComplete: 'email' },
  ],
}

export const forms: Record<string, FormSpec> = {
  inquiry: inquiryForm,
}
