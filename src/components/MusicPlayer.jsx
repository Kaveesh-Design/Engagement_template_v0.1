import React, { useEffect, useRef, useState } from 'react'
import { Music, VolumeX } from 'lucide-react'
import { AmbientPianoFallback } from '../utils/sound'

/**
 * Stylish floating music toggle.
 * - Starts ONLY after user interaction.
 * - Tries to load `audioUrl` (e.g. /audio/romantic-piano.mp3).
 * - Gracefully falls back to a soft synthesized ambient piano chord loop
 *   when the MP3 file is absent or cannot be played.
 */
export default function MusicPlayer({ audioUrl, trackTitle = 'Romantic Piano' }) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [mode, setMode] = useState('uninitialized') // 'file' | 'synth' | 'uninitialized'
  const audioRef = useRef(null)
  const fallbackRef = useRef(null)

  useEffect(() => {
    fallbackRef.current = new AmbientPianoFallback()
    return () => {
      if (fallbackRef.current) fallbackRef.current.stop()
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current = null
      }
    }
  }, [])

  const startPlayback = async () => {
    if (mode === 'synth') {
      fallbackRef.current?.start()
      setIsPlaying(true)
      return
    }

    if (audioUrl) {
      try {
        if (!audioRef.current) {
          const audio = new Audio(audioUrl)
          audio.loop = true
          audio.volume = 0.28
          audioRef.current = audio
        }
        await audioRef.current.play()
        setMode('file')
        setIsPlaying(true)
        return
      } catch {
        // File missing or blocked — switch cleanly to synthesized piano ambience
      }
    }

    setMode('synth')
    fallbackRef.current?.start()
    setIsPlaying(true)
  }

  const stopPlayback = () => {
    if (audioRef.current) {
      audioRef.current.pause()
    }
    fallbackRef.current?.stop()
    setIsPlaying(false)
  }

  const toggleMusic = () => {
    if (isPlaying) {
      stopPlayback()
    } else {
      startPlayback()
    }
  }

  return (
    <button
      type="button"
      className={`music-toggle ${isPlaying ? 'is-playing' : ''}`}
      onClick={toggleMusic}
      aria-label={isPlaying ? `Pause ${trackTitle}` : `Play ${trackTitle}`}
      aria-pressed={isPlaying}
      title={isPlaying ? 'Pause romantic music' : 'Play romantic music'}
    >
      <span className="music-toggle__icon" aria-hidden="true">
        {isPlaying ? <Music size={16} strokeWidth={1.6} /> : <VolumeX size={16} strokeWidth={1.6} />}
      </span>
      <span className="music-toggle__label">{isPlaying ? 'Music On' : 'Music Off'}</span>
      {isPlaying && (
        <span className="music-bars" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
      )}
    </button>
  )
}
