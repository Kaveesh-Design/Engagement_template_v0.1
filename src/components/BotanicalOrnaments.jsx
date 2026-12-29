import React from 'react'

/**
 * Shared SVG metallic gold gradient definitions.
 * Render once inside App so all ornaments share crisp gradients.
 */
export function GoldSvgDefs() {
  return (
    <svg width="0" height="0" aria-hidden="true" style={{ position: 'absolute' }}>
      <defs>
        <linearGradient id="goldFoilLinear" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#9A7618" />
          <stop offset="28%" stopColor="#D4AF37" />
          <stop offset="52%" stopColor="#F5E5AA" />
          <stop offset="76%" stopColor="#C59B27" />
          <stop offset="100%" stopColor="#8C6A12" />
        </linearGradient>
        <linearGradient id="goldFoilSoft" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#E6C96E" />
          <stop offset="50%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#9A7618" />
        </linearGradient>
        <linearGradient id="roseGoldAccent" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#CFA0A7" />
          <stop offset="50%" stopColor="#B76E79" />
          <stop offset="100%" stopColor="#8E505B" />
        </linearGradient>
        <radialGradient id="diamondGlow" cx="50%" cy="35%" r="60%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="42%" stopColor="#F6F2EA" />
          <stop offset="78%" stopColor="#E2D9C8" />
          <stop offset="100%" stopColor="#BFA883" />
        </radialGradient>
        <radialGradient id="waxGoldGrad" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#F4E29C" />
          <stop offset="32%" stopColor="#D4AF37" />
          <stop offset="70%" stopColor="#A9821E" />
          <stop offset="100%" stopColor="#6F510D" />
        </radialGradient>
      </defs>
    </svg>
  )
}

/**
 * Delicate gold botanical corner sprig inspired by luxury embossed stationery.
 */
export function FloralCorner({ className = '', position = 'top-left' }) {
  const transforms = {
    'top-left': undefined,
    'top-right': 'scale(-1, 1)',
    'bottom-left': 'scale(1, -1)',
    'bottom-right': 'scale(-1, -1)',
  }

  return (
    <svg
      className={`floral-corner floral-corner--${position} ${className}`}
      viewBox="0 0 180 180"
      fill="none"
      aria-hidden="true"
      style={{ transform: transforms[position] }}
    >
      <g stroke="url(#goldFoilLinear)" strokeWidth="1.25" strokeLinecap="round">
        {/* Main sweeping stem */}
        <path d="M16 164 C 22 108, 38 64, 88 32 C 114 16, 144 12, 168 14" />
        {/* Secondary inner tendril */}
        <path d="M24 124 C 48 92, 78 68, 130 56" opacity="0.65" />
        {/* Left delicate leaves */}
        <path d="M26 116 C 10 106, 8 88, 20 80 C 28 92, 30 104, 26 116 Z" fill="rgba(212,175,55,0.12)" />
        <path d="M36 92 C 20 78, 22 58, 36 52 C 42 66, 42 80, 36 92 Z" fill="rgba(212,175,55,0.1)" />
        <path d="M56 64 C 44 46, 48 28, 64 26 C 68 40, 65 54, 56 64 Z" fill="rgba(212,175,55,0.13)" />
        {/* Right delicate leaves */}
        <path d="M38 118 C 56 114, 70 102, 68 88 C 54 92, 42 104, 38 118 Z" fill="rgba(212,175,55,0.09)" />
        <path d="M68 72 C 88 74, 102 64, 106 50 C 90 50, 76 58, 68 72 Z" fill="rgba(212,175,55,0.11)" />
        <path d="M98 44 C 118 48, 134 40, 142 28 C 126 24, 110 30, 98 44 Z" fill="rgba(212,175,55,0.1)" />
        {/* Embossed rose blossom */}
        <g transform="translate(46, 46)">
          <circle cx="0" cy="0" r="14" fill="rgba(255,249,240,0.85)" stroke="url(#goldFoilLinear)" strokeWidth="1.2" />
          <path d="M-7 -2 C -4 -9, 7 -9, 8 -1 C 9 7, -3 10, -8 4" />
          <path d="M-3 -1 C -1 -5, 4 -4, 4 0 C 4 4, -2 5, -4 2" stroke="url(#roseGoldAccent)" strokeWidth="0.95" />
          <circle cx="0.5" cy="0" r="1.4" fill="url(#goldFoilLinear)" stroke="none" />
        </g>
        {/* Baby's breath pearls */}
        <circle cx="116" cy="24" r="2.6" fill="#FFF9F0" stroke="url(#goldFoilLinear)" strokeWidth="1" />
        <circle cx="148" cy="24" r="2.2" fill="url(#goldFoilLinear)" stroke="none" />
        <circle cx="88" cy="60" r="2.2" fill="#FFF9F0" stroke="url(#goldFoilLinear)" strokeWidth="1" />
        <circle cx="26" cy="70" r="2" fill="url(#goldFoilLinear)" stroke="none" />
        <circle cx="72" cy="18" r="1.8" fill="url(#roseGoldAccent)" stroke="none" opacity="0.8" />
        <circle cx="164" cy="15" r="2" fill="url(#goldFoilLinear)" stroke="none" />
        <circle cx="16" cy="158" r="2" fill="url(#goldFoilLinear)" stroke="none" />
      </g>
    </svg>
  )
}

/**
 * Refined gold foil horizontal divider with heart / diamond flourish.
 */
export function GoldDivider({ variant = 'heart', className = '' }) {
  return (
    <div className={`gold-divider ${className}`} aria-hidden="true">
      <span className="gold-divider__line" />
      {variant === 'heart' ? (
        <svg viewBox="0 0 40 24" className="gold-divider__icon" fill="none">
          <path
            d="M20 19.5 C 14 14.8, 9 11.4, 9 7.6 C 9 4.8, 11.3 3, 13.8 3 C 16.2 3, 18.4 4.4, 20 6.8 C 21.6 4.4, 23.8 3, 26.2 3 C 28.7 3, 31 4.8, 31 7.6 C 31 11.4, 26 14.8, 20 19.5 Z"
            stroke="url(#goldFoilLinear)"
            strokeWidth="1.2"
            fill="rgba(212,175,55,0.14)"
          />
          <circle cx="3" cy="12" r="1.5" fill="url(#goldFoilLinear)" />
          <circle cx="37" cy="12" r="1.5" fill="url(#goldFoilLinear)" />
        </svg>
      ) : (
        <svg viewBox="0 0 48 20" className="gold-divider__icon" fill="none">
          <path d="M24 2 L30 10 L24 18 L18 10 Z" stroke="url(#goldFoilLinear)" strokeWidth="1.1" fill="rgba(212,175,55,0.15)" />
          <circle cx="9" cy="10" r="1.6" fill="url(#goldFoilLinear)" />
          <circle cx="39" cy="10" r="1.6" fill="url(#goldFoilLinear)" />
        </svg>
      )}
      <span className="gold-divider__line" />
    </div>
  )
}

/**
 * Intertwined realistic 3D-shaded golden engagement rings SVG.
 * Features a diamond solitaire ring and a solid champagne-gold band
 * with metallic highlights, sparkle rays, and rose-gold inner bevel.
 */
export function IntertwinedRings({ className = '' }) {
  return (
    <svg
      className={`intertwined-rings ${className}`}
      viewBox="0 0 220 140"
      fill="none"
      aria-hidden="true"
    >
      {/* Left band (solid champagne gold ring) */}
      <g>
        <ellipse
          cx="86"
          cy="82"
          rx="39"
          ry="34"
          stroke="url(#goldFoilLinear)"
          strokeWidth="10"
        />
        <ellipse
          cx="86"
          cy="82"
          rx="35.5"
          ry="30.5"
          stroke="#F7EBBF"
          strokeWidth="1.4"
          opacity="0.72"
        />
        <ellipse
          cx="86"
          cy="82"
          rx="42"
          ry="37"
          stroke="#8C6A12"
          strokeWidth="0.9"
          opacity="0.55"
        />
      </g>

      {/* Right band (diamond solitaire ring, intertwined) */}
      <g>
        <ellipse
          cx="134"
          cy="80"
          rx="39"
          ry="34"
          stroke="url(#goldFoilLinear)"
          strokeWidth="8.5"
        />
        <ellipse
          cx="134"
          cy="80"
          rx="36"
          ry="31"
          stroke="url(#roseGoldAccent)"
          strokeWidth="1.3"
          opacity="0.55"
        />
        <ellipse
          cx="134"
          cy="80"
          rx="41.5"
          ry="36.5"
          stroke="#F6E9B9"
          strokeWidth="1.2"
          opacity="0.78"
        />

        {/* Interlock overlap arc so rings truly intertwine */}
        <path
          d="M 103 111 A 39 34 0 0 1 86 116 A 39 34 0 0 1 68 111"
          stroke="url(#goldFoilLinear)"
          strokeWidth="10"
          strokeLinecap="round"
        />
        <path
          d="M 103 108 A 35.5 30.5 0 0 1 68 108"
          stroke="#F7EBBF"
          strokeWidth="1.2"
          opacity="0.7"
          strokeLinecap="round"
        />

        {/* Solitaire prong setting */}
        <g transform="translate(134, 34)">
          <path d="M-8 14 L-4 2 L4 2 L8 14 Z" fill="url(#goldFoilSoft)" stroke="#9A7618" strokeWidth="0.8" />
          {/* Faceted brilliant-cut diamond */}
          <polygon
            points="0,-16 14,-5 9,7 -9,7 -14,-5"
            fill="url(#diamondGlow)"
            stroke="#D4AF37"
            strokeWidth="0.9"
          />
          <polygon points="0,-16 6,-5 0,7 -6,-5" fill="#FFFFFF" opacity="0.75" />
          <line x1="-14" y1="-5" x2="14" y2="-5" stroke="#D9CEBB" strokeWidth="0.8" />
          <line x1="0" y1="-16" x2="0" y2="7" stroke="#FFFFFF" strokeWidth="0.9" opacity="0.9" />
          {/* Sparkle star */}
          <path
            d="M18 -14 L19.2 -9.2 L24 -8 L19.2 -6.8 L18 -2 L16.8 -6.8 L12 -8 L16.8 -9.2 Z"
            fill="#FFFDF5"
          />
          <path
            d="M-19 -6 L-18.3 -3.3 L-15.5 -2.5 L-18.3 -1.7 L-19 1 L-19.7 -1.7 L-22.5 -2.5 L-19.7 -3.3 Z"
            fill="#F6E8B5"
            opacity="0.9"
          />
        </g>
      </g>
    </svg>
  )
}
