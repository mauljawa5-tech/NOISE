import { Ear, Users, Cpu, Coins } from 'lucide-react'
import { motion } from 'framer-motion'
import { MotionItem, MotionStagger, fadeUp, scaleIn } from './Motion'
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
  return (
    <section id="attention" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
        >
          <span className="section-label">The Protocol</span>
          <h2 className="section-title">The Decentralized Attention Economy</h2>
          <p className="section-subtitle">
            Platforms capture attention while creators receive limited value.
            $NOISE flips the model — open infrastructure where digital attention
            is measured, rewarded, and exchanged.
          </p>
        </motion.div>

        <MotionStagger className="grid-2 pillars">
          {pillars.map(({ icon: Icon, title, desc }) => (
            <MotionItem key={title} variants={fadeUp}>
              <motion.div
                className="card pillar-card"
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
              >
                <div className="card-icon">
                  <Icon size={22} strokeWidth={1.75} />
                </div>
                <h3>{title}</h3>
                <p>{desc}</p>
              </motion.div>
            </MotionItem>
          ))}
        </MotionStagger>

        <motion.div
          className="attention-flow"
          variants={scaleIn}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <div className="flow-node">
            <span className="flow-label">User / Creator</span>
            <span className="flow-value">Voice + Content</span>
          </div>
          <motion.div
            className="flow-arrow"
            animate={{ x: [0, 6, 0], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          >
            →
          </motion.div>
          <div className="flow-node primary">
            <span className="flow-label">$NOISE Token</span>
            <span className="flow-value">Attention Economy</span>
          </div>
          <motion.div
            className="flow-arrow"
            animate={{ x: [0, 6, 0], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
          >
            →
          </motion.div>
          <div className="flow-node">
            <span className="flow-label">Network</span>
            <span className="flow-value">Rewards + Ownership</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
