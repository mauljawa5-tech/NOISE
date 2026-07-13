import {
  Disc3,
  ArrowLeftRight,
  Library,
  Heart,
  Headphones,
  Shield,
} from 'lucide-react'
import { useReveal } from '../hooks/useReveal'
import './Sections.css'

const items = [
  { icon: Disc3, title: 'Music NFTs', desc: 'Own releases as on-chain assets with transparent provenance.' },
  { icon: ArrowLeftRight, title: 'Trade Audio Assets', desc: 'Liquid secondary markets for sound, stems, and rights.' },
  { icon: Library, title: 'Exclusive Releases', desc: 'Collect limited drops before they hit the open network.' },
  { icon: Heart, title: 'Support Artists', desc: 'Direct value flow from fans to independent creators.' },
  { icon: Headphones, title: 'Digital Libraries', desc: 'Build portable collections that travel with your wallet.' },
  { icon: Shield, title: 'Media Rights', desc: 'Podcast assets, voice collectibles, and licensed media.' },
]

export default function Marketplace() {
  const { ref, className } = useReveal()

  return (
    <section id="marketplace" className="section section-alt">
      <div className={`container ${className}`} ref={ref}>
        <div className="section-header">
          <span className="section-label">04 · Digital Sound Economy</span>
          <h2 className="section-title">NFT Audio Marketplace</h2>
          <p className="section-subtitle">
            Blockchain ownership for digital sound. Every track, podcast clip,
            and voice asset can become a tradable piece of culture.
          </p>
        </div>

        <div className="grid-3">
          {items.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="card">
              <div className="card-icon">
                <Icon size={22} strokeWidth={1.75} />
              </div>
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
          ))}
        </div>

        <div className="feature-band">
          <div className="feature-band-item">
            <span className="band-num">01</span>
            <div>
              <h4>NOISE Marketplace</h4>
              <p>Music NFTs · Podcast assets · Voice collectibles · Media rights</p>
            </div>
          </div>
          <div className="feature-band-item">
            <span className="band-num">02</span>
            <div>
              <h4>NOISE Radio Network</h4>
              <p>Community channels · Creator stations · Tokenized streaming rewards</p>
            </div>
          </div>
          <div className="feature-band-item">
            <span className="band-num">03</span>
            <div>
              <h4>NOISE ID</h4>
              <p>Reputation · Creator history · Audience ownership · Achievements</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
