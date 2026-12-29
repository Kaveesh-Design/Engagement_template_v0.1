/**
 * K&D Moments — Romantic Audio & Ring-Box Sound Engine
 * - Subtle velvet clasp click + crystalline diamond shimmer chime on ring box open.
 * - Plays `/audio/romantic-piano.mp3` when available, gracefully falling back
 *   to a calm synthesized romantic piano + gentle violin pad progression.
 */

let sharedCtx = null

function getCtx() {
  if (typeof window === 'undefined') return null
  const Ctx = window.AudioContext || window.webkitAudioContext
  if (!Ctx) return null
  if (!sharedCtx) {
    sharedCtx = new Ctx()
  }
  if (sharedCtx.state === 'suspended') {
    sharedCtx.resume().catch(() => {})
  }
  return sharedCtx
}

/**
 * Plays a delicate velvet clasp pop followed by a shimmering champagne chime
 * synchronized with the 3D ring box lid opening & diamond rising.
 */
export function playRingBoxOpenSound() {
  try {
    const ctx = getCtx()
    if (!ctx) return
    const now = ctx.currentTime

    // Soft velvet clasp release
    const claspOsc = ctx.createOscillator()
    const claspGain = ctx.createGain()
    claspOsc.type = 'sine'
    claspOsc.frequency.setValueAtTime(190, now)
    claspOsc.frequency.exponentialRampToValueAtTime(86, now + 0.14)
    claspGain.gain.setValueAtTime(0.0001, now)
    claspGain.gain.linearRampToValueAtTime(0.045, now + 0.015)
    claspGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16)
    claspOsc.connect(claspGain)
    claspGain.connect(ctx.destination)
    claspOsc.start(now)
    claspOsc.stop(now + 0.18)

    // Crystalline diamond reveal arpeggio (D5 - F#5 - A5 - C#6 - E6)
    const chimeFreqs = [587.33, 739.99, 880.0, 1108.73, 1318.51]
    chimeFreqs.forEach((freq, i) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      const start = now + 0.68 + i * 0.14
      osc.frequency.setValueAtTime(freq, start)
      gain.gain.setValueAtTime(0.0001, start)
      gain.gain.linearRampToValueAtTime(0.026, start + 0.04)
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 2.1)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(start)
      osc.stop(start + 2.15)
    })
  } catch {
    // Ignore audio restrictions gracefully
  }
}

/**
 * Calm synthesized romantic piano + gentle violin pad fallback.
 * Voiced in warm D major / B minor for an emotional, cinematic mood.
 */
const CHORDS = [
  { piano: [293.66, 369.99, 440.0, 554.37], string: 293.66 }, // Dmaj7
  { piano: [246.94, 369.99, 440.0, 587.33], string: 246.94 }, // Bm7
  { piano: [196.0, 293.66, 369.99, 493.88], string: 196.0 }, // Gmaj7
  { piano: [220.0, 329.63, 440.0, 554.37], string: 220.0 }, // Aadd9
]

export class RomanticAmbientSynth {
  constructor() {
    this.isPlaying = false
    this.isMuted = false
    this.timer = null
    this.master = null
    this.idx = 0
  }

  ensureMaster() {
    const ctx = getCtx()
    if (!ctx) return null
    if (!this.master) {
      this.master = ctx.createGain()
      this.master.gain.value = this.isMuted ? 0 : 0.85
      this.master.connect(ctx.destination)
    }
    return { ctx, master: this.master }
  }

  start() {
    if (this.isPlaying) return
    const env = this.ensureMaster()
    if (!env) return
    this.isPlaying = true
    this.playBar()
    this.timer = window.setInterval(() => this.playBar(), 4800)
  }

  playBar() {
    if (!this.isPlaying) return
    const env = this.ensureMaster()
    if (!env) return
    const { ctx, master } = env
    const chord = CHORDS[this.idx % CHORDS.length]
    this.idx += 1
    const now = ctx.currentTime

    // Felt piano arpeggiated notes
    chord.piano.forEach((freq, i) => {
      const osc = ctx.createOscillator()
      const filter = ctx.createBiquadFilter()
      const gain = ctx.createGain()

      osc.type = 'triangle'
      osc.frequency.setValueAtTime(freq, now)
      filter.type = 'lowpass'
      filter.frequency.setValueAtTime(1180, now)
      filter.frequency.exponentialRampToValueAtTime(420, now + 4.8)

      const start = now + i * 0.24
      gain.gain.setValueAtTime(0.0001, start)
      gain.gain.linearRampToValueAtTime(0.022, start + 0.16)
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 4.7)

      osc.connect(filter)
      filter.connect(gain)
      gain.connect(master)
      osc.start(start)
      osc.stop(start + 4.9)
    })

    // Gentle warm violin pad sustain
    const str = ctx.createOscillator()
    const strFilter = ctx.createBiquadFilter()
    const strGain = ctx.createGain()
    str.type = 'sawtooth'
    str.frequency.setValueAtTime(chord.string, now)
    strFilter.type = 'lowpass'
    strFilter.frequency.setValueAtTime(520, now)

    strGain.gain.setValueAtTime(0.0001, now)
    strGain.gain.linearRampToValueAtTime(0.011, now + 1.35)
    strGain.gain.exponentialRampToValueAtTime(0.0001, now + 5.1)

    str.connect(strFilter)
    strFilter.connect(strGain)
    strGain.connect(master)
    str.start(now)
    str.stop(now + 5.2)
  }

  setMuted(muted) {
    this.isMuted = muted
    if (this.master && sharedCtx) {
      this.master.gain.setTargetAtTime(muted ? 0 : 0.85, sharedCtx.currentTime, 0.08)
    }
  }

  stop() {
    this.isPlaying = false
    if (this.timer) {
      window.clearInterval(this.timer)
      this.timer = null
    }
  }
}
