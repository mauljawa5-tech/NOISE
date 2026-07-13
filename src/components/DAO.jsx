import { Vote, Landmark, Wallet, ListMusic } from 'lucide-react'
import { motion } from 'framer-motion'
import { MotionItem, MotionStagger, fadeUp } from './Motion'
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
  return (
    <section id="dao" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
        >
          <span className="section-label">05 · Community Media DAO</span>
          <h2 className="section-title">The Community Decides Attention</h2>
          <p className="section-subtitle">
            NOISE enables communities to build decentralized media networks.
            Governance is not cosmetic — holders steer funding, rules, and culture.
          </p>
        </motion.div>

        <MotionStagger className="grid-2">
          {functions.map(({ icon: Icon, title, desc }) => (
            <MotionItem key={title} variants={fadeUp}>
              <motion.div
                className="card dao-card"
                whileHover={{ x: 6, borderColor: 'rgba(198,247,0,0.3)' }}
              >
                <div className="card-icon">
                  <Icon size={22} strokeWidth={1.75} />
                </div>
                <div>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </div>
              </motion.div>
            </MotionItem>
          ))}
        </MotionStagger>
      </div>
    </section>
  )
}
