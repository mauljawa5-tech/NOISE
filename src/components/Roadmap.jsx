import { useReveal } from '../hooks/useReveal'
import './Sections.css'

const phases = [
  {
    phase: 'Phase 01',
    title: 'Foundation',
    items: [
      'Brand & protocol design',
      'Smart contract architecture',
      'NOISE ID identity layer',
      'Community launch channels',
    ],
  },
  {
    phase: 'Phase 02',
    title: 'CreatorFi Live',
    items: [
      'Creator channels & memberships',
      'Listener reward engine',
      'Attention mining pilot',
      'DEX liquidity pools',
    ],
  },
  {
    phase: 'Phase 03',
    title: 'AI + Marketplace',
    items: [
      'NOISE AI Studio beta',
      'Audio NFT marketplace',
      'Radio Network v1',
      'Premium AI tools unlock',
    ],
  },
  {
    phase: 'Phase 04',
    title: 'DAO Scale',
    items: [
      'Community Media DAO',
      'Treasury & grants',
      'Cross-platform integrations',
      'Global attention network',
    ],
  },
]

export default function Roadmap() {
  const { ref, className } = useReveal()

  return (
    <section id="roadmap" className="section section-alt">
      <div className={`container ${className}`} ref={ref}>
        <div className="section-header">
          <span className="section-label">Roadmap</span>
          <h2 className="section-title">Building the Attention Layer</h2>
          <p className="section-subtitle">
            From protocol foundation to a global decentralized media economy —
            shipped in deliberate phases with community at the center.
          </p>
        </div>

        <div className="roadmap-grid">
          {phases.map((p, i) => (
            <div key={p.phase} className="roadmap-card card">
              <div className="roadmap-index">{String(i + 1).padStart(2, '0')}</div>
              <span className="roadmap-phase">{p.phase}</span>
              <h3>{p.title}</h3>
              <ul>
                {p.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
