import { useEffect, useRef } from 'react'
import './ParticleField.css'

/**
 * Canvas particle + soft waveform field for heavier ambient motion.
 */
export default function ParticleField({ density = 55 }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    let frame
    let w = 0
    let h = 0
    let t = 0
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const particles = Array.from({ length: density }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.6 + Math.random() * 1.8,
      vx: (Math.random() - 0.5) * 0.00035,
      vy: (Math.random() - 0.5) * 0.00035,
      pulse: Math.random() * Math.PI * 2,
    }))

    const resize = () => {
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const drawWaveBands = () => {
      const bands = 3
      for (let b = 0; b < bands; b++) {
        ctx.beginPath()
        const baseY = h * (0.35 + b * 0.18)
        const amp = 18 + b * 10
        const speed = 0.8 + b * 0.25
        ctx.moveTo(0, baseY)
        for (let x = 0; x <= w; x += 8) {
          const y =
            baseY +
            Math.sin(x * 0.008 + t * speed + b) * amp +
            Math.sin(x * 0.018 - t * 0.6 + b * 2) * (amp * 0.35)
          ctx.lineTo(x, y)
        }
        ctx.strokeStyle = `rgba(198, 247, 0, ${0.04 + b * 0.02})`
        ctx.lineWidth = 1.5
        ctx.stroke()
      }
    }

    const draw = () => {
      t += 0.012
      ctx.clearRect(0, 0, w, h)
      drawWaveBands()

      for (const p of particles) {
        p.x += p.vx
        p.y += p.vy
        p.pulse += 0.02

        if (p.x < 0 || p.x > 1) p.vx *= -1
        if (p.y < 0 || p.y > 1) p.vy *= -1

        const px = p.x * w
        const py = p.y * h
        const alpha = 0.15 + (Math.sin(p.pulse) + 1) * 0.12

        ctx.beginPath()
        ctx.arc(px, py, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(198, 247, 0, ${alpha})`
        ctx.fill()

        // soft glow core
        ctx.beginPath()
        ctx.arc(px, py, p.r * 3, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(198, 247, 0, ${alpha * 0.12})`
        ctx.fill()
      }

      // connection lines between nearby particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i]
          const b = particles[j]
          const dx = (a.x - b.x) * w
          const dy = (a.y - b.y) * h
          const dist = Math.hypot(dx, dy)
          if (dist < 120) {
            ctx.beginPath()
            ctx.moveTo(a.x * w, a.y * h)
            ctx.lineTo(b.x * w, b.y * h)
            ctx.strokeStyle = `rgba(198, 247, 0, ${0.06 * (1 - dist / 120)})`
            ctx.lineWidth = 1
            ctx.stroke()
          }
        }
      }

      frame = requestAnimationFrame(draw)
    }

    resize()
    draw()
    window.addEventListener('resize', resize)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
    }
  }, [density])

  return <canvas ref={canvasRef} className="particle-field" aria-hidden="true" />
}
