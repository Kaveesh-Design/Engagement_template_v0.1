import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

function getTimeRemaining(targetISO) {
  const target = new Date(targetISO).getTime()
  const now = Date.now()
  if (Number.isNaN(target) || target <= now) {
    return { finished: true, days: 0, hours: 0, minutes: 0, seconds: 0 }
  }
  const diff = target - now
  return {
    finished: false,
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  }
}

function CountdownUnit({ value, label }) {
  const display = String(value).padStart(2, '0')
  return (
    <div className="countdown-unit">
      <div className="countdown-unit__num-wrap">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={display}
            className="countdown-unit__num gold-text"
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -10, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            {display}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="countdown-unit__label">{label}</span>
    </div>
  )
}

/**
 * Live countdown section with champagne-gold numerals and forest-green labels.
 */
export default function Countdown({ targetDateISO }) {
  const [timeLeft, setTimeLeft] = useState(() => getTimeRemaining(targetDateISO))

  useEffect(() => {
    const id = window.setInterval(() => {
      setTimeLeft(getTimeRemaining(targetDateISO))
    }, 1000)
    return () => window.clearInterval(id)
  }, [targetDateISO])

  return (
    <motion.section
      className="countdown-card"
      aria-label="Countdown to engagement celebration"
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    >
      <h2 className="countdown-card__heading">Counting Down To Our Celebration</h2>

      {timeLeft.finished ? (
        <div className="countdown-complete">
          <p className="countdown-complete__script gold-text">Today Is The Day!</p>
          <p className="countdown-complete__text">
            We are celebrating the beginning of our forever together.
          </p>
        </div>
      ) : (
        <div className="countdown-grid" role="timer" aria-live="off">
          <CountdownUnit value={timeLeft.days} label="Days" />
          <span className="countdown-divider" aria-hidden="true" />
          <CountdownUnit value={timeLeft.hours} label="Hours" />
          <span className="countdown-divider" aria-hidden="true" />
          <CountdownUnit value={timeLeft.minutes} label="Minutes" />
          <span className="countdown-divider" aria-hidden="true" />
          <CountdownUnit value={timeLeft.seconds} label="Seconds" />
        </div>
      )}
    </motion.section>
  )
}
