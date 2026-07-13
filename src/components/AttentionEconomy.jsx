import { Ear, Users, Cpu, Coins } from 'lucide-react'
import { useReveal } from '../hooks/useReveal'
import './Sections.css'

const pillars = [
  {
    icon: Ear,
    title: 'Creators Own Audience',
    desc: 'Break free from platform lock-in. Your community, your rules, your upside — portable identity and direct monetization.',
  },
  {
    icon: Users,
    title: 'Communities Earn',
    desc: 'Listening, sharing, curating, and discovering all generate value. Participation becomes an economic activity.',
  },
  {
    icon: Cpu,
    title: 'AI Amplifies Creativity',
    desc: 'Production tools, recommendations, and analytics help creators ship more and reach the right attention.',
  },
  {
    icon: Coins,
    title: 'Attention as Asset',
    desc: 'Every voice, song, stream, and conversation can be measured, rewarded, and exchanged on-chain.',
  },
]

export default function AttentionEconomy() {
  const { ref, className } = useReveal()

  return (
    <section id="attention" className="section">
      <div className={`container ${className}`} ref={ref}>
        <div className="section-header">
          <span className="section-label">The Protocol</span>
          <h2 className="section-title">The Decentralized Attention Economy</h2>
          <p className="section-subtitle">
            Platforms capture attention while creators receive limited value.
            $NOISE flips the model — open infrastructure where digital attention
            is measured, rewarded, and exchanged.
          </p>
        </div>

        <div className="grid-2 pillars">
          {pillars.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="card pillar-card">
              <div className="card-icon">
                <Icon size={22} strokeWidth={1.75} />
              </div>
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
          ))}
        </div>

        <div className="attention-flow">
          <div className="flow-node">
            <span className="flow-label">User / Creator</span>
            <span className="flow-value">Voice + Content</span>
          </div>
          <div className="flow-arrow">→</div>
          <div className="flow-node primary">
            <span className="flow-label">$NOISE Token</span>
            <span className="flow-value">Attention Economy</span>
          </div>
          <div className="flow-arrow">→</div>
          <div className="flow-node">
            <span className="flow-label">Network</span>
            <span className="flow-value">Rewards + Ownership</span>
          </div>
        </div>
      </div>
    </section>
  )
}
