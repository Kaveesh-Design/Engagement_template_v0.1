import React, { useState, useCallback, useEffect } from 'react'
import { motion } from 'framer-motion'
import RingsToHeart from './RingsToHeart'
import GoldParticles from './GoldParticles'
import { playEnvelopeOpenSound } from '../utils/sound'

/**
 * Full-screen cinematic front opening experience.
 * - Luxury engagement-themed background image with soft bokeh warmth.
 * - Heartfelt welcome message to visitors.
 * - Two continuously rotating golden engagement rings in the center.
 * - Clicking the rings (or CTA) plays a soft chime, emits golden sparkles,
 *   unites the two rings into a glowing golden heart, and glides smoothly
 *   into the inside invitation.
 */
export default function OpeningScreen({ data, backdropImage, onComplete }) {
  const [stage, setStage] = useState('idle') // 'idle' | 'heart' | 'transitioning'
  const [burstCount, setBurstCount] = useState(0)

  const handleOpen = useCallback(() => {
    if (stage !== 'idle') return
    playEnvelopeOpenSound()
    setBurstCount((c) => c + 1)
    setStage('heart')

    window.setTimeout(() => {
      setStage('transitioning')
    }, 1500)

    window.setTimeout(() => {
      onComplete()
    }, 2250)
  }, [stage, onComplete])

  useEffect(() => {
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prevOverflow
    }
  }, [])

  return (
    <motion.section
      className="opening-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: stage === 'transitioning' ? 0 : 1 }}
      exit={{ opacity: 0, scale: 1.04, filter: 'blur(6px)' }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      aria-label="Engagement invitation opening screen"
    >
      {/* Full-bleed luxury engagement background image */}
      <motion.div
        className="opening-screen__bg"
        initial={{ opacity: 0, scale: 1.06 }}
        animate={{ opacity: 1, scale: stage === 'heart' ? 1.03 : 1 }}
        transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
        style={
          backdropImage
            ? { backgroundImage: `url(${backdropImage})` }
            : undefined
        }
        aria-hidden="true"
      />

      <div className="opening-screen__vignette" aria-hidden="true" />
      <div className="opening-screen__halo" aria-hidden="true" />

      {/* Golden bokeh & sparkle burst canvas */}
      <GoldParticles density={56} burstTrigger={burstCount} className="opening-screen__particles" />

      <div className="opening-screen__content">
        <motion.header
          className="opening-screen__header"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: stage === 'idle' ? 1 : 0.45, y: 0 }}
          transition={{ duration: 0.95, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="eyebrow">{data.opening.eyebrow}</p>
          <h1 className="opening-screen__subtitle script-accent gold-text">
            {data.opening.subtitle}
          </h1>
          <p className="opening-screen__welcome">{data.opening.visitorMessage}</p>
        </motion.header>

        <RingsToHeart stage={stage} onClick={handleOpen} />

        <motion.div
          className="opening-screen__action"
          initial={{ opacity: 0, y: 14 }}
          animate={{
            opacity: stage === 'idle' ? 1 : 0,
            y: stage === 'idle' ? 0 : 12,
          }}
          transition={{ duration: 0.7, delay: stage === 'idle' ? 0.5 : 0 }}
          style={{ pointerEvents: stage === 'idle' ? 'auto' : 'none' }}
        >
          <button
            type="button"
            className="btn-gold opening-screen__cta"
            onClick={handleOpen}
          >
            {data.opening.ctaLabel}
          </button>
          <p className="opening-screen__hint">Click the two rings to form a heart &amp; enter</p>
        </motion.div>

        {stage !== 'idle' && (
          <motion.button
            type="button"
            className="opening-screen__skip"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.8 }}
            transition={{ delay: 0.25 }}
            onClick={onComplete}
          >
            Enter Invitation →
          </motion.button>
        )}
      </div>
    </motion.section>
  )
}
