import React, { useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { invitationData } from './data/invitationData'
import openingBackdrop from './assets/images/opening-backdrop.jpg'
import { GoldSvgDefs } from './components/BotanicalOrnaments'
import OpeningScreen from './components/OpeningScreen'
import InvitationCard from './components/InvitationCard'
import Countdown from './components/Countdown'
import CoupleGallery from './components/CoupleGallery'
import EventDetails from './components/EventDetails'
import RSVPForm from './components/RSVPForm'
import FinalSection from './components/FinalSection'
import MusicPlayer from './components/MusicPlayer'

export default function App() {
  const [isOpened, setIsOpened] = useState(false)

  const handleOpenComplete = () => {
    setIsOpened(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleReplayOpening = () => {
    setIsOpened(false)
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  return (
    <MotionConfig reducedMotion="user">
      <GoldSvgDefs />

      <AnimatePresence>
        {!isOpened && (
          <OpeningScreen
            key="opening-screen"
            data={invitationData}
            backdropImage={openingBackdrop}
            onComplete={handleOpenComplete}
          />
        )}
      </AnimatePresence>

      {isOpened && (
        <motion.main
          className="main-experience"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          <nav className="quick-nav" aria-label="Invitation sections">
            <div className="quick-nav__inner">
              <a href="#invitation" className="quick-nav__link">Invitation</a>
              <a href="#countdown" className="quick-nav__link">Countdown</a>
              <a href="#gallery" className="quick-nav__link">Gallery</a>
              <a href="#details" className="quick-nav__link">Location</a>
              <a href="#rsvp" className="quick-nav__link">RSVP</a>
            </div>
          </nav>

          <InvitationCard data={invitationData} />
          <Countdown data={invitationData} />
          <CoupleGallery data={invitationData} />
          <EventDetails data={invitationData} />
          <RSVPForm data={invitationData} />
          <FinalSection data={invitationData} onReplayOpening={handleReplayOpening} />
        </motion.main>
      )}

      <MusicPlayer
        audioUrl={invitationData.audio.backgroundMusicUrl}
        trackTitle={invitationData.audio.trackTitle}
      />
    </MotionConfig>
  )
}
