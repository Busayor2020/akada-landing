import { FORM_ENDPOINT } from '../config.ts'
import { normaliseNigerianPhone } from './phone.ts'

export type PilotValues = {
  name: string
  role: string
  institution: string
  institutionType: string
  state: string
  students: string
  whatsapp: string
  email: string
  message: string
  consent: boolean
  /** Honeypot: hidden from people, so only bots fill it in. */
  website: string
}

export type FieldName = Exclude<keyof PilotValues, 'website'>
export type PilotErrors = Partial<Record<FieldName, string>>

// Order of the fields on screen, used to focus the first invalid one.
export const FIELD_ORDER: FieldName[] = [
  'name',
  'role',
  'institution',
  'institutionType',
  'state',
  'students',
  'whatsapp',
  'email',
  'message',
  'consent',
]

export const EMPTY_VALUES: PilotValues = {
  name: '',
  role: '',
  institution: '',
  institutionType: '',
  state: '',
  students: '',
  whatsapp: '',
  email: '',
  message: '',
  consent: false,
  website: '',
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateField(field: FieldName, values: PilotValues): string | undefined {
  switch (field) {
    case 'name':
      return values.name.trim().length < 2 ? 'Enter your full name.' : undefined
    case 'role':
      return values.role ? undefined : 'Choose your role.'
    case 'institution':
      return values.institution.trim() ? undefined : "Enter your institution's name."
    case 'institutionType':
      return values.institutionType ? undefined : 'Choose your institution type.'
    case 'state':
      return values.state ? undefined : 'Choose your state.'
    case 'students':
      return values.students ? undefined : 'Choose the number of students.'
    case 'whatsapp':
      if (!values.whatsapp.trim()) return 'Enter your WhatsApp number.'
      return normaliseNigerianPhone(values.whatsapp)
        ? undefined
        : 'Enter a Nigerian number, for example 0803 000 0000 or +234 803 000 0000.'
    case 'email': {
      const email = values.email.trim()
      return !email || EMAIL.test(email) ? undefined : 'Enter a valid email address, or leave it empty.'
    }
    case 'message':
      return undefined
    case 'consent':
      return values.consent ? undefined : 'Tick the box so we can contact you about your request.'
  }
}

export function validate(values: PilotValues): PilotErrors {
  const errors: PilotErrors = {}
  for (const field of FIELD_ORDER) {
    const error = validateField(field, values)
    if (error) errors[field] = error
  }
  return errors
}

export type PilotPayload = ReturnType<typeof buildPayload>

export function buildPayload(values: PilotValues) {
  return {
    name: values.name.trim(),
    role: values.role,
    institution: values.institution.trim(),
    institutionType: values.institutionType,
    state: values.state,
    students: values.students,
    whatsapp: normaliseNigerianPhone(values.whatsapp) ?? values.whatsapp.trim(),
    email: values.email.trim(),
    message: values.message.trim(),
    consent: values.consent,
    submittedAt: new Date().toISOString(),
    source: 'akadalms.com',
  }
}

const TIMEOUT_MS = 10_000

// Sends the request. Throws when the endpoint fails, times out or cannot be reached.
export async function sendPilotRequest(payload: PilotPayload): Promise<void> {
  if (!FORM_ENDPOINT) {
    // No backend yet: log the payload so the form can be tested end to end.
    console.info('Pilot request (VITE_FORM_ENDPOINT is not set, nothing was sent):', payload)
    await new Promise((resolve) => setTimeout(resolve, 800))
    return
  }

  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS)
  try {
    const response = await fetch(FORM_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    })
    if (!response.ok) throw new Error(`Pilot request failed with status ${response.status}`)
  } finally {
    clearTimeout(timer)
  }
}
