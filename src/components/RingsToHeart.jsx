import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'

/**
 * Interactive 3D-inspired golden engagement rings centerpiece.
 * - Idle state: two exquisite metallic gold rings gently rotate and shimmer
 *   in orbit with soft golden light rays and floating diamond sparkles.
 * - Heart morph state (`stage === 'heart'`): the two rings gracefully glide,
 *   tilt to ±42°, interlock symmetrically, and illuminate a sculpted golden
 *   heart halo that blooms across the center before entering the invitation.
 */
export default function RingsToHeart({ stage = 'idle', onClick }) {
  const isHeart = stage === 'heart' || stage === 'transitioning'

  return (
    <motion.div
      className={`rings-hero ${isHeart ? 'is-heart' : ''}`}
      initial={{ opacity: 0, scale: 0.84 }}
      animate={{ opacity: 1, scale: isHeart ? 1.08 : 1 }}
      transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
      role="button"
      tabIndex={0}
      aria-label="Click the two golden engagement rings to form a heart and open your invitation"
      onClick={() => {
        if (stage === 'idle' && onClick) onClick()
      }}
      onKeyDown={(e) => {
        if ((e.key === 'Enter' || e.key === ' ') && stage === 'idle' && onClick) {
          e.preventDefault()
          onClick()
        }
      }}
      whileHover={stage === 'idle' ? { scale: 1.045 } : undefined}
      whileTap={stage === 'idle' ? { scale: 0.98 } : undefined}
    >
      {/* Luminous breathing halo */}
      <motion.div
        className="rings-hero__halo"
        animate={
          isHeart
            ? { scale: [1, 1.38, 1.24], opacity: [0.65, 1, 0.88] }
            : { scale: [0.96, 1.08, 0.96], opacity: [0.5, 0.78, 0.5] }
        }
        transition={
          isHeart
            ? { duration: 1.25, ease: [0.22, 1, 0.36, 1] }
            : { duration: 4.6, repeat: Infinity, ease: 'easeInOut' }
        }
        aria-hidden="true"
      />

      {/* Subtle rotating orbital ring frame */}
      <motion.svg
        className="rings-hero__orbit"
        viewBox="0 0 320 320"
        fill="none"
        animate={{ rotate: 360, opacity: isHeart ? 0 : 0.65 }}
        transition={{
          rotate: { duration: 28, repeat: Infinity, ease: 'linear' },
          opacity: { duration: 0.6 },
        }}
        aria-hidden="true"
      >
        <circle
          cx="160"
          cy="160"
          r="142"
          stroke="url(#goldFoilLinear)"
          strokeWidth="0.7"
          strokeDasharray="3 10"
        />
        <circle
          cx="160"
          cy="160"
          r="128"
          stroke="url(#goldFoilLinear)"
          strokeWidth="0.5"
          opacity="0.5"
        />
        <circle cx="160" cy="18" r="3" fill="#F5E5AA" />
        <circle cx="302" cy="160" r="2.2" fill="#D4AF37" />
        <circle cx="160" cy="302" r="2.6" fill="#F5E5AA" />
        <circle cx="18" cy="160" r="2" fill="#D4AF37" />
      </motion.svg>

      {/* Main SVG composition: two sculpted gold rings morphing into a heart */}
      <svg className="rings-hero__svg" viewBox="0 0 360 280" fill="none">
        <defs>
          <linearGradient id="heroGoldBand" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8C6711" />
            <stop offset="22%" stopColor="#D4AF37" />
            <stop offset="48%" stopColor="#FFF2BF" />
            <stop offset="72%" stopColor="#C89E26" />
            <stop offset="100%" stopColor="#87620E" />
          </linearGradient>
          <linearGradient id="heroRoseInner" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#E4B9BF" />
            <stop offset="50%" stopColor="#B76E79" />
            <stop offset="100%" stopColor="#8A4D57" />
          </linearGradient>
          <radialGradient id="heroHeartGlow" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#FFF7D6" stopOpacity="0.92" />
            <stop offset="45%" stopColor="#E8C75F" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#B76E79" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Glowing sculpted golden heart blooming behind the converged rings */}
        <motion.path
          d="M180 238 C 120 198, 66 154, 66 102 C 66 64, 96 36, 134 36 C 156 36, 171 48, 180 68 C 189 48, 204 36, 226 36 C 264 36, 294 64, 294 102 C 294 154, 240 198, 180 238 Z"
          fill="url(#heroHeartGlow)"
          initial={{ scale: 0.4, opacity: 0 }}
          animate={
            isHeart
              ? { scale: 1.02, opacity: 1 }
              : { scale: 0.5, opacity: 0 }
          }
          transition={{ duration: 0.95, delay: isHeart ? 0.22 : 0, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: '180px 136px' }}
        />

        {/* Animated drawn gold heart line */}
        <motion.path
          d="M180 234 C 122 195, 72 152, 72 103 C 72 68, 99 42, 134 42 C 155 42, 170 53, 180 73 C 190 53, 205 42, 226 42 C 261 42, 288 68, 288 103 C 288 152, 238 195, 180 234 Z"
          stroke="url(#heroGoldBand)"
          strokeWidth="3.2"
          strokeLinecap="round"
          fill="none"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={
            isHeart
              ? { pathLength: 1, opacity: 1 }
              : { pathLength: 0, opacity: 0 }
          }
          transition={{
            pathLength: { duration: 1.05, delay: isHeart ? 0.16 : 0, ease: [0.22, 1, 0.36, 1] },
            opacity: { duration: 0.35, delay: isHeart ? 0.12 : 0 },
          }}
        />

        {/* LEFT RING — solid brushed champagne gold band */}
        <motion.g
          style={{ transformOrigin: '132px 136px' }}
          initial={false}
          animate={
            isHeart
              ? { x: 10, y: -14, rotate: -40, scale: 0.96 }
              : { x: 0, y: [0, -7, 0], rotate: [0, 360], scale: 1 }
          }
          transition={
            isHeart
              ? { duration: 0.95, ease: [0.22, 1, 0.36, 1] }
              : {
                  rotate: { duration: 16, repeat: Infinity, ease: 'linear' },
                  y: { duration: 4.5, repeat: Infinity, ease: 'easeInOut' },
                }
          }
        >
          <ellipse cx="132" cy="136" rx="58" ry="62" stroke="url(#heroGoldBand)" strokeWidth="14" />
          <ellipse cx="132" cy="136" rx="53" ry="57" stroke="#FFF6D2" strokeWidth="1.8" opacity="0.82" />
          <ellipse cx="132" cy="136" rx="63.5" ry="67.5" stroke="#85600E" strokeWidth="1" opacity="0.52" />
          {/* Rose-gold inner rim gleam */}
          <ellipse cx="132" cy="136" rx="49.5" ry="53.5" stroke="url(#heroRoseInner)" strokeWidth="1.2" opacity="0.45" />
          {/* Specular traveling highlight */}
          <path
            d="M84 106 A 58 62 0 0 1 132 74"
            stroke="#FFFFFF"
            strokeWidth="3.2"
            strokeLinecap="round"
            opacity="0.72"
          />
        </motion.g>

        {/* RIGHT RING — diamond solitaire engagement ring */}
        <motion.g
          style={{ transformOrigin: '228px 136px' }}
          initial={false}
          animate={
            isHeart
              ? { x: -10, y: -14, rotate: 40, scale: 0.96 }
              : { x: 0, y: [0, 7, 0], rotate: [0, -360], scale: 1 }
          }
          transition={
            isHeart
              ? { duration: 0.95, ease: [0.22, 1, 0.36, 1] }
              : {
                  rotate: { duration: 16, repeat: Infinity, ease: 'linear' },
                  y: { duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.4 },
                }
          }
        >
          <ellipse cx="228" cy="136" rx="58" ry="62" stroke="url(#heroGoldBand)" strokeWidth="11.5" />
          <ellipse cx="228" cy="136" rx="54" ry="58" stroke="url(#heroRoseInner)" strokeWidth="1.5" opacity="0.58" />
          <ellipse cx="228" cy="136" rx="62.5" ry="66.5" stroke="#FFF4C8" strokeWidth="1.6" opacity="0.78" />
          <path
            d="M228 74 A 58 62 0 0 1 278 106"
            stroke="#FFFFFF"
            strokeWidth="2.8"
            strokeLinecap="round"
            opacity="0.72"
          />

          {/* Solitaire crown setting + brilliant faceted diamond */}
          <g transform="translate(228, 60)">
            <path d="M-11 16 L-5 2 L5 2 L11 16 Z" fill="url(#goldFoilSoft)" stroke="#8F6A12" strokeWidth="0.9" />
            <polygon
              points="0,-20 18,-6 11,9 -11,9 -18,-6"
              fill="url(#diamondGlow)"
              stroke="#D4AF37"
              strokeWidth="1"
            />
            <polygon points="0,-20 8,-6 0,9 -8,-6" fill="#FFFFFF" opacity="0.82" />
            <line x1="-18" y1="-6" x2="18" y2="-6" stroke="#DFD4C0" strokeWidth="0.9" />
            <line x1="0" y1="-20" x2="0" y2="9" stroke="#FFFFFF" strokeWidth="1.1" opacity="0.95" />
            {/* Diamond sparkle cross */}
            <path
              d="M20 -18 L21.6 -12.6 L27 -11 L21.6 -9.4 L20 -4 L18.4 -9.4 L13 -11 L18.4 -12.6 Z"
              fill="#FFFFFF"
            />
          </g>
        </motion.g>

        {/* Central glowing spark burst right where the rings kiss into a heart */}
        <AnimatePresence>
          {isHeart && (
            <motion.g
              transform="translate(180, 128)"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: [0, 1.35, 1], opacity: [0, 1, 0.9] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <path
                d="M0 -34 L4.5 -4.5 L34 0 L4.5 4.5 L0 34 L-4.5 4.5 L-34 0 L-4.5 -4.5 Z"
                fill="#FFFDF2"
              />
              <circle cx="0" cy="0" r="10" fill="#FFF7D6" opacity="0.92" />
            </motion.g>
          )}
        </AnimatePresence>
      </svg>

      {/* Center prompt badge inside idle state */}
      <AnimatePresence mode="wait">
        {!isHeart ? (
          <motion.span
            key="tap-label"
            className="rings-hero__tap"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.65, 1, 0.65] }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{
              opacity: { duration: 2.8, repeat: Infinity, ease: 'easeInOut' },
            }}
          >
            Touch The Rings
          </motion.span>
        ) : (
          <motion.span
            key="heart-label"
            className="rings-hero__tap rings-hero__tap--heart script-accent gold-text"
            initial={{ opacity: 0, y: 8, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.35 }}
          >
            Forever Begins…
          </motion.span>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
