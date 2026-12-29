import React, { useEffect, useImperativeHandle, useRef, useState, forwardRef } from 'react'
import { Play, Pause, Volume2, VolumeX } from 'lucide-react'
import { RomanticAmbientSynth } from '../utils/sound'

/**
 * Persistent romantic music controller.
 * - Never autoplays before user interaction.
 * - Exposes `start()` via ref so App can launch music directly inside the
 *   ring-box click event (best compatibility on iOS Safari & mobile Chrome).
 * - Uses `/audio/romantic-piano.mp3` when present, falling back cleanly
 *   to a calm synthesized romantic piano & gentle violin progression.
 */
const MusicPlayer = forwardRef(function MusicPlayer(
  { src, label = 'Romantic Music' },
  ref
) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const modeRef = useRef('none') // 'file' | 'synth' | 'none'
  const mutedRef = useRef(false)
  const audioRef = useRef(null)
  const synthRef = useRef(null)

  useEffect(() => {
    synthRef.current = new RomanticAmbientSynth()
    return () => {
      synthRef.current?.stop()
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current = null
      }
    }
  }, [])

  const startMusic = async () => {
    if (modeRef.current === 'synth') {
      synthRef.current?.setMuted(mutedRef.current)
      synthRef.current?.start()
      setIsPlaying(true)
      return
    }

    if (src) {
      try {
        if (!audioRef.current) {
          const audio = new Audio(src)
          audio.loop = true
          audio.volume = 0.28
          audio.muted = mutedRef.current
          audioRef.current = audio
        }
        await audioRef.current.play()
        modeRef.current = 'file'
        setIsPlaying(true)
        return
      } catch {
        // Placeholder MP3 absent or blocked — fall back to romantic piano & violin synth
      }
    }

    modeRef.current = 'synth'
    synthRef.current?.setMuted(mutedRef.current)
    synthRef.current?.start()
    setIsPlaying(true)
  }

  const pauseMusic = () => {
    audioRef.current?.pause()
    synthRef.current?.stop()
    setIsPlaying(false)
  }

  useImperativeHandle(ref, () => ({
    start: () => {
      if (!isPlaying) startMusic()
    },
    pause: pauseMusic,
  }))

  const togglePlay = () => {
    if (isPlaying) {
      pauseMusic()
    } else {
      startMusic()
    }
  }

  const toggleMute = () => {
    const nextMuted = !mutedRef.current
    mutedRef.current = nextMuted
    setIsMuted(nextMuted)
    if (audioRef.current) audioRef.current.muted = nextMuted
    synthRef.current?.setMuted(nextMuted)
  }

  return (
    <div className="music-controls" role="region" aria-label="Background music controls">
      {isPlaying && (
        <button
          type="button"
          className="music-btn music-btn--icon"
          onClick={toggleMute}
          aria-label={isMuted ? 'Unmute music' : 'Mute music'}
          title={isMuted ? 'Unmute' : 'Mute'}
        >
          {isMuted ? <VolumeX size={16} strokeWidth={1.6} /> : <Volume2 size={16} strokeWidth={1.6} />}
        </button>
      )}

      <button
        type="button"
        className="music-btn"
        onClick={togglePlay}
        aria-label={isPlaying ? `Pause ${label}` : `Play ${label}`}
        aria-pressed={isPlaying}
        title={isPlaying ? 'Pause music' : 'Play music'}
      >
        {isPlaying ? <Pause size={15} strokeWidth={1.8} /> : <Play size={15} strokeWidth={1.8} />}
        <span className="music-btn__label">{isPlaying ? 'Pause' : 'Music'}</span>
        {isPlaying && !isMuted && (
          <span className="music-bars" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        )}
      </button>
    </div>
  )
})

export default MusicPlayer
