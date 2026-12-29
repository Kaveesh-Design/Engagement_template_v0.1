import React, { useState, useCallback, useEffect } from 'react'
import { motion } from 'framer-motion'
import LuxuryEnvelope from './LuxuryEnvelope'
import GoldParticles from './GoldParticles'
import { playEnvelopeOpenSound } from '../utils/sound'

/**
 * Full-screen cinematic 3D opening experience.
 * Sequence:
 *  1. Soft warm ivory & champagne floral atmosphere fades in.
 *  2. Ambient golden bokeh dust gently drifts.
 *  3. Realistic 3D ivory envelope enters center stage.
 *  4. Editorial heading & "OPEN YOUR INVITATION ♡" button appear.
 *  5. Clicking triggers subtle sound, wax seal break, flap opening,
 *     card emergence, golden sparkle burst, intertwined rings reveal,
 *     and smooth transition into the main invitation.
 */
export default function OpeningScreen({ data, backdropImage, onComplete }) {
  const [stage, setStage] = useState('closed') // 'closed' | 'opening' | 'revealed'
  const [burstCount, setBurstCount] = useState(0)

  const handleOpen = useCallback(() => {
    if (stage !== 'closed') return
    playEnvelopeOpenSound()
    setBurstCount((c) => c + 1)
    setStage('opening')

    window.setTimeout(() => {
      setStage('revealed')
    }, 1050)

    window.setTimeout(() => {
      onComplete()
    }, 2600)
  }, [stage, onComplete])

  // Prevent background scrolling while opening screen is mounted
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
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03, filter: 'blur(6px)' }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      aria-label="Engagement invitation opening screen"
    >
      {/* Background atmospheric image or warm champagne fallback */}
      <motion.div
        className="opening-screen__bg"
        initial={{ opacity: 0, scale: 1.06 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
        style={
          backdropImage
            ? { backgroundImage: `url(${backdropImage})` }
            : undefined
        }
        aria-hidden="true"
      />

      {/* Soft cinematic vignette & depth-of-field warmth */}
      <div className="opening-screen__vignette" aria-hidden="true" />
      <div className="opening-screen__halo" aria-hidden="true" />

      {/* Golden bokeh & sparkle burst canvas */}
      <GoldParticles density={52} burstTrigger={burstCount} className="opening-screen__particles" />

      <div className="opening-screen__content">
        <motion.div
          className="opening-screen__header"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: stage === 'closed' ? 1 : 0.35, y: 0 }}
          transition={{ duration: 0.95, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="eyebrow">{data.opening.eyebrow}</p>
          <h1 className="opening-screen__subtitle script-accent gold-text">
            {data.opening.subtitle}
          </h1>
        </motion.div>

        <LuxuryEnvelope
          stage={stage}
          monogram={data.couple.monogram}
          brideName={data.couple.brideName}
          groomName={data.couple.groomName}
          onSealClick={handleOpen}
        />

        <motion.div
          className="opening-screen__action"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: stage === 'closed' ? 1 : 0, y: stage === 'closed' ? 0 : 12 }}
          transition={{ duration: 0.75, delay: stage === 'closed' ? 0.55 : 0 }}
          style={{ pointerEvents: stage === 'closed' ? 'auto' : 'none' }}
        >
          <button
            type="button"
            className="btn-gold opening-screen__cta"
            onClick={handleOpen}
          >
            {data.opening.ctaLabel}
          </button>
          <p className="opening-screen__hint">Tap the wax seal or button to open</p>
        </motion.div>

        {stage !== 'closed' && (
          <motion.button
            type="button"
            className="opening-screen__skip"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.78 }}
            transition={{ delay: 0.3 }}
            onClick={onComplete}
          >
            Continue to Invitation →
          </motion.button>
        )}
      </div>
    </motion.section>
  )
}
