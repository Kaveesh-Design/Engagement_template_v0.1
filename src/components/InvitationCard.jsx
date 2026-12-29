import React from 'react'
import { motion } from 'framer-motion'
import { FloralCorner, GoldDivider, IntertwinedRings } from './BotanicalOrnaments'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] },
  }),
}

/**
 * Main luxury engagement invitation card inspired by embossed ivory cotton
 * stationery with gold foil borders, botanical corners, and fine typography.
 */
export default function InvitationCard({ data }) {
  const { couple, invitation, event } = data

  return (
    <section id="invitation" className="invitation-section" aria-label="Main invitation card">
      <div className="invitation-wrapper">
        <motion.article
          className="invitation-card paper-texture"
          initial={{ opacity: 0, y: 36, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Decorative double metallic gold frame */}
          <div className="invitation-card__outer-border" aria-hidden="true" />
          <div className="invitation-card__inner-border" aria-hidden="true" />

          {/* Botanical gold floral corners */}
          <FloralCorner position="top-left" />
          <FloralCorner position="top-right" />
          <FloralCorner position="bottom-left" />
          <FloralCorner position="bottom-right" />

          <div className="invitation-card__body">
            {/* Arched crest emblem */}
            <motion.div
              className="invitation-crest"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              custom={0.05}
            >
              <span className="invitation-crest__monogram gold-text">{couple.monogram}</span>
            </motion.div>

            <motion.p
              className="eyebrow invitation-card__blessing"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              custom={0.1}
            >
              {invitation.topBlessing}
            </motion.p>

            <motion.p
              className="invitation-card__family"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              custom={0.15}
            >
              {invitation.familyLine}
            </motion.p>

            <motion.h2
              className="invitation-card__headline"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              custom={0.2}
            >
              {invitation.headline}
            </motion.h2>

            <GoldDivider variant="diamond" className="invitation-card__divider" />

            {/* Couple names centerpiece */}
            <motion.div
              className="invitation-names"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              custom={0.25}
            >
              <span className="invitation-names__person script-accent gold-text">
                {couple.brideName}
              </span>
              <span className="invitation-names__amp" aria-label="and">
                &amp;
              </span>
              <span className="invitation-names__person script-accent gold-text">
                {couple.groomName}
              </span>
            </motion.div>

            <motion.div
              className="invitation-rings-medallion"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              custom={0.3}
            >
              <div className="invitation-rings-medallion__halo" aria-hidden="true" />
              <IntertwinedRings className="invitation-rings-medallion__svg" />
            </motion.div>

            <motion.p
              className="invitation-card__quote"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              custom={0.34}
            >
              &ldquo;{invitation.quote}&rdquo;
            </motion.p>

            <motion.p
              className="invitation-card__copy"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              custom={0.38}
            >
              {invitation.body}
            </motion.p>

            <GoldDivider variant="heart" className="invitation-card__divider" />

            {/* Classic stationery event summary */}
            <motion.dl
              className="invitation-details-grid"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              custom={0.42}
            >
              <div className="invitation-details-grid__item">
                <dt>Date</dt>
                <dd>{event.date}</dd>
              </div>
              <div className="invitation-details-grid__item">
                <dt>Day</dt>
                <dd>{event.day}</dd>
              </div>
              <div className="invitation-details-grid__item">
                <dt>Time</dt>
                <dd>{event.time}</dd>
              </div>
              <div className="invitation-details-grid__item">
                <dt>Venue</dt>
                <dd>{event.venueName}</dd>
              </div>
              <div className="invitation-details-grid__item invitation-details-grid__item--wide">
                <dt>Address</dt>
                <dd>{event.address}</dd>
              </div>
              <div className="invitation-details-grid__item invitation-details-grid__item--wide">
                <dt>Dress Code</dt>
                <dd>{event.dressCode}</dd>
              </div>
            </motion.dl>

            <motion.p
              className="invitation-card__closing"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              custom={0.46}
            >
              {invitation.closingNote}
            </motion.p>
          </div>
        </motion.article>
      </div>
    </section>
  )
}
