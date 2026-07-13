import { useReveal } from '../hooks/useReveal'
import Waveform from './Waveform'
import './Sections.css'

export default function Vision() {
  const { ref, className } = useReveal()

  return (
    <section id="vision" className="section vision-section">
      <div className="glow-orb glow-orb-primary vision-glow" />
      <div className={`container vision-inner ${className}`} ref={ref}>
        <span className="section-label">$NOISE Vision</span>
        <h2 className="vision-title">
          The future internet will not only reward ownership.
          <br />
          <span className="text-gradient">It will reward participation.</span>
        </h2>

        <div className="vision-lines">
          <p>Every voice matters.</p>
          <p>Every creator matters.</p>
          <p>Every community matters.</p>
        </div>

        <Waveform bars={40} height={56} className="waveform-hero" />

        <p className="vision-tagline">
          $NOISE — The Blockchain Economy For Human Attention.
        </p>
      </div>
    </section>
  )
}
