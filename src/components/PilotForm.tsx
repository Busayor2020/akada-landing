import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { flushSync } from 'react-dom'
import { PRIVACY_URL, RESPONSE_TIME, WHATSAPP_URL } from '../config.ts'
import { INSTITUTION_TYPES, ROLES, STATES, STUDENT_RANGES } from '../lib/formOptions.ts'
import {
  EMPTY_VALUES,
  FIELD_ORDER,
  buildPayload,
  sendPilotRequest,
  validate,
  validateField,
  type FieldName,
  type PilotErrors,
  type PilotValues,
} from '../lib/pilotForm.ts'
import { Button } from './Button.tsx'
import { CheckIcon, WhatsAppIcon } from './Icon.tsx'
import './PilotForm.css'

type Status = 'idle' | 'sending' | 'success' | 'error'

const fieldId = (field: FieldName) => `pilot-${field}`
const errorId = (field: FieldName) => `pilot-${field}-error`

type FieldProps = {
  field: FieldName
  label: string
  optional?: boolean
  error?: string
  full?: boolean
  children: ReactNode
}

function Field({ field, label, optional, error, full, children }: FieldProps) {
  return (
    <div className={full ? 'field field--full' : 'field'}>
      <label className="field__label" htmlFor={fieldId(field)}>
        {label}
        {optional && <span className="field__optional"> (optional)</span>}
      </label>
      {children}
      {error && (
        <p id={errorId(field)} className="field__error">
          {error}
        </p>
      )}
    </div>
  )
}

export function PilotForm() {
  const [values, setValues] = useState<PilotValues>(EMPTY_VALUES)
  const [errors, setErrors] = useState<PilotErrors>({})
  const [submitted, setSubmitted] = useState(false)
  const [status, setStatus] = useState<Status>('idle')
  const [firstName, setFirstName] = useState('')

  const successRef = useRef<HTMLHeadingElement>(null)
  const alertRef = useRef<HTMLDivElement>(null)

  // Move focus to the result so screen reader users hear it.
  useEffect(() => {
    if (status === 'success') successRef.current?.focus()
    if (status === 'error') alertRef.current?.focus()
  }, [status])

  function update<K extends keyof PilotValues>(field: K, value: PilotValues[K]) {
    const next = { ...values, [field]: value }
    setValues(next)
    // Once a field shows an error, clear it as soon as the value is fixed.
    if (field !== 'website' && errors[field as FieldName]) {
      setErrors((current) => ({ ...current, [field]: validateField(field as FieldName, next) }))
    }
  }

  // After the first submit, check each field as the person leaves it.
  function handleBlur(field: FieldName) {
    if (!submitted) return
    setErrors((current) => ({ ...current, [field]: validateField(field, values) }))
  }

  function bind(field: FieldName) {
    const error = errors[field]
    return {
      id: fieldId(field),
      name: field,
      'aria-invalid': error ? true : undefined,
      'aria-describedby': error ? errorId(field) : undefined,
      onBlur: () => handleBlur(field),
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'sending') return

    const found = validate(values)
    // Render the errors first so focus lands on a field that already describes its error.
    flushSync(() => {
      setSubmitted(true)
      setErrors(found)
    })
    const firstInvalid = FIELD_ORDER.find((field) => found[field])
    if (firstInvalid) {
      document.getElementById(fieldId(firstInvalid))?.focus()
      return
    }

    setFirstName(values.name.trim().split(/\s+/)[0] ?? '')

    // Honeypot filled in: treat as a bot, show success and send nothing.
    if (values.website) {
      setStatus('success')
      return
    }

    setStatus('sending')
    try {
      await sendPilotRequest(buildPayload(values))
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="pilot-card pilot-success">
        <div className="pilot-success__icon">
          <CheckIcon size={28} />
        </div>
        <h3 ref={successRef} tabIndex={-1} className="pilot-card__title">
          Thank you, {firstName}. We have your request.
        </h3>
        <p className="pilot-success__text">We reply within {RESPONSE_TIME}.</p>
        <Button href={WHATSAPP_URL}>
          <WhatsAppIcon />
          Chat now on WhatsApp
        </Button>
      </div>
    )
  }

  const sending = status === 'sending'

  return (
    <div className="pilot-card">
      <h3 id="pilot-form-heading" className="pilot-card__title">
        Request a pilot
      </h3>
      <form className="pilot-form" aria-labelledby="pilot-form-heading" aria-busy={sending} noValidate onSubmit={handleSubmit}>
        <fieldset className="pilot-form__fieldset" disabled={sending}>
          <div className="pilot-form__grid">
            <Field field="name" label="Full name" error={errors.name}>
              <input
                {...bind('name')}
                className="input"
                type="text"
                autoComplete="name"
                value={values.name}
                onChange={(event) => update('name', event.target.value)}
              />
            </Field>

            <Field field="role" label="Your role" error={errors.role}>
              <select
                {...bind('role')}
                className="input"
                value={values.role}
                onChange={(event) => update('role', event.target.value)}
              >
                <option value="">Select your role</option>
                {ROLES.map((role) => (
                  <option key={role}>{role}</option>
                ))}
              </select>
            </Field>

            <Field field="institution" label="Institution name" error={errors.institution}>
              <input
                {...bind('institution')}
                className="input"
                type="text"
                autoComplete="organization"
                value={values.institution}
                onChange={(event) => update('institution', event.target.value)}
              />
            </Field>

            <Field field="institutionType" label="Institution type" error={errors.institutionType}>
              <select
                {...bind('institutionType')}
                className="input"
                value={values.institutionType}
                onChange={(event) => update('institutionType', event.target.value)}
              >
                <option value="">Select type</option>
                {INSTITUTION_TYPES.map((type) => (
                  <option key={type}>{type}</option>
                ))}
              </select>
            </Field>

            <Field field="state" label="State" error={errors.state}>
              <select
                {...bind('state')}
                className="input"
                value={values.state}
                onChange={(event) => update('state', event.target.value)}
              >
                <option value="">Select state</option>
                {STATES.map((state) => (
                  <option key={state}>{state}</option>
                ))}
              </select>
            </Field>

            <Field field="students" label="Number of students" error={errors.students}>
              <select
                {...bind('students')}
                className="input"
                value={values.students}
                onChange={(event) => update('students', event.target.value)}
              >
                <option value="">Select a range</option>
                {STUDENT_RANGES.map((range) => (
                  <option key={range}>{range}</option>
                ))}
              </select>
            </Field>

            <Field field="whatsapp" label="WhatsApp number" error={errors.whatsapp}>
              <input
                {...bind('whatsapp')}
                className="input"
                type="tel"
                autoComplete="tel"
                placeholder="0803 000 0000"
                value={values.whatsapp}
                onChange={(event) => update('whatsapp', event.target.value)}
              />
            </Field>

            <Field field="email" label="Email" optional error={errors.email}>
              <input
                {...bind('email')}
                className="input"
                type="email"
                autoComplete="email"
                value={values.email}
                onChange={(event) => update('email', event.target.value)}
              />
            </Field>

            <Field field="message" label="Message" optional full error={errors.message}>
              <textarea
                {...bind('message')}
                className="input input--textarea"
                rows={4}
                placeholder="Tell us about your school and when you would like to start."
                value={values.message}
                onChange={(event) => update('message', event.target.value)}
              />
            </Field>

            {/* Honeypot: hidden from people and screen readers, bots tend to fill it in */}
            <div className="pilot-form__trap" aria-hidden="true">
              <label htmlFor="pilot-website">Leave this field empty</label>
              <input
                id="pilot-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={values.website}
                onChange={(event) => update('website', event.target.value)}
              />
            </div>

            <div className="field field--full">
              <div className="consent">
                <input
                  {...bind('consent')}
                  className="consent__box"
                  type="checkbox"
                  checked={values.consent}
                  onChange={(event) => update('consent', event.target.checked)}
                />
                <div className="consent__text">
                  <label htmlFor={fieldId('consent')}>
                    I agree that Akada may contact me about this request by WhatsApp, phone or email.
                  </label>{' '}
                  <a href={PRIVACY_URL}>Read our privacy policy</a>.
                </div>
              </div>
              {errors.consent && (
                <p id={errorId('consent')} className="field__error">
                  {errors.consent}
                </p>
              )}
            </div>

            {status === 'error' && (
              <div ref={alertRef} className="form-alert field--full" role="alert" tabIndex={-1}>
                We could not send your request. Please try again, or{' '}
                <a href={WHATSAPP_URL}>message us on WhatsApp</a>.
              </div>
            )}

            <div className="pilot-form__actions field--full">
              <Button type="submit" className="pilot-form__submit">
                {sending ? (
                  <>
                    <span className="spinner" aria-hidden="true" />
                    Sending...
                  </>
                ) : (
                  'Request a pilot'
                )}
              </Button>
              <p className="pilot-form__note">We reply within {RESPONSE_TIME}.</p>
            </div>
          </div>
        </fieldset>
      </form>
    </div>
  )
}
