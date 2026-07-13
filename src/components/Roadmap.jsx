import { motion } from 'framer-motion'
import { MotionItem, MotionStagger, fadeUp } from './Motion'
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
  return (
    <section id="roadmap" className="section section-alt">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
        >
          <span className="section-label">Roadmap</span>
          <h2 className="section-title">Building the Attention Layer</h2>
          <p className="section-subtitle">
            From protocol foundation to a global decentralized media economy —
            shipped in deliberate phases with community at the center.
          </p>
        </motion.div>

        <MotionStagger className="roadmap-grid">
          {phases.map((p, i) => (
            <MotionItem key={p.phase} variants={fadeUp}>
              <motion.div
                className="roadmap-card card"
                whileHover={{ y: -8 }}
                transition={{ type: 'spring', stiffness: 260 }}
              >
                <div className="roadmap-index">{String(i + 1).padStart(2, '0')}</div>
                <span className="roadmap-phase">{p.phase}</span>
                <h3>{p.title}</h3>
                <ul>
                  {p.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </motion.div>
            </MotionItem>
          ))}
        </MotionStagger>
      </div>
    </section>
  )
}
