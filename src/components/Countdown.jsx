import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { GoldDivider } from './BotanicalOrnaments'

function computeTimeLeft(targetISO) {
  const target = new Date(targetISO).getTime()
  const now = Date.now()

  if (Number.isNaN(target)) {
    return { valid: false, finished: false, days: 0, hours: 0, minutes: 0, seconds: 0 }
  }

  const diff = target - now
  if (diff <= 0) {
    return { valid: true, finished: true, days: 0, hours: 0, minutes: 0, seconds: 0 }
  }

  return {
    valid: true,
    finished: false,
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  }
}

function pad(n) {
  return String(n).padStart(2, '0')
}

function TimeUnit({ value, label }) {
  const formatted = label === 'DAYS' ? String(value).padStart(2, '0') : pad(value)
  return (
    <div className="countdown-unit">
      <div className="countdown-unit__value-wrap">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={formatted}
            className="countdown-unit__value gold-text"
            initial={{ y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -12, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            {formatted}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="countdown-unit__label">{label}</span>
    </div>
  )
}

/**
 * Live countdown section updating automatically every second.
 */
export default function Countdown({ data }) {
  const [timeLeft, setTimeLeft] = useState(() => computeTimeLeft(data.event.targetDateISO))

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(computeTimeLeft(data.event.targetDateISO))
    }, 1000)
    return () => window.clearInterval(timer)
  }, [data.event.targetDateISO])

  return (
    <section id="countdown" className="countdown-section" aria-label="Countdown to the engagement">
      <motion.div
        className="countdown-inner"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="eyebrow">Counting Down To Forever</p>
        <h2 className="section-heading countdown-heading">Save The Date</h2>
        <p className="countdown-target">{data.event.targetDateLabel}</p>

        <GoldDivider variant="diamond" />

        {timeLeft.finished ? (
          <div className="countdown-finished">
            <p className="script-accent gold-text countdown-finished__title">
              Today Is The Day!
            </p>
            <p className="section-subtitle">
              We are celebrating the beginning of our forever right now.
            </p>
          </div>
        ) : (
          <div className="countdown-grid" role="timer" aria-live="off">
            <TimeUnit value={timeLeft.days} label="DAYS" />
            <span className="countdown-sep" aria-hidden="true" />
            <TimeUnit value={timeLeft.hours} label="HOURS" />
            <span className="countdown-sep" aria-hidden="true" />
            <TimeUnit value={timeLeft.minutes} label="MINUTES" />
            <span className="countdown-sep" aria-hidden="true" />
            <TimeUnit value={timeLeft.seconds} label="SECONDS" />
          </div>
        )}
      </motion.div>
    </section>
  )
}
