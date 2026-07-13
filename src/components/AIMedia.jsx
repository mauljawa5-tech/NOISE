import {
  Bot,
  Sparkles,
  Scissors,
  Music2,
  BarChart3,
  Mic2,
} from 'lucide-react'
import { useReveal } from '../hooks/useReveal'
import Waveform from './Waveform'
import './Sections.css'

const aiFeatures = [
  { icon: Bot, title: 'AI Voice Assistants', desc: 'Intelligent co-pilots for production, replies, and workflows.' },
  { icon: Sparkles, title: 'Content Recommendations', desc: 'Surface the right creators to the right attention graph.' },
  { icon: Scissors, title: 'Automated Editing', desc: 'Cut, enhance, and package content at machine speed.' },
  { icon: Music2, title: 'AI-Generated Music', desc: 'Compose, remix, and prototype tracks inside NOISE AI Studio.' },
  { icon: BarChart3, title: 'Creator Analytics', desc: 'Understand what holds attention and what converts.' },
  { icon: Mic2, title: 'Voice Enhancement', desc: 'Studio-grade processing for every take and stream.' },
]

export default function AIMedia() {
  const { ref, className } = useReveal()

  return (
    <section id="ai" className="section">
      <div className={`container ${className}`} ref={ref}>
        <div className="split-header">
          <div>
            <span className="section-label">03 · AI Media Layer</span>
            <h2 className="section-title">AI That Amplifies Creativity</h2>
            <p className="section-subtitle">
              NOISE integrates AI so creators produce more, reach further, and
              optimize every release — from voice to full media pipelines.
            </p>
          </div>
          <div className="hologram-panel">
            <div className="holo-ring" />
            <div className="holo-core">
              <span className="holo-tag">NOISE AI Studio</span>
              <Waveform bars={24} height={48} className="waveform-inline" />
              <ul className="holo-list">
                <li>Music generation</li>
                <li>Voice enhancement</li>
                <li>Content automation</li>
                <li>Audience analytics</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="grid-3" style={{ marginTop: 48 }}>
          {aiFeatures.map(({ icon: Icon, title, desc }) => (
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
