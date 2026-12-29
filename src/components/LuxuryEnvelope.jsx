import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { IntertwinedRings } from './BotanicalOrnaments'

/**
 * Realistic 3D CSS-perspective luxury engagement envelope.
 * Inspired by ivory cotton paper, metallic champagne-gold foil interior liner,
 * and engraved antique gold wax seal.
 *
 * stage: 'closed' | 'opening' | 'revealed'
 */
export default function LuxuryEnvelope({
  stage = 'closed',
  monogram = 'B & G',
  brideName = '[BRIDE NAME]',
  groomName = '[GROOM NAME]',
  onSealClick,
}) {
  const isOpen = stage === 'opening' || stage === 'revealed'
  const showRings = stage === 'opening' || stage === 'revealed'

  return (
    <motion.div
      className="envelope-stage"
      initial={{ opacity: 0, scale: 0.9, y: 28 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 1.05, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Floating ambient shadow underneath envelope */}
      <div className={`envelope-floor-shadow ${isOpen ? 'is-open' : ''}`} aria-hidden="true" />

      <div
        className={`luxury-envelope ${isOpen ? 'is-open' : ''}`}
        role="button"
        tabIndex={0}
        aria-label="Open your engagement invitation envelope"
        onClick={() => {
          if (stage === 'closed' && onSealClick) onSealClick()
        }}
        onKeyDown={(e) => {
          if ((e.key === 'Enter' || e.key === ' ') && stage === 'closed' && onSealClick) {
            e.preventDefault()
            onSealClick()
          }
        }}
      >
        {/* Envelope inner back body with shimmering champagne-gold liner */}
        <div className="envelope-back">
          <div className="envelope-gold-liner" aria-hidden="true" />
          <div className="envelope-inner-border" aria-hidden="true" />
        </div>

        {/* Emerging luxury invitation card */}
        <motion.div
          className="envelope-card"
          initial={false}
          animate={
            stage === 'revealed'
              ? { y: '-56%', scale: 1.02, opacity: 1 }
              : stage === 'opening'
                ? { y: '-34%', scale: 1, opacity: 1 }
                : { y: '0%', scale: 0.97, opacity: 0.98 }
          }
          transition={{
            duration: 1.15,
            delay: stage === 'opening' ? 0.48 : 0,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <div className="envelope-card__frame">
            <span className="envelope-card__eyebrow">You Are Invited</span>
            <p className="envelope-card__names script-accent gold-text">
              {brideName}
              <span className="envelope-card__amp">&amp;</span>
              {groomName}
            </p>
            <div className="envelope-card__rule" aria-hidden="true" />
            <span className="envelope-card__sub">Engagement Celebration</span>
          </div>
        </motion.div>

        {/* Left & right angled paper folds */}
        <div className="envelope-flap-left" aria-hidden="true" />
        <div className="envelope-flap-right" aria-hidden="true" />

        {/* Bottom front pocket fold with fine metallic gold border */}
        <div className="envelope-pocket" aria-hidden="true">
          <svg
            className="envelope-pocket__border"
            viewBox="0 0 420 260"
            preserveAspectRatio="none"
          >
            <polyline
              points="4,4 210,152 416,4"
              fill="none"
              stroke="url(#goldFoilLinear)"
              strokeWidth="1.6"
              opacity="0.72"
            />
            <polyline
              points="14,10 210,144 406,10"
              fill="none"
              stroke="url(#goldFoilLinear)"
              strokeWidth="0.7"
              opacity="0.48"
            />
          </svg>
        </div>

        {/* Top triangular flap rotating open in 3D */}
        <motion.div
          className="envelope-flap-top"
          initial={false}
          animate={{ rotateX: isOpen ? 176 : 0 }}
          transition={{ duration: 0.9, ease: [0.32, 0.08, 0.22, 1] }}
          style={{
            transformOrigin: 'top center',
            zIndex: isOpen ? 1 : 6,
          }}
        >
          <div className="envelope-flap-top__front">
            <svg
              className="envelope-flap-top__gold-trim"
              viewBox="0 0 420 156"
              preserveAspectRatio="none"
            >
              <polyline
                points="6,2 210,150 414,2"
                fill="none"
                stroke="url(#goldFoilLinear)"
                strokeWidth="1.7"
              />
              <polyline
                points="18,4 210,140 402,4"
                fill="none"
                stroke="url(#goldFoilLinear)"
                strokeWidth="0.65"
                opacity="0.55"
              />
            </svg>
          </div>
          <div className="envelope-flap-top__inner-liner" aria-hidden="true" />
        </motion.div>

        {/* Engraved antique gold wax seal */}
        <AnimatePresence>
          {stage === 'closed' && (
            <motion.div
              className="wax-seal"
              initial={{ scale: 0.92, opacity: 1 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{
                scale: 1.38,
                opacity: 0,
                rotate: -14,
                filter: 'blur(3px)',
              }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.96 }}
            >
              <div className="wax-seal__rim">
                <div className="wax-seal__inner">
                  <span className="wax-seal__monogram">{monogram}</span>
                </div>
              </div>
              <span className="wax-seal__sheen" aria-hidden="true" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Intertwined 3D rotating golden engagement rings floating above card */}
        <AnimatePresence>
          {showRings && (
            <motion.div
              className="envelope-rings-reveal"
              initial={{ opacity: 0, y: 24, scale: 0.65, rotateY: -36 }}
              animate={{ opacity: 1, y: -62, scale: 1, rotateY: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 1.05, delay: 0.58, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.div
                animate={{ rotateY: [0, 14, 0, -14, 0], y: [0, -6, 0] }}
                transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
              >
                <IntertwinedRings className="envelope-rings-svg" />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}
