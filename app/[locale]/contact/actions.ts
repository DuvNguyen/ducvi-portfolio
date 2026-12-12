'use server'

import { defaultProfile } from '@/lib/defaultData'
import { contactEmailPattern, fieldLimits, turnstileAction } from './validation'

type ContactStatus = 'idle' | 'sent' | 'invalid' | 'unavailable' | 'failed' | 'verificationFailed'

function readField(form: FormData, key: string, maxLength: number) {
  const value = form.get(key)
  if (typeof value !== 'string') return null
  const trimmed = value.trim()
  return trimmed.length > 0 && trimmed.length <= maxLength ? trimmed : null
}

async function verifyTurnstile(token: string, secret: string) {
  try {
    const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: new URLSearchParams({ secret, response: token }),
      signal: AbortSignal.timeout(5000),
    })
    if (!response.ok) return false

    const result = await response.json()
    if (result.success !== true) return false

    const development = process.env.NODE_ENV === 'development'
    if (development && secret === '1x0000000000000000000000000000000AA') {
      return result.hostname === 'example.com'
    }

    const validHostname = result.hostname === 'vinguyen.id.vn' || result.hostname === 'www.vinguyen.id.vn'
    const localHostname = development && ['localhost', '127.0.0.1'].includes(result.hostname)
    return (validHostname || localHostname) && result.action === turnstileAction
  } catch {
    return false
  }
}

export async function sendContactMessage(form: FormData): Promise<ContactStatus> {
  if (!(form instanceof FormData) || form.get('website')) return 'invalid'

  const name = readField(form, 'name', fieldLimits.name)
  const email = readField(form, 'email', fieldLimits.email)
  const message = readField(form, 'message', fieldLimits.message)
  if (!name || !email || !message || !contactEmailPattern.test(email)) return 'invalid'

  const secret = process.env.TURNSTILE_SECRET_KEY
  if (!secret) return 'unavailable'

  const token = readField(form, 'cf-turnstile-response', 2048)
  if (!token || !(await verifyTurnstile(token, secret))) return 'verificationFailed'

  const apiKey = process.env.RESEND_API_KEY
  const from = process.env.CONTACT_FROM_EMAIL
  if (!apiKey || !from) return 'unavailable'

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [process.env.CONTACT_TO_EMAIL || defaultProfile.email],
        reply_to: email,
        subject: 'New message from vinguyen.id.vn',
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      }),
      signal: AbortSignal.timeout(8000),
    })

    return response.ok ? 'sent' : 'failed'
  } catch {
    return 'failed'
  }
}
