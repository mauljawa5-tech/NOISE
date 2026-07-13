import { Play, Share2, Compass, Users, Ear } from 'lucide-react'
import { motion } from 'framer-motion'
import { MotionItem, MotionStagger, fadeUp } from './Motion'
import './Sections.css'

const actions = [
  { icon: Ear, title: 'Listening', desc: 'Earn by giving attention to creators who deserve it.' },
  { icon: Share2, title: 'Sharing', desc: 'Amplify signal — distribution itself becomes valued work.' },
  { icon: Compass, title: 'Curating', desc: 'Surface quality media and get rewarded for taste.' },
  { icon: Play, title: 'Discovering', desc: 'Find new voices early and grow with their rise.' },
  { icon: Users, title: 'Building Communities', desc: 'Turn engagement graphs into living economic networks.' },
]

export default function SocialFi() {
  return (
    <section id="socialfi" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
        >
          <span className="section-label">02 · Social Attention Network</span>
          <h2 className="section-title">Engagement Has Economic Value</h2>
          <p className="section-subtitle">
            NOISE creates a SocialFi model where attention is measurable and
            rewarded. Users earn through participation — not just creators.
          </p>
        </motion.div>

        <MotionStagger className="grid-3 social-grid">
          {actions.map(({ icon: Icon, title, desc }) => (
            <MotionItem key={title} variants={fadeUp}>
              <motion.div
                className="card"
                whileHover={{ y: -6, scale: 1.01 }}
                transition={{ type: 'spring', stiffness: 280 }}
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
      </div>
    </section>
  )
}
