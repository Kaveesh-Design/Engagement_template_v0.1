import React, { useState, useCallback, useRef } from 'react'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import { invitationData } from './data/invitationData'
import insideBackdrop from './assets/images/inside-bg.jpg'
import { GoldSvgDefs } from './components/BotanicalOrnaments'
import FrontPage from './components/FrontPage'
import InvitationPage from './components/InvitationPage'
import MusicPlayer from './components/MusicPlayer'

export default function App() {
  const [entered, setEntered] = useState(false)
  const musicRef = useRef(null)

  const handleStartMusic = useCallback(() => {
    musicRef.current?.start()
  }, [])

  const handleEnterInvitation = useCallback(() => {
    setEntered(true)
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])

  const handleReplay = useCallback(() => {
    setEntered(false)
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <GoldSvgDefs />

      <AnimatePresence mode="wait">
        {!entered ? (
          <FrontPage
            key="front-page"
            data={invitationData}
            backdropImage={insideBackdrop}
            onUserInteractStartMusic={handleStartMusic}
            onEnterInvitation={handleEnterInvitation}
          />
        ) : (
          <InvitationPage
            key="invitation-page"
            data={invitationData}
            backdropImage={insideBackdrop}
            onReplay={handleReplay}
          />
        )}
      </AnimatePresence>

      {/* Persists smoothly across front-page -> inside-invitation transition */}
      <MusicPlayer
        ref={musicRef}
        src={invitationData.audio.src}
        label={invitationData.audio.label}
      />
    </MotionConfig>
  )
}
