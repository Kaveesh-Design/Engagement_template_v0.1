/**
 * Lightweight luxury Web Audio sound engine.
 * - Synthesizes a subtle paper-slide + crystalline gold chime on envelope open.
 * - Attempts to play `/audio/romantic-piano.mp3` when toggled on, and falls
 *   back gracefully to a gentle, warm ambient piano chord loop so guests
 *   always enjoy an error-free sound experience.
 */

let audioCtx = null

function getAudioContext() {
  if (typeof window === 'undefined') return null
  const Ctx = window.AudioContext || window.webkitAudioContext
  if (!Ctx) return null
  if (!audioCtx) {
    audioCtx = new Ctx()
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {})
  }
  return audioCtx
}

/**
 * Plays a delicate envelope opening effect: soft cotton paper rustle
 * followed by a warm champagne-gold chime arpeggio.
 */
export function playEnvelopeOpenSound() {
  try {
    const ctx = getAudioContext()
    if (!ctx) return

    const now = ctx.currentTime

    // 1. Soft filtered noise simulating ivory cotton paper unfolding
    const bufferSize = Math.floor(ctx.sampleRate * 0.45)
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
    const data = buffer.getChannelData(0)
    for (let i = 0; i < bufferSize; i += 1) {
      data[i] = (Math.random() * 2 - 1) * 0.35
    }

    const noise = ctx.createBufferSource()
    noise.buffer = buffer

    const filter = ctx.createBiquadFilter()
    filter.type = 'bandpass'
    filter.frequency.setValueAtTime(1100, now)
    filter.frequency.exponentialRampToValueAtTime(480, now + 0.45)
    filter.Q.value = 1.6

    const noiseGain = ctx.createGain()
    noiseGain.gain.setValueAtTime(0.0001, now)
    noiseGain.gain.linearRampToValueAtTime(0.06, now + 0.08)
    noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45)

    noise.connect(filter)
    filter.connect(noiseGain)
    noiseGain.connect(ctx.destination)
    noise.start(now)
    noise.stop(now + 0.46)

    // 2. Crystalline warm chime triad (C5 - E5 - G5 - B5 - D6)
    const notes = [523.25, 659.25, 783.99, 987.77, 1174.66]
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      const start = now + 0.14 + idx * 0.095
      osc.frequency.setValueAtTime(freq, start)

      gain.gain.setValueAtTime(0.0001, start)
      gain.gain.linearRampToValueAtTime(0.032, start + 0.03)
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 1.65)

      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(start)
      osc.stop(start + 1.7)
    })
  } catch {
    // Gracefully ignore audio errors on restricted devices
  }
}

/**
 * Romantic ambient piano fallback engine.
 * Plays soft, airy felt-piano voicings in F major / D minor.
 */
const CHORD_PROGRESSION = [
  [174.61, 220.0, 261.63, 329.63, 392.0], // Fmaj9
  [146.83, 220.0, 261.63, 349.23, 440.0], // Dm7
  [233.08, 293.66, 349.23, 440.0, 523.25], // Bbmaj9
  [196.0, 261.63, 329.63, 392.0, 493.88], // Cmaj7/G
]

export class AmbientPianoFallback {
  constructor() {
    this.timer = null
    this.chordIndex = 0
    this.isPlaying = false
  }

  start() {
    if (this.isPlaying) return
    const ctx = getAudioContext()
    if (!ctx) return
    this.isPlaying = true
    this.playNextChord()
    this.timer = window.setInterval(() => this.playNextChord(), 4200)
  }

  playNextChord() {
    if (!this.isPlaying) return
    const ctx = getAudioContext()
    if (!ctx) return

    const chord = CHORD_PROGRESSION[this.chordIndex % CHORD_PROGRESSION.length]
    this.chordIndex += 1
    const now = ctx.currentTime

    chord.forEach((freq, idx) => {
      const osc = ctx.createOscillator()
      const sub = ctx.createOscillator()
      const gain = ctx.createGain()
      const filter = ctx.createBiquadFilter()

      osc.type = 'triangle'
      osc.frequency.setValueAtTime(freq, now)
      sub.type = 'sine'
      sub.frequency.setValueAtTime(freq * 2, now)

      filter.type = 'lowpass'
      filter.frequency.setValueAtTime(1250, now)
      filter.frequency.exponentialRampToValueAtTime(420, now + 4.4)

      const start = now + idx * 0.14
      const peak = idx === 0 ? 0.022 : 0.014

      gain.gain.setValueAtTime(0.0001, start)
      gain.gain.linearRampToValueAtTime(peak, start + 0.18)
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 4.5)

      const subGain = ctx.createGain()
      subGain.gain.value = 0.25

      osc.connect(filter)
      sub.connect(subGain)
      subGain.connect(filter)
      filter.connect(gain)
      gain.connect(ctx.destination)

      osc.start(start)
      sub.start(start)
      osc.stop(start + 4.6)
      sub.stop(start + 4.6)
    })
  }

  stop() {
    this.isPlaying = false
    if (this.timer) {
      window.clearInterval(this.timer)
      this.timer = null
    }
  }
}
