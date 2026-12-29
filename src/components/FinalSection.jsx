import React from 'react'
import { motion } from 'framer-motion'
import { RotateCcw } from 'lucide-react'
import { FloralCorner, GoldDivider, IntertwinedRings } from './BotanicalOrnaments'
import GoldParticles from './GoldParticles'

/**
 * Romantic closing section with glowing intertwined rings,
 * floating golden particles, botanical corners, and replay option.
 */
export default function FinalSection({ data, onReplayOpening }) {
  return (
    <footer className="final-section" aria-label="Closing invitation message">
      <GoldParticles density={34} className="final-section__particles" />

      <FloralCorner position="top-left" className="final-corner" />
      <FloralCorner position="top-right" className="final-corner" />
      <FloralCorner position="bottom-left" className="final-corner" />
      <FloralCorner position="bottom-right" className="final-corner" />

      <motion.div
        className="final-inner"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="final-rings-wrap">
          <div className="final-rings-glow" aria-hidden="true" />
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <IntertwinedRings className="final-rings-svg" />
          </motion.div>
        </div>

        <p className="eyebrow final-eyebrow">{data.theme}</p>
        <h2 className="section-heading final-heading">{data.final.heading}</h2>
        <p className="section-subtitle final-message">{data.final.message}</p>

        <GoldDivider variant="heart" />

        <p className="final-names script-accent gold-text">
          {data.couple.brideName} <span className="final-names__amp">&amp;</span>{' '}
          {data.couple.groomName}
        </p>

        {onReplayOpening && (
          <button
            type="button"
            className="btn-outline-gold final-replay"
            onClick={onReplayOpening}
          >
            <RotateCcw size={13} strokeWidth={1.6} />
            Replay Envelope Opening
          </button>
        )}

        <p className="final-credit">With love &amp; gratitude</p>
      </motion.div>
    </footer>
  )
}
