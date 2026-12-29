import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Image as ImageIcon, X } from 'lucide-react'
import { GoldDivider } from './BotanicalOrnaments'

/**
 * Editorial couple photo gallery with replaceable image slots.
 * Uses refined ivory-linen matted frames instead of unrelated stock photos
 * until the couple's real photographs are supplied in `invitationData.js`.
 */
export default function CoupleGallery({ data }) {
  const { heading, subtitle, items } = data.gallery
  const [selectedItem, setSelectedItem] = useState(null)

  const featured = items[0]
  const supporting = items.slice(1)

  const renderFrame = (item, extraClass = '', delay = 0) => {
    const hasImage = Boolean(item.imageUrl)

    return (
      <motion.figure
        key={item.id}
        className={`gallery-frame ${extraClass} ${hasImage ? 'has-image' : 'is-placeholder'}`}
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] }}
        onClick={() => hasImage && setSelectedItem(item)}
        style={{ cursor: hasImage ? 'zoom-in' : 'default' }}
      >
        <div className="gallery-frame__mat">
          {/* Delicate gold corner photo mounts */}
          <span className="photo-mount photo-mount--tl" aria-hidden="true" />
          <span className="photo-mount photo-mount--tr" aria-hidden="true" />
          <span className="photo-mount photo-mount--bl" aria-hidden="true" />
          <span className="photo-mount photo-mount--br" aria-hidden="true" />

          <div className="gallery-frame__media">
            {hasImage ? (
              <img
                src={item.imageUrl}
                alt={item.caption}
                loading="lazy"
                className="gallery-frame__img"
              />
            ) : (
              <div className="gallery-placeholder">
                <div className="gallery-placeholder__ring">
                  <ImageIcon size={22} strokeWidth={1.3} />
                </div>
                <span className="gallery-placeholder__label">{item.placeholderLabel}</span>
                <span className="gallery-placeholder__hint">{item.placeholderHint}</span>
              </div>
            )}
          </div>
        </div>

        <figcaption className="gallery-frame__caption">
          <span className="gallery-frame__title">{item.caption}</span>
          <span className="gallery-frame__date">{item.dateLabel}</span>
        </figcaption>
      </motion.figure>
    )
  }

  return (
    <section id="gallery" className="gallery-section" aria-label="Couple photo gallery">
      <div className="gallery-inner">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <p className="eyebrow">Captured Moments</p>
          <h2 className="section-heading">{heading}</h2>
          <p className="section-subtitle">{subtitle}</p>
          <GoldDivider variant="heart" />
        </motion.div>

        <div className="gallery-editorial">
          <div className="gallery-editorial__featured">
            {renderFrame(featured, 'gallery-frame--featured', 0.08)}
          </div>
          <div className="gallery-editorial__grid">
            {supporting.map((item, idx) =>
              renderFrame(
                item,
                idx === 2 ? 'gallery-frame--wide' : 'gallery-frame--portrait',
                0.15 + idx * 0.1
              )
            )}
          </div>
        </div>
      </div>

      {/* Lightbox preview for real uploaded couple photos */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            className="gallery-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedItem(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selectedItem.caption}
          >
            <button
              type="button"
              className="gallery-lightbox__close"
              onClick={() => setSelectedItem(null)}
              aria-label="Close photograph preview"
            >
              <X size={22} strokeWidth={1.5} />
            </button>
            <motion.div
              className="gallery-lightbox__content"
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <img src={selectedItem.imageUrl} alt={selectedItem.caption} />
              <p className="gallery-lightbox__caption">{selectedItem.caption}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
