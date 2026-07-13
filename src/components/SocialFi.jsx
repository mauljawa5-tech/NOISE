import { Play, Share2, Compass, Users, Ear } from 'lucide-react'
import { useReveal } from '../hooks/useReveal'
import './Sections.css'

const actions = [
  { icon: Ear, title: 'Listening', desc: 'Earn by giving attention to creators who deserve it.' },
  { icon: Share2, title: 'Sharing', desc: 'Amplify signal — distribution itself becomes valued work.' },
  { icon: Compass, title: 'Curating', desc: 'Surface quality media and get rewarded for taste.' },
  { icon: Play, title: 'Discovering', desc: 'Find new voices early and grow with their rise.' },
  { icon: Users, title: 'Building Communities', desc: 'Turn engagement graphs into living economic networks.' },
]

export default function SocialFi() {
  const { ref, className } = useReveal()

  return (
    <section id="socialfi" className="section">
      <div className={`container ${className}`} ref={ref}>
        <div className="section-header">
          <span className="section-label">02 · Social Attention Network</span>
          <h2 className="section-title">Engagement Has Economic Value</h2>
          <p className="section-subtitle">
            NOISE creates a SocialFi model where attention is measurable and
            rewarded. Users earn through participation — not just creators.
          </p>
        </div>

        <div className="grid-3 social-grid">
          {actions.map(({ icon: Icon, title, desc }) => (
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
