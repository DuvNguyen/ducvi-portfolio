'use server'

import { defaultProfile } from '@/lib/defaultData'

type ContactStatus = 'idle' | 'sent' | 'invalid' | 'unavailable' | 'failed'

function readField(form: FormData, key: string, maxLength: number) {
  const value = form.get(key)
  if (typeof value !== 'string') return null
  const trimmed = value.trim()
  return trimmed.length > 0 && trimmed.length <= maxLength ? trimmed : null
}

export async function sendContactMessage(form: FormData): Promise<ContactStatus> {
  if (!(form instanceof FormData) || form.get('website')) return 'invalid'

  const name = readField(form, 'name', 100)
  const email = readField(form, 'email', 254)
  const message = readField(form, 'message', 3000)
  if (!name || !email || !message || !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email)) return 'invalid'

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
