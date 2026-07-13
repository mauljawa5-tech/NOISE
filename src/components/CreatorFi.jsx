import {
  Radio,
  Lock,
  BadgeCheck,
  Gift,
  Hexagon,
  Network,
} from 'lucide-react'
import { useReveal } from '../hooks/useReveal'
import './Sections.css'

const features = [
  { icon: Radio, title: 'Launch Audio Channels', desc: 'Own your station and stream directly to your community.' },
  { icon: Lock, title: 'Exclusive Content', desc: 'Publish gated drops for holders and premium members.' },
  { icon: BadgeCheck, title: 'Digital Memberships', desc: 'Sell access tiers with on-chain membership NFTs.' },
  { icon: Gift, title: 'Community Rewards', desc: 'Share upside with listeners who grow your network.' },
  { icon: Hexagon, title: 'NFT Experiences', desc: 'Ticket events, sessions, and limited creative drops.' },
  { icon: Network, title: 'No Platform Dependency', desc: 'Leave centralized media capture behind for good.' },
]

export default function CreatorFi() {
  const { ref, className } = useReveal()

  return (
    <section id="creatorfi" className="section section-alt">
      <div className="glow-orb glow-orb-primary section-glow-left" />
      <div className={`container ${className}`} ref={ref}>
        <div className="section-header">
          <span className="section-label">01 · CreatorFi Protocol</span>
          <h2 className="section-title">Monetize Directly. Own Everything.</h2>
          <p className="section-subtitle">
            A decentralized platform where creators launch channels, sell memberships,
            and earn community rewards — without centralized gatekeepers.
          </p>
        </div>

        <div className="grid-3">
          {features.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="card">
              <div className="card-icon">
                <Icon size={22} strokeWidth={1.75} />
              </div>
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
