import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, Info, Heart } from 'lucide-react'
import { GoldDivider } from './BotanicalOrnaments'

/**
 * Future-ready RSVP submission adapter.
 * Wire this function to Firebase Firestore or Supabase when ready.
 * Right now it explicitly reports `persisted: false` so the UI never
 * pretends data was saved when no backend is configured.
 */
async function submitRSVP(payload, provider) {
  if (provider === 'none') {
    await new Promise((resolve) => window.setTimeout(resolve, 420))
    return { ok: true, persisted: false, payload }
  }
  // Example future hook:
  // if (provider === 'supabase') { ... }
  // if (provider === 'firebase') { ... }
  return { ok: true, persisted: false, payload }
}

const initialForm = {
  guestName: '',
  contactNumber: '',
  guests: '1',
  attendance: 'attending',
  message: '',
}

export default function RSVPForm({ data }) {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [result, setResult] = useState(null)

  const validate = () => {
    const next = {}
    if (!form.guestName.trim()) {
      next.guestName = 'Please enter your full name.'
    }
    const cleanPhone = form.contactNumber.replace(/[\s\-()+]/g, '')
    if (!cleanPhone) {
      next.contactNumber = 'Please enter your contact number.'
    } else if (!/^\d{7,15}$/.test(cleanPhone)) {
      next.contactNumber = 'Please enter a valid contact number (7–15 digits).'
    }
    const count = Number(form.guests)
    if (form.attendance === 'attending' && (!Number.isInteger(count) || count < 1)) {
      next.guests = 'Please select the number of guests.'
    }
    return next
  }

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    setSubmitting(true)
    const response = await submitRSVP(
      {
        ...form,
        guests: form.attendance === 'attending' ? Number(form.guests) : 0,
        submittedAt: new Date().toISOString(),
      },
      data.rsvp.provider
    )
    setSubmitting(false)
    if (response.ok) {
      setResult(response)
    }
  }

  const handleReset = () => {
    setResult(null)
    setForm(initialForm)
    setErrors({})
  }

  return (
    <section id="rsvp" className="rsvp-section" aria-label="RSVP confirmation form">
      <div className="rsvp-inner">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <p className="eyebrow">We Would Love To Host You</p>
          <h2 className="section-heading">{data.rsvp.heading}</h2>
          <p className="section-subtitle">{data.rsvp.subtitle}</p>
          <GoldDivider variant="heart" />
        </motion.div>

        <motion.div
          className="rsvp-card paper-texture"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <AnimatePresence mode="wait">
            {result ? (
              <motion.div
                key="success"
                className="rsvp-success"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="rsvp-success__icon">
                  {result.payload.attendance === 'attending' ? (
                    <CheckCircle2 size={38} strokeWidth={1.3} />
                  ) : (
                    <Heart size={36} strokeWidth={1.3} />
                  )}
                </div>

                <h3 className="rsvp-success__title script-accent gold-text">
                  Thank You, {result.payload.guestName}
                </h3>

                <p className="rsvp-success__text">
                  {result.payload.attendance === 'attending'
                    ? `We have prepared your confirmation preview for ${result.payload.guests} ${
                        result.payload.guests === 1 ? 'guest' : 'guests'
                      }. We look forward to celebrating with you!`
                    : 'Your warm wishes mean the world to us. We will truly miss your presence on our special day.'}
                </p>

                {!result.persisted && (
                  <div className="rsvp-notice">
                    <Info size={16} strokeWidth={1.6} aria-hidden="true" />
                    <p>
                      <strong>Demo mode:</strong> No backend database is connected yet, so this
                      response was <strong>not saved online</strong>. Connect Firebase or Supabase
                      in <code>src/components/RSVPForm.jsx</code> to collect live RSVPs.
                    </p>
                  </div>
                )}

                <button type="button" className="btn-outline-gold" onClick={handleReset}>
                  Edit Response
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                className="rsvp-form"
                onSubmit={handleSubmit}
                noValidate
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {/* Attendance segmented toggle */}
                <div className="rsvp-field">
                  <span className="rsvp-label">Attendance Confirmation</span>
                  <div className="rsvp-toggle" role="radiogroup" aria-label="Attendance confirmation">
                    <button
                      type="button"
                      role="radio"
                      aria-checked={form.attendance === 'attending'}
                      className={`rsvp-toggle__btn ${
                        form.attendance === 'attending' ? 'is-active' : ''
                      }`}
                      onClick={() => setForm((p) => ({ ...p, attendance: 'attending' }))}
                    >
                      Joyfully Attending
                    </button>
                    <button
                      type="button"
                      role="radio"
                      aria-checked={form.attendance === 'not-attending'}
                      className={`rsvp-toggle__btn ${
                        form.attendance === 'not-attending' ? 'is-active' : ''
                      }`}
                      onClick={() => setForm((p) => ({ ...p, attendance: 'not-attending' }))}
                    >
                      Unable to Attend
                    </button>
                  </div>
                </div>

                <div className="rsvp-row">
                  <div className="rsvp-field">
                    <label htmlFor="guestName" className="rsvp-label">
                      Guest Name <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="guestName"
                      type="text"
                      className={`rsvp-input ${errors.guestName ? 'has-error' : ''}`}
                      placeholder="Enter your full name"
                      value={form.guestName}
                      onChange={handleChange('guestName')}
                      autoComplete="name"
                    />
                    {errors.guestName && <span className="rsvp-error">{errors.guestName}</span>}
                  </div>

                  <div className="rsvp-field">
                    <label htmlFor="contactNumber" className="rsvp-label">
                      Contact Number <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contactNumber"
                      type="tel"
                      className={`rsvp-input ${errors.contactNumber ? 'has-error' : ''}`}
                      placeholder="+94 XX XXX XXXX"
                      value={form.contactNumber}
                      onChange={handleChange('contactNumber')}
                      autoComplete="tel"
                    />
                    {errors.contactNumber && (
                      <span className="rsvp-error">{errors.contactNumber}</span>
                    )}
                  </div>
                </div>

                {form.attendance === 'attending' && (
                  <div className="rsvp-field">
                    <label htmlFor="guests" className="rsvp-label">
                      Number of Guests
                    </label>
                    <select
                      id="guests"
                      className="rsvp-input rsvp-select"
                      value={form.guests}
                      onChange={handleChange('guests')}
                    >
                      {Array.from({ length: data.rsvp.maxGuests }, (_, i) => i + 1).map((n) => (
                        <option key={n} value={n}>
                          {n} {n === 1 ? 'Guest' : 'Guests'}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <div className="rsvp-field">
                  <label htmlFor="message" className="rsvp-label">
                    Message to the Couple <span className="rsvp-optional">(Optional)</span>
                  </label>
                  <textarea
                    id="message"
                    rows={3}
                    className="rsvp-input rsvp-textarea"
                    placeholder="Share your blessings or a warm note..."
                    value={form.message}
                    onChange={handleChange('message')}
                  />
                </div>

                {data.rsvp.provider === 'none' && (
                  <p className="rsvp-backend-hint">
                    <Info size={13} strokeWidth={1.6} aria-hidden="true" />
                    Preview mode — responses validate locally until connected to Firebase or Supabase.
                  </p>
                )}

                <div className="rsvp-submit-wrap">
                  <button
                    type="submit"
                    className="btn-gold rsvp-submit"
                    disabled={submitting}
                  >
                    {submitting ? 'Confirming...' : 'Confirm Attendance'}
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
