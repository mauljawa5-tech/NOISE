import { Vote, Landmark, Wallet, ListMusic } from 'lucide-react'
import { useReveal } from '../hooks/useReveal'
import './Sections.css'

const functions = [
  {
    icon: Vote,
    title: 'Feature Creators',
    desc: 'Token holders vote on who gets spotlighted across the network.',
  },
  {
    icon: Landmark,
    title: 'Fund Projects',
    desc: 'Allocate treasury capital to content and infrastructure proposals.',
  },
  {
    icon: Wallet,
    title: 'Manage Treasury',
    desc: 'Transparent on-chain treasury for ecosystem sustainability.',
  },
  {
    icon: ListMusic,
    title: 'Curate Media',
    desc: 'Shape the media ecosystems that deserve attention.',
  },
]

export default function DAO() {
  const { ref, className } = useReveal()

  return (
    <section id="dao" className="section">
      <div className={`container ${className}`} ref={ref}>
        <div className="section-header">
          <span className="section-label">05 · Community Media DAO</span>
          <h2 className="section-title">The Community Decides Attention</h2>
          <p className="section-subtitle">
            NOISE enables communities to build decentralized media networks.
            Governance is not cosmetic — holders steer funding, rules, and culture.
          </p>
        </div>

        <div className="grid-2">
          {functions.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="card dao-card">
              <div className="card-icon">
                <Icon size={22} strokeWidth={1.75} />
              </div>
              <div>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
