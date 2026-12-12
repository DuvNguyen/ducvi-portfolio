'use client'

import { useActionState, useState, type ChangeEvent, type FormEvent } from 'react'
import { useTranslations } from 'next-intl'
import { sendContactMessage } from './actions'
import { TurnstileWidget } from './TurnstileWidget'
import { contactEmailPattern, fieldLimits } from './validation'

const emptyFields = { name: '', email: '', message: '' }
const inputClass = 'mt-1.5 block w-full rounded-xl border bg-zinc-50/70 px-3.5 py-2.5 text-base font-normal text-zinc-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-800'

const fieldNames = ['name', 'email', 'message'] as const

function validateFields(fields: typeof emptyFields) {
  const email = fields.email.trim()
  return {
    name: fields.name.trim() ? null : 'nameRequired',
    email: email ? (contactEmailPattern.test(email) ? null : 'emailInvalid') : 'emailRequired',
    message: fields.message.trim() ? null : 'messageRequired',
  } as const
}

export function ContactForm() {
  const t = useTranslations('ContactForm')
  const [fields, setFields] = useState(emptyFields)
  const [widgetRun, setWidgetRun] = useState(0)
  const [showErrors, setShowErrors] = useState(false)
  const errors = validateFields(fields)
  const wordCount = fields.message.trim().split(/\s+/).filter(Boolean).length

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    const data = new FormData(event.currentTarget)
    const submittedFields = {
      name: String(data.get('name') ?? ''),
      email: String(data.get('email') ?? ''),
      message: String(data.get('message') ?? ''),
    }
    const submittedErrors = validateFields(submittedFields)
    const firstInvalid = fieldNames.find((name) => submittedErrors[name])
    setFields(submittedFields)
    if (!firstInvalid) {
      setShowErrors(false)
      return
    }

    event.preventDefault()
    setShowErrors(true)
    const field = event.currentTarget.elements.namedItem(firstInvalid)
    if (field instanceof HTMLElement) requestAnimationFrame(() => field.focus())
  }

  const [status, action, pending] = useActionState<Awaited<ReturnType<typeof sendContactMessage>>, FormData>(
    async (_previous, data: FormData) => {
      try {
        const result = await sendContactMessage(data)
        if (result === 'sent') setFields(emptyFields)
        return result
      } finally {
        setWidgetRun((run) => run + 1)
      }
    },
    'idle',
  )

  return (
    <section aria-labelledby="contact-form-title" className="min-w-0 border-t border-zinc-200/75 px-6 py-8 sm:px-10 sm:py-10 md:col-start-2 md:row-span-2 md:row-start-1 md:border-t-0 lg:px-12">
      <h2 id="contact-form-title" className="text-2xl font-medium tracking-tight sm:text-3xl">{t('title')}</h2>
      <form action={action} noValidate onSubmit={handleSubmit} className="mt-6 space-y-4">
        <fieldset disabled={pending} className="grid gap-x-4 gap-y-5 lg:grid-cols-2">
          {fieldNames.map((name) => {
            const error = showErrors && errors[name]
            const id = `contact-${name}`
            const errorId = `${id}-error`
            const fieldProps = {
              id,
              name,
              required: true,
              maxLength: fieldLimits[name],
              value: fields[name],
              'aria-invalid': error ? true : undefined,
              'aria-describedby': name === 'message'
                ? [error && errorId, 'contact-message-count'].filter(Boolean).join(' ')
                : error ? errorId : undefined,
              className: `${inputClass}${error ? ' border-red-700' : ' border-zinc-200'}`,
              onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
                const value = event.target.value
                setFields((current) => ({ ...current, [name]: value }))
              },
            }

            return (
              <div key={name} className={name === 'message' ? 'min-w-0 lg:col-span-2' : 'min-w-0'}>
                <label htmlFor={id} className="block text-sm font-medium">{t(name)}</label>
                {name === 'message' ? (
                  <textarea {...fieldProps} rows={5} />
                ) : (
                  <input {...fieldProps} type={name === 'email' ? 'email' : 'text'} autoComplete={name} />
                )}
                {name === 'message' && (
                  <p id="contact-message-count" className="mt-1.5 text-right text-xs tabular-nums text-zinc-600">
                    {t('messageCount', { words: wordCount, characters: fields.message.length, limit: fieldLimits.message })}
                  </p>
                )}
                {error && <p id={errorId} className="mt-1.5 text-sm text-red-800">{t(error)}</p>}
              </div>
            )
          })}
          <div hidden>
            <label>Website <input name="website" autoComplete="off" /></label>
          </div>
        </fieldset>

        <TurnstileWidget key={widgetRun} />

        <button type="submit" disabled={pending} className="rounded-full bg-zinc-950 px-6 py-3 text-sm font-medium text-white hover:bg-zinc-800 disabled:opacity-60">
          {pending ? t('sending') : t('submit')}
        </button>
        <p role="status" className={status === 'sent' ? 'text-sm text-emerald-800' : 'text-sm text-red-800'}>
          {!pending && !showErrors && status !== 'idle' && t(status)}
        </p>
      </form>
    </section>
  )
}
