import {
  Bot,
  Sparkles,
  Scissors,
  Music2,
  BarChart3,
  Mic2,
} from 'lucide-react'
import { motion } from 'framer-motion'
import Waveform from './Waveform'
import { MotionItem, MotionStagger, fadeUp } from './Motion'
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
  return (
    <section id="ai" className="section">
      <div className="container">
        <div className="split-header">
          <motion.div
            initial={{ opacity: 0, x: -36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="section-label">03 · AI Media Layer</span>
            <h2 className="section-title">AI That Amplifies Creativity</h2>
            <p className="section-subtitle">
              NOISE integrates AI so creators produce more, reach further, and
              optimize every release — from voice to full media pipelines.
            </p>
          </motion.div>

          <motion.div
            className="hologram-panel"
            initial={{ opacity: 0, scale: 0.88 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="holo-ring" />
            <div className="holo-core">
              <span className="holo-tag">NOISE AI Studio</span>
              <Waveform bars={28} height={52} className="waveform-inline" intensity={1.2} />
              <ul className="holo-list">
                <li>Music generation</li>
                <li>Voice enhancement</li>
                <li>Content automation</li>
                <li>Audience analytics</li>
              </ul>
            </div>
          </motion.div>
        </div>

        <MotionStagger className="grid-3" style={{ marginTop: 48 }}>
          {aiFeatures.map(({ icon: Icon, title, desc }) => (
            <MotionItem key={title} variants={fadeUp}>
              <motion.div className="card" whileHover={{ y: -6 }}>
                <div className="card-icon">
                  <Icon size={22} strokeWidth={1.75} />
                </div>
                <h3>{title}</h3>
                <p>{desc}</p>
              </motion.div>
            </MotionItem>
          ))}
        </MotionStagger>
      </div>
    </section>
  )
}
