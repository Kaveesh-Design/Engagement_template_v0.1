import React, { useState, useCallback, useEffect } from 'react'
import { motion } from 'framer-motion'
import RingBox from './RingBox'
import GoldParticles from './GoldParticles'
import { playRingBoxOpenSound } from '../utils/sound'

/**
 * Subtle ivory & gold botanical corner motif for the dark emerald front page.
 */
function EmeraldCornerFlora({ position }) {
  return (
    <svg
      className={`front-page__corner-ornament front-page__corner-ornament--${position}`}
      viewBox="0 0 220 220"
      fill="none"
      aria-hidden="true"
    >
      <g stroke="url(#goldFoilLinear)" strokeWidth="1.2" strokeLinecap="round">
        <path d="M18 202 C 26 128, 48 76, 114 38 C 148 18, 182 14, 208 16" />
        <path d="M30 148 C 58 108, 96 80, 162 66" opacity="0.6" />
        <path d="M34 134 C 14 120, 14 96, 28 88 C 38 102, 40 118, 34 134 Z" fill="rgba(255,249,240,0.12)" />
        <path d="M52 96 C 34 78, 38 56, 56 50 C 62 68, 60 84, 52 96 Z" fill="rgba(255,249,240,0.1)" />
        <path d="M84 62 C 72 40, 78 20, 96 20 C 98 36, 94 52, 84 62 Z" fill="rgba(212,175,55,0.18)" />
        <path d="M62 114 C 86 112, 104 98, 108 82 C 88 86, 72 98, 62 114 Z" fill="rgba(212,175,55,0.14)" />
        <circle cx="58" cy="56" r="14" fill="rgba(255,249,240,0.18)" stroke="rgba(255,249,240,0.75)" />
        <circle cx="58" cy="56" r="7" fill="none" stroke="url(#goldFoilLinear)" />
        <circle cx="138" cy="28" r="3" fill="#FFF9F0" stroke="none" opacity="0.7" />
        <circle cx="182" cy="22" r="2.4" fill="#F3E2A2" stroke="none" />
        <circle cx="24" cy="188" r="2.4" fill="#F3E2A2" stroke="none" />
      </g>
    </svg>
  )
}

/**
 * Full-screen K&D Moments luxury front page featuring the interactive
 * Three.js dark forest-green velvet octagonal ring box.
 */
export default function FrontPage({
  data,
  backdropImage,
  onUserInteractStartMusic,
  onEnterInvitation,
}) {
  const [isOpening, setIsOpening] = useState(false)
  const [burstCount, setBurstCount] = useState(0)
  const [showVeil, setShowVeil] = useState(false)

  const handleOpen = useCallback(() => {
    if (isOpening) return
    setIsOpening(true)
    setBurstCount((c) => c + 1)
    playRingBoxOpenSound()
    if (onUserInteractStartMusic) onUserInteractStartMusic()
  }, [isOpening, onUserInteractStartMusic])

  const handleRevealComplete = useCallback(() => {
    setShowVeil(true)
    window.setTimeout(() => {
      onEnterInvitation()
    }, 620)
  }, [onEnterInvitation])

  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [])

  return (
    <motion.section
      className={`front-page ${isOpening ? 'is-opening' : ''}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      aria-label="K&D Moments luxury 3D ring box opening screen"
    >
      {/* Rich emerald spotlight & matching botanical silk background image */}
      <div className="front-page__bg" aria-hidden="true">
        {backdropImage && (
          <img
            src={backdropImage}
            alt=""
            className="front-page__bg-img"
          />
        )}
      </div>
      <div className="front-page__spotlight" aria-hidden="true" />

      {/* Subtle ivory botanical corner accents */}
      <EmeraldCornerFlora position="tl" />
      <EmeraldCornerFlora position="tr" />
      <EmeraldCornerFlora position="bl" />
      <EmeraldCornerFlora position="br" />

      {/* Floating champagne-gold dust particles */}
      <GoldParticles
        density={isOpening ? 70 : 44}
        burstTrigger={burstCount}
      />

      {/* Glowing golden light bloom behind rising diamond ring */}
      <motion.div
        className="ring-box-glow"
        animate={
          isOpening
            ? { scale: [0.8, 1.38, 1.75], opacity: [0.35, 0.9, 1] }
            : { scale: [0.92, 1.04, 0.92], opacity: [0.28, 0.44, 0.28] }
        }
        transition={
          isOpening
            ? { duration: 3.4, ease: [0.22, 1, 0.36, 1] }
            : { duration: 5.5, repeat: Infinity, ease: 'easeInOut' }
        }
        aria-hidden="true"
      />

      {/* Genuine 3D Three.js Velvet Ring Box */}
      <RingBox
        isOpening={isOpening}
        onOpenTrigger={handleOpen}
        onRevealComplete={handleRevealComplete}
      />

      {/* Minimal Luxury Typography Layer */}
      <div className="front-page__layout">
        <motion.header
          className="front-page__header"
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: isOpening ? 0.28 : 1, y: 0 }}
          transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="front-page__brand">{data.frontPage.eyebrow}</span>
          <span className="front-page__brand-rule" aria-hidden="true" />
          <h1 className="front-page__title gold-text-bright">
            {data.frontPage.title}
          </h1>
          <p className="front-page__subtitle">{data.frontPage.subtitle}</p>
        </motion.header>

        <motion.div
          className="front-page__footer"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: isOpening ? 0 : 1, y: isOpening ? 16 : 0 }}
          transition={{ duration: 0.75, delay: isOpening ? 0 : 0.45 }}
          style={{ pointerEvents: isOpening ? 'none' : 'auto' }}
        >
          <button
            type="button"
            className="front-page__tap-btn"
            onClick={handleOpen}
          >
            {data.frontPage.instruction}
          </button>
        </motion.div>
      </div>

      {/* Smooth ivory glow veil transitioning into inside invitation */}
      {showVeil && (
        <motion.div
          className="front-page__transition-veil"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        />
      )}
    </motion.section>
  )
}
