'use client'

import { useActionState, useState } from 'react'
import { useTranslations } from 'next-intl'
import { sendContactMessage } from './actions'

const emptyFields = { name: '', email: '', message: '' }
const inputClass = 'mt-1.5 block w-full rounded-xl border border-zinc-200 bg-zinc-50/70 px-3.5 py-2.5 text-base font-normal text-zinc-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-800'

export function ContactForm() {
  const t = useTranslations('ContactForm')
  const [fields, setFields] = useState(emptyFields)
  const [status, action, pending] = useActionState<Awaited<ReturnType<typeof sendContactMessage>>, FormData>(
    async (_previous, data: FormData) => {
      const result = await sendContactMessage(data)
      if (result === 'sent') setFields(emptyFields)
      return result
    },
    'idle',
  )

  return (
    <section aria-labelledby="contact-form-title" className="min-w-0 border-t border-zinc-200/75 px-6 py-8 sm:px-10 sm:py-10 md:col-start-2 md:row-span-2 md:row-start-1 md:border-t-0 lg:px-12">
      <h2 id="contact-form-title" className="text-2xl font-medium tracking-tight sm:text-3xl">{t('title')}</h2>
      <form action={action} className="mt-6 space-y-4">
        <fieldset disabled={pending} className="grid gap-x-4 gap-y-5 lg:grid-cols-2">
          <label className="block min-w-0 text-sm font-medium">
            {t('name')}
            <input name="name" autoComplete="name" required maxLength={100} value={fields.name}
              onChange={(event) => setFields({ ...fields, name: event.target.value })} className={inputClass} />
          </label>
          <label className="block min-w-0 text-sm font-medium">
            {t('email')}
            <input name="email" type="email" autoComplete="email" required maxLength={254} value={fields.email}
              onChange={(event) => setFields({ ...fields, email: event.target.value })} className={inputClass} />
          </label>
          <label className="block min-w-0 text-sm font-medium lg:col-span-2">
            {t('message')}
            <textarea name="message" required rows={5} maxLength={3000} value={fields.message}
              onChange={(event) => setFields({ ...fields, message: event.target.value })} className={inputClass} />
          </label>
          <div hidden>
            <label>Website <input name="website" autoComplete="off" /></label>
          </div>
        </fieldset>

        <button type="submit" disabled={pending} className="rounded-full bg-zinc-950 px-6 py-3 text-sm font-medium text-white hover:bg-zinc-800 disabled:opacity-60">
          {pending ? t('sending') : t('submit')}
        </button>
        <p role="status" className={status === 'sent' ? 'text-sm text-emerald-800' : 'text-sm text-red-800'}>
          {!pending && status !== 'idle' && t(status)}
        </p>
      </form>
    </section>
  )
}
