import {
  Radio,
  Lock,
  BadgeCheck,
  Gift,
  Hexagon,
  Network,
} from 'lucide-react'
import { motion } from 'framer-motion'
import { MotionItem, MotionStagger, fadeUp } from './Motion'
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
  return (
    <section id="creatorfi" className="section section-alt">
      <div className="glow-orb glow-orb-primary section-glow-left" />
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
        >
          <span className="section-label">01 · CreatorFi Protocol</span>
          <h2 className="section-title">Monetize Directly. Own Everything.</h2>
          <p className="section-subtitle">
            A decentralized platform where creators launch channels, sell memberships,
            and earn community rewards — without centralized gatekeepers.
          </p>
        </motion.div>

        <MotionStagger className="grid-3">
          {features.map(({ icon: Icon, title, desc }) => (
            <MotionItem key={title} variants={fadeUp}>
              <motion.div
                className="card"
                whileHover={{ y: -6, borderColor: 'rgba(198,247,0,0.35)' }}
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
