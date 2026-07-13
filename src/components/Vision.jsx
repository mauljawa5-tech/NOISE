import { motion } from 'framer-motion'
import Waveform from './Waveform'
import './Sections.css'

const lines = [
  'Every voice matters.',
  'Every creator matters.',
  'Every community matters.',
]

export default function Vision() {
  return (
    <section id="vision" className="section vision-section">
      <div className="glow-orb glow-orb-primary vision-glow" />
      <div className="container vision-inner">
        <motion.span
          className="section-label"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          $NOISE Vision
        </motion.span>

        <motion.h2
          className="vision-title"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          The future internet will not only reward ownership.
          <br />
          <span className="text-gradient">It will reward participation.</span>
        </motion.h2>

        <div className="vision-lines">
          {lines.map((line, i) => (
            <motion.p
              key={line}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 * i, duration: 0.55 }}
            >
              {line}
            </motion.p>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <Waveform bars={48} height={64} className="waveform-hero" intensity={1.4} />
        </motion.div>

        <motion.p
          className="vision-tagline"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          $NOISE — The Blockchain Economy For Human Attention.
        </motion.p>
      </div>
    </section>
  )
}
