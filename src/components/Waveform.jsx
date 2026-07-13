import { useEffect, useRef } from 'react'
import './Waveform.css'

export default function Waveform({
  bars = 48,
  className = '',
  height = 80,
  intensity = 1,
}) {
  const containerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const barEls = container.querySelectorAll('.wave-bar')
    let frame
    let t = 0
    let reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduced) {
      barEls.forEach((bar, i) => {
        const scale = 0.3 + (i % 5) * 0.1
        bar.style.transform = `scaleY(${scale})`
      })
      return
    }

    const animate = () => {
      t += 0.05 * intensity
      barEls.forEach((bar, i) => {
        const wave =
          Math.sin(t + i * 0.32) * 0.4 +
          Math.sin(t * 1.55 + i * 0.18) * 0.28 +
          Math.sin(t * 0.55 + i * 0.48) * 0.22 +
          Math.sin(t * 2.1 + i * 0.09) * 0.1
        const scale = 0.18 + (wave + 0.9) * 0.48 * intensity
        bar.style.transform = `scaleY(${Math.max(0.12, Math.min(1.05, scale))})`
        const glow = 0.2 + Math.max(0, wave) * 0.45
        bar.style.boxShadow = `0 0 ${6 + glow * 10}px rgba(198, 247, 0, ${0.15 + glow * 0.35})`
      })
      frame = requestAnimationFrame(animate)
    }

    animate()
    return () => cancelAnimationFrame(frame)
  }, [bars, intensity])

  return (
    <div
      ref={containerRef}
      className={`waveform ${className}`}
      style={{ height }}
      aria-hidden="true"
    >
      {Array.from({ length: bars }, (_, i) => (
        <span
          key={i}
          className="wave-bar"
          style={{
            opacity: 0.45 + (Math.sin(i * 0.4) + 1) * 0.2,
          }}
        />
      ))}
    </div>
  )
}
