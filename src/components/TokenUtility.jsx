import {
  Trophy,
  Headphones,
  Vote,
  Crown,
  ShoppingBag,
  PieChart,
} from 'lucide-react'
import { useReveal } from '../hooks/useReveal'
import './Sections.css'

const utilities = [
  {
    icon: Trophy,
    title: 'Creator Rewards',
    items: ['Content performance', 'Community support', 'Digital releases', 'Premium subscriptions'],
  },
  {
    icon: Headphones,
    title: 'Listener Rewards',
    items: ['Discovering content', 'Supporting creators', 'Community participation', 'Curation'],
  },
  {
    icon: Vote,
    title: 'Governance',
    items: ['Platform development', 'Creator funding', 'Community rules', 'Ecosystem direction'],
  },
  {
    icon: Crown,
    title: 'Premium Access',
    items: ['Exclusive content', 'Private communities', 'Early releases', 'AI creator tools'],
  },
  {
    icon: ShoppingBag,
    title: 'Marketplace Currency',
    items: ['Audio NFTs', 'Digital collectibles', 'Creator payments', 'Virtual experiences'],
  },
]

const allocation = [
  { label: 'Community Rewards', pct: 40, color: '#C6F700' },
  { label: 'Creator Incentives', pct: 20, color: '#a8d400' },
  { label: 'Ecosystem Development', pct: 20, color: '#7a9a00' },
  { label: 'Liquidity', pct: 10, color: '#5a7000' },
  { label: 'Team & Advisors', pct: 10, color: '#3d4d00' },
]

export default function TokenUtility() {
  const { ref, className } = useReveal()

  return (
    <section id="token" className="section">
      <div className="glow-orb glow-orb-primary section-glow-right" />
      <div className={`container ${className}`} ref={ref}>
        <div className="section-header">
          <span className="section-label">$NOISE Token</span>
          <h2 className="section-title">Utility Powering Attention</h2>
          <p className="section-subtitle">
            $NOISE is the native utility token of the Attention Economy —
            rewards, governance, premium access, and marketplace settlement.
          </p>
        </div>

        <div className="grid-3 utility-grid">
          {utilities.map(({ icon: Icon, title, items }) => (
            <div key={title} className="card utility-card">
              <div className="card-icon">
                <Icon size={22} strokeWidth={1.75} />
              </div>
              <h3>{title}</h3>
              <ul className="utility-list">
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="tokenomics-panel">
          <div className="tokenomics-meta">
            <div className="card-icon" style={{ marginBottom: 20 }}>
              <PieChart size={22} strokeWidth={1.75} />
            </div>
            <h3>Tokenomics</h3>
            <div className="token-facts">
              <div>
                <span className="fact-label">Token Name</span>
                <span className="fact-value">NOISE</span>
              </div>
              <div>
                <span className="fact-label">Ticker</span>
                <span className="fact-value">$NOISE</span>
              </div>
              <div>
                <span className="fact-label">Blockchain</span>
                <span className="fact-value">Robinhood Chain</span>
              </div>
              <div>
                <span className="fact-label">Total Supply</span>
                <span className="fact-value">1,000,000,000</span>
              </div>
            </div>
          </div>

          <div className="allocation">
            <h4>Allocation</h4>
            {allocation.map(({ label, pct, color }) => (
              <div key={label} className="alloc-row">
                <div className="alloc-info">
                  <span>{label}</span>
                  <span className="alloc-pct">{pct}%</span>
                </div>
                <div className="alloc-bar">
                  <div
                    className="alloc-fill"
                    style={{ width: `${pct}%`, background: color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
