import React from 'react'
import { motion } from 'framer-motion'
import { Calendar, Clock, MapPin, RotateCcw } from 'lucide-react'
import GoldParticles from './GoldParticles'
import Countdown from './Countdown'

/**
 * Gold filigree & dark forest-green botanical corner flourish
 * matching uploaded reference image #2.
 */
function CardCornerFlora({ position }) {
  return (
    <svg
      className={`card-floral card-floral--${position}`}
      viewBox="0 0 180 180"
      fill="none"
      aria-hidden="true"
    >
      <g strokeLinecap="round">
        {/* Main sweeping antique gold vine */}
        <path
          d="M16 164 C 22 104, 42 62, 92 30 C 120 14, 148 12, 168 14"
          stroke="url(#goldFoilLinear)"
          strokeWidth="1.4"
        />
        {/* Forest green botanical eucalyptus leaves */}
        <path
          d="M28 118 C 10 104, 10 84, 24 76 C 32 90, 34 104, 28 118 Z"
          fill="rgba(24,61,50,0.22)"
          stroke="#183D32"
          strokeWidth="0.9"
        />
        <path
          d="M66 68 C 86 72, 102 62, 108 46 C 88 46, 74 56, 66 68 Z"
          fill="rgba(24,61,50,0.18)"
          stroke="#183D32"
          strokeWidth="0.9"
        />
        {/* Gold leaves */}
        <path
          d="M40 90 C 24 74, 28 54, 44 48 C 50 64, 48 78, 40 90 Z"
          fill="rgba(212,175,55,0.28)"
          stroke="url(#goldFoilLinear)"
          strokeWidth="1"
        />
        <path
          d="M96 42 C 116 46, 132 38, 140 24 C 122 22, 108 28, 96 42 Z"
          fill="rgba(212,175,55,0.24)"
          stroke="url(#goldFoilLinear)"
          strokeWidth="1"
        />
        {/* Sculpted ivory rose */}
        <g transform="translate(46, 46)">
          <circle cx="0" cy="0" r="14" fill="#FFF9F0" stroke="url(#goldFoilLinear)" strokeWidth="1.2" />
          <path d="M-7 -2 C -4 -9, 7 -9, 8 -1 C 9 7, -3 10, -8 4" stroke="#B68C1E" strokeWidth="1" />
          <path d="M-3 -1 C -1 -5, 4 -4, 4 0 C 4 4, -2 5, -4 2" stroke="#183D32" strokeWidth="0.85" />
          <circle cx="0.5" cy="0" r="1.5" fill="url(#goldFoilLinear)" />
        </g>
        {/* Delicate pearl dots */}
        <circle cx="118" cy="22" r="2.6" fill="#FFF9F0" stroke="url(#goldFoilLinear)" strokeWidth="0.9" />
        <circle cx="150" cy="22" r="2.2" fill="url(#goldFoilLinear)" />
        <circle cx="16" cy="154" r="2" fill="url(#goldFoilLinear)" />
      </g>
    </svg>
  )
}

function OrnateDivider() {
  return (
    <div className="ornate-divider" aria-hidden="true">
      <span className="ornate-divider__line" />
      <svg className="ornate-divider__icon" viewBox="0 0 36 18" fill="none">
        <path
          d="M18 1.5 L24 9 L18 16.5 L12 9 Z"
          stroke="url(#goldFoilLinear)"
          strokeWidth="1.15"
          fill="rgba(212,175,55,0.16)"
        />
        <circle cx="4" cy="9" r="1.6" fill="url(#goldFoilLinear)" />
        <circle cx="32" cy="9" r="1.6" fill="url(#goldFoilLinear)" />
      </svg>
      <span className="ornate-divider__line" />
    </div>
  )
}

const reveal = {
  hidden: { opacity: 0, y: 18 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] },
  }),
}

/**
 * Inside printed luxury engagement invitation card inspired by
 * uploaded reference image #2, paired with live countdown.
 */
export default function InvitationPage({ data, backdropImage, onReplay }) {
  const { brand, invitation, event } = data

  return (
    <motion.main
      className="invitation-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Matching luxury ivory silk & botanical flatlay background (mobile-safe) */}
      {backdropImage && (
        <div className="invitation-page__bg" aria-hidden="true">
          <img
            src={backdropImage}
            alt=""
            className="invitation-page__bg-img"
          />
        </div>
      )}
      <div className="invitation-page__wash" aria-hidden="true" />
      <GoldParticles density={28} className="invitation-page__particles" />

      <div className="invitation-container">
        <motion.article
          className="luxury-card"
          initial={{ opacity: 0, y: 30, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="luxury-card__border-outer" aria-hidden="true" />
          <div className="luxury-card__border-inner" aria-hidden="true" />

          <CardCornerFlora position="tl" />
          <CardCornerFlora position="tr" />
          <CardCornerFlora position="bl" />
          <CardCornerFlora position="br" />

          <div className="luxury-card__content">
            <motion.span
              className="luxury-card__brand"
              variants={reveal}
              initial="hidden"
              animate="visible"
              custom={0.08}
            >
              {brand}
            </motion.span>

            <motion.p
              className="luxury-card__eyebrow"
              variants={reveal}
              initial="hidden"
              animate="visible"
              custom={0.14}
            >
              {invitation.smallHeading}
            </motion.p>

            <motion.h1
              className="luxury-card__title"
              variants={reveal}
              initial="hidden"
              animate="visible"
              custom={0.2}
            >
              {invitation.mainTitle}
            </motion.h1>

            <OrnateDivider />

            <motion.div
              className="luxury-card__message"
              variants={reveal}
              initial="hidden"
              animate="visible"
              custom={0.28}
            >
              <p>{invitation.messageLine1}</p>
              <p>{invitation.messageLine2}</p>
            </motion.div>

            {/* Couple names matching reference #2 script typography */}
            <motion.div
              className="couple-names"
              variants={reveal}
              initial="hidden"
              animate="visible"
              custom={0.38}
            >
              <span className="couple-names__item gold-text">{invitation.brideName}</span>
              <span className="couple-names__amp" aria-label="and">
                &amp;
              </span>
              <span className="couple-names__item gold-text">{invitation.groomName}</span>
            </motion.div>

            <OrnateDivider />

            {/* Clean event details layout */}
            <motion.div
              className="event-details"
              variants={reveal}
              initial="hidden"
              animate="visible"
              custom={0.48}
            >
              <div className="event-detail">
                <Calendar size={17} strokeWidth={1.5} className="event-detail__icon" aria-hidden="true" />
                <span className="event-detail__label">Date</span>
                <p className="event-detail__value">{event.date}</p>
              </div>

              <div className="event-detail">
                <Clock size={17} strokeWidth={1.5} className="event-detail__icon" aria-hidden="true" />
                <span className="event-detail__label">Time</span>
                <p className="event-detail__value">{event.time}</p>
              </div>

              <div className="event-detail">
                <MapPin size={17} strokeWidth={1.5} className="event-detail__icon" aria-hidden="true" />
                <span className="event-detail__label">Venue</span>
                <p className="event-detail__value">{event.venue}</p>
              </div>

              <div className="event-detail">
                <MapPin size={17} strokeWidth={1.5} className="event-detail__icon" aria-hidden="true" />
                <span className="event-detail__label">Location</span>
                <p className="event-detail__value">{event.location}</p>
              </div>
            </motion.div>
          </div>
        </motion.article>

        {/* Live countdown timer */}
        <Countdown targetDateISO={event.targetDateISO} />

        {/* Subtle closing signature & replay trigger */}
        <footer className="invitation-footer">
          <p className="invitation-footer__brand">{brand}</p>
          <button type="button" className="replay-btn" onClick={onReplay}>
            <RotateCcw size={12} strokeWidth={1.6} />
            Open Ring Box Again
          </button>
        </footer>
      </div>
    </motion.main>
  )
}
