import React, { useEffect, useRef } from 'react'

/**
 * Ambient golden bokeh & dust particle canvas.
 * Lightweight, DPI-aware, pauses automatically under prefers-reduced-motion.
 * When `burstTrigger` increments, emits a shimmering radial golden sparkle burst.
 */
export default function GoldParticles({
  density = 46,
  burstTrigger = 0,
  className = '',
  tone = 'warm',
}) {
  const canvasRef = useRef(null)
  const particlesRef = useRef([])
  const burstsRef = useRef([])

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let rafId = null
    let width = 0
    let height = 0

    const colors =
      tone === 'warm'
        ? ['#D4AF37', '#F3E2A2', '#E6C96E', '#FFFFFF', '#D9A7A0']
        : ['#D4AF37', '#F3E2A2', '#FFFFFF']

    function resize() {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = rect.width || window.innerWidth
      height = rect.height || window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    function createParticle() {
      const isBokeh = Math.random() < 0.24
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r: isBokeh ? Math.random() * 8 + 4 : Math.random() * 2.2 + 0.7,
        vx: (Math.random() - 0.5) * 0.22,
        vy: -(Math.random() * 0.35 + 0.08),
        alpha: isBokeh ? Math.random() * 0.14 + 0.06 : Math.random() * 0.55 + 0.18,
        twinkleSpeed: Math.random() * 0.02 + 0.008,
        phase: Math.random() * Math.PI * 2,
        color: colors[Math.floor(Math.random() * colors.length)],
        isBokeh,
      }
    }

    resize()
    particlesRef.current = Array.from({ length: density }, createParticle)

    function drawFrame() {
      ctx.clearRect(0, 0, width, height)

      for (const p of particlesRef.current) {
        p.x += p.vx
        p.y += p.vy
        p.phase += p.twinkleSpeed

        if (p.y < -18) {
          p.y = height + 18
          p.x = Math.random() * width
        }
        if (p.x < -18) p.x = width + 18
        if (p.x > width + 18) p.x = -18

        const twinkle = 0.65 + 0.35 * Math.sin(p.phase)
        ctx.save()
        ctx.globalAlpha = p.alpha * twinkle

        if (p.isBokeh) {
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r)
          grad.addColorStop(0, p.color)
          grad.addColorStop(1, 'rgba(212, 175, 55, 0)')
          ctx.fillStyle = grad
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
          ctx.fill()
        } else {
          ctx.fillStyle = p.color
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
          ctx.fill()
        }
        ctx.restore()
      }

      // Render sparkle bursts triggered when envelope opens
      burstsRef.current = burstsRef.current.filter((b) => b.life > 0.01)
      for (const b of burstsRef.current) {
        b.x += b.vx
        b.y += b.vy
        b.vx *= 0.96
        b.vy = b.vy * 0.96 + 0.035
        b.life -= b.decay

        ctx.save()
        ctx.globalAlpha = Math.max(0, b.life)
        ctx.fillStyle = b.color
        ctx.translate(b.x, b.y)
        ctx.beginPath()
        // 4-point diamond glint
        const s = b.size * (0.6 + b.life * 0.6)
        ctx.moveTo(0, -s * 2.2)
        ctx.lineTo(s * 0.5, -s * 0.5)
        ctx.lineTo(s * 2.2, 0)
        ctx.lineTo(s * 0.5, s * 0.5)
        ctx.lineTo(0, s * 2.2)
        ctx.lineTo(-s * 0.5, s * 0.5)
        ctx.lineTo(-s * 2.2, 0)
        ctx.lineTo(-s * 0.5, -s * 0.5)
        ctx.closePath()
        ctx.fill()
        ctx.restore()
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(drawFrame)
      }
    }

    drawFrame()
    window.addEventListener('resize', resize)

    return () => {
      window.removeEventListener('resize', resize)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [density, tone])

  useEffect(() => {
    if (!burstTrigger || !canvasRef.current) return
    const rect = canvasRef.current.getBoundingClientRect()
    const cx = rect.width * 0.5
    const cy = rect.height * 0.5
    const burstColors = ['#FFFDF5', '#F3E2A2', '#D4AF37', '#E6B8A2']

    for (let i = 0; i < 48; i += 1) {
      const angle = (Math.PI * 2 * i) / 48 + (Math.random() - 0.5) * 0.25
      const speed = Math.random() * 4.8 + 1.8
      burstsRef.current.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.4,
        size: Math.random() * 2.6 + 1.4,
        life: 1,
        decay: Math.random() * 0.014 + 0.011,
        color: burstColors[i % burstColors.length],
      })
    }
  }, [burstTrigger])

  return <canvas ref={canvasRef} className={`gold-particles-canvas ${className}`} aria-hidden="true" />
}
