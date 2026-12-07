/**
 * "Kysy aikaa tai hinta-arviota" – the contact page form. Logic, validation, accessibility and
 * the demo/live transport come from core/forms (useForm); this file is the design. The vehicle and
 * matter can be preselected with ?ajoneuvo=<value> / ?asia=<value> (links from the service pages).
 */
import { useEffect, useState } from 'react'
import { useLocation } from 'react-router'
import { ErrorSummary, FieldError, FormStatusMessage, Honeypot } from '../core/forms/components'
import type { FieldSpec, FormValues } from '../core/forms/types'
import { useForm, type FormController } from '../core/forms/useForm'
import { PhoneLink } from '../core/media/links'
import { site } from '../core/runtime'
import { inquiryForm, subjectOptions, vehicleOptions } from '../forms'
import { Arrow } from './ui'

const hints: Record<string, string> = {
  malli: 'Esim. Volkswagen Passat 2014',
  message: 'Esim. määräaikaishuolto, vikavalo palaa tai ääni kuuluu jarruttaessa',
}

const errorClass = 'mt-2 text-[0.98rem] font-semibold text-red-ink'

function Label({ field, htmlFor }: { field: FieldSpec; htmlFor?: string }) {
  const Tag = htmlFor ? 'label' : 'span'
  return (
    <Tag htmlFor={htmlFor} className="text-[1.05rem] font-semibold text-ink">
      {field.label}
      {field.required ? <span aria-hidden="true" className="text-red-ink"> *</span> : <span className="ml-2 text-[0.95rem] font-normal text-steel">(vapaaehtoinen)</span>}
    </Tag>
  )
}

function Chips({ form, field, cols }: { form: FormController; field: FieldSpec; cols: string }) {
  return (
    <fieldset>
      <legend className="mb-3">
        <Label field={field} />
        {field.required ? <span className="sr-only"> (pakollinen)</span> : null}
      </legend>
      <div className={`grid grid-cols-1 gap-2.5 ${cols}`}>
        {field.options?.map((o) => (
          <label
            key={o.value}
            className="flex min-h-12 items-center gap-3 rounded-[0.25rem] border-2 border-line bg-white px-3.5 py-2.5 leading-snug font-semibold transition-colors hover:border-graphite has-[:checked]:border-ink has-[:checked]:bg-ink has-[:checked]:text-white"
          >
            <input {...form.option(field.name, o.value)} className="chip-check" />
            {o.label}
          </label>
        ))}
      </div>
      <FieldError form={form} name={field.name} className={errorClass} />
    </fieldset>
  )
}

function TextField({ form, field, wide }: { form: FormController; field: FieldSpec; wide?: boolean }) {
  const props = form.input(field.name)
  const hint = hints[field.name]
  const hintId = `${props.id}-hint`
  const describedBy = [hint ? hintId : null, props['aria-describedby']].filter(Boolean).join(' ') || undefined
  return (
    <div className={wide ? 'sm:col-span-2' : ''}>
      <Label field={field} htmlFor={props.id} />
      {hint ? (
        <p id={hintId} className="mt-1 text-[0.95rem] text-steel">
          {hint}
        </p>
      ) : null}
      {field.type === 'textarea' ? <textarea {...props} aria-describedby={describedBy} rows={4} className="field" /> : <input {...props} aria-describedby={describedBy} className="field" />}
      <FieldError form={form} name={field.name} className={errorClass} />
    </div>
  )
}

/**
 * Reads the query after hydration (the prerendered HTML has no query) and remounts the form with
 * that preselection – a preset is not a form start, so nothing is tracked or loaded for it.
 */
export function InquiryForm({ headingId }: { headingId: string }) {
  const { search } = useLocation()
  const [preset, setPreset] = useState<FormValues>({})
  useEffect(() => {
    const q = new URLSearchParams(search)
    const next: FormValues = {}
    const v = q.get('ajoneuvo') ?? ''
    const a = q.get('asia') ?? ''
    if (vehicleOptions.some((o) => o.value === v)) next.ajoneuvo = v
    if (subjectOptions.some((o) => o.value === a)) next.asia = a
    if (a === 'renkaat' && !next.ajoneuvo) next.ajoneuvo = 'auto'
    // Reading the URL is only possible in the browser, after hydration.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPreset(next)
  }, [search])
  const key = Object.entries(preset)
    .map(([k, v]) => `${k}=${v}`)
    .join('&')
  return <InquiryFormInner key={key || 'none'} headingId={headingId} preset={preset} />
}

function InquiryFormInner({ headingId, preset }: { headingId: string; preset: FormValues }) {
  const form = useForm(inquiryForm, { initialValues: Object.keys(preset).length ? preset : undefined })
  const f = (name: string) => form.visibleFields.find((x) => x.name === name)!

  return (
    <form {...form.formProps} aria-labelledby={headingId} className="min-w-0 space-y-8">
      <ErrorSummary
        form={form}
        heading="Tarkista nämä kohdat:"
        className="rounded-[0.25rem] border-2 border-red-ink bg-white p-5 [&_a]:font-semibold [&_a]:text-red-ink [&_a]:underline [&_li]:mt-1 [&_p]:text-lg [&_p]:font-semibold [&_ul]:mt-2 [&_ul]:list-disc [&_ul]:pl-5"
      />
      <p className="text-[0.95rem] text-steel">Tähdellä (*) merkityt kohdat ovat pakollisia.</p>
      <Chips form={form} field={f('ajoneuvo')} cols="sm:grid-cols-3" />
      <Chips form={form} field={f('asia')} cols="min-[420px]:grid-cols-2 xl:grid-cols-4" />
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField form={form} field={f('malli')} wide />
        <TextField form={form} field={f('message')} wide />
        <TextField form={form} field={f('name')} />
        <TextField form={form} field={f('phone')} />
        <TextField form={form} field={f('email')} wide />
      </div>
      <Honeypot form={form} />
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <button {...form.submitProps} className="btn btn-red disabled:opacity-60">
          {form.isSubmitting ? 'Lähetetään…' : 'Lähetä yhteydenottopyyntö'}
          <Arrow />
        </button>
        <p className="text-[0.98rem] text-steel">
          Nopeimmin soittamalla:{' '}
          <PhoneLink phone={site.business.phone} location="form" className="text-link font-semibold whitespace-nowrap text-ink" />
        </p>
      </div>
      <FormStatusMessage form={form} className="rounded-[0.25rem] border-2 border-ink bg-mist p-5 font-semibold text-ink empty:hidden" />
    </form>
  )
}
