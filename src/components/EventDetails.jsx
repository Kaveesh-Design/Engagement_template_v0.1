import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar, Clock, MapPin, Shirt, Sparkles, ExternalLink, Copy, Check } from 'lucide-react'
import { GoldDivider } from './BotanicalOrnaments'

/**
 * Refined event details & venue location section with Google Maps action.
 */
export default function EventDetails({ data }) {
  const { event } = data
  const [copied, setCopied] = useState(false)

  const handleCopyAddress = async () => {
    const fullText = `${event.venueName}, ${event.address}`
    try {
      await navigator.clipboard.writeText(fullText)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2400)
    } catch {
      setCopied(false)
    }
  }

  const detailItems = [
    {
      icon: Calendar,
      label: 'Engagement Date',
      value: event.date,
      sub: event.day,
    },
    {
      icon: Clock,
      label: 'Reporting Time',
      value: event.reportingTime,
      sub: `Ceremony: ${event.time}`,
    },
    {
      icon: MapPin,
      label: 'Venue',
      value: event.venueName,
      sub: event.address,
    },
    {
      icon: Shirt,
      label: 'Dress Code',
      value: event.dressCode,
      sub: 'Champagne, ivory, warm neutrals & pastels',
    },
  ]

  return (
    <section id="details" className="details-section" aria-label="Event details and location">
      <div className="details-inner">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <p className="eyebrow">Celebration Details</p>
          <h2 className="section-heading">When &amp; Where</h2>
          <GoldDivider variant="diamond" />
        </motion.div>

        <motion.div
          className="details-panel paper-texture"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="details-grid">
            {detailItems.map((item, idx) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={item.label}
                  className="details-row"
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.65, delay: idx * 0.08 }}
                >
                  <div className="details-row__icon" aria-hidden="true">
                    <Icon size={18} strokeWidth={1.4} />
                  </div>
                  <div className="details-row__text">
                    <span className="details-row__label">{item.label}</span>
                    <p className="details-row__value">{item.value}</p>
                    <p className="details-row__sub">{item.sub}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>

          <div className="details-note">
            <Sparkles size={15} strokeWidth={1.4} className="details-note__icon" aria-hidden="true" />
            <div>
              <span className="details-note__label">Special Instructions</span>
              <p className="details-note__body">{event.specialInstructions}</p>
            </div>
          </div>

          <div className="details-actions">
            <a
              href={event.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold"
            >
              <MapPin size={15} strokeWidth={1.8} />
              View Location
              <ExternalLink size={13} strokeWidth={1.7} />
            </a>

            <button
              type="button"
              className="btn-outline-gold"
              onClick={handleCopyAddress}
            >
              {copied ? <Check size={14} strokeWidth={1.8} /> : <Copy size={14} strokeWidth={1.5} />}
              {copied ? 'Address Copied' : 'Copy Address'}
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
