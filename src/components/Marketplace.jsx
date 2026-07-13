import {
  Disc3,
  ArrowLeftRight,
  Library,
  Heart,
  Headphones,
  Shield,
} from 'lucide-react'
import { motion } from 'framer-motion'
import { MotionItem, MotionStagger, fadeUp } from './Motion'
import './Sections.css'

const items = [
  { icon: Disc3, title: 'Music NFTs', desc: 'Own releases as on-chain assets with transparent provenance.' },
  { icon: ArrowLeftRight, title: 'Trade Audio Assets', desc: 'Liquid secondary markets for sound, stems, and rights.' },
  { icon: Library, title: 'Exclusive Releases', desc: 'Collect limited drops before they hit the open network.' },
  { icon: Heart, title: 'Support Artists', desc: 'Direct value flow from fans to independent creators.' },
  { icon: Headphones, title: 'Digital Libraries', desc: 'Build portable collections that travel with your wallet.' },
  { icon: Shield, title: 'Media Rights', desc: 'Podcast assets, voice collectibles, and licensed media.' },
]

const band = [
  {
    num: '01',
    title: 'NOISE Marketplace',
    desc: 'Music NFTs · Podcast assets · Voice collectibles · Media rights',
  },
  {
    num: '02',
    title: 'NOISE Radio Network',
    desc: 'Community channels · Creator stations · Tokenized streaming rewards',
  },
  {
    num: '03',
    title: 'NOISE ID',
    desc: 'Reputation · Creator history · Audience ownership · Achievements',
  },
]

export default function Marketplace() {
  return (
    <section id="marketplace" className="section section-alt">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
        >
          <span className="section-label">04 · Digital Sound Economy</span>
          <h2 className="section-title">NFT Audio Marketplace</h2>
          <p className="section-subtitle">
            Blockchain ownership for digital sound. Every track, podcast clip,
            and voice asset can become a tradable piece of culture.
          </p>
        </motion.div>

        <MotionStagger className="grid-3">
          {items.map(({ icon: Icon, title, desc }) => (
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

        <MotionStagger className="feature-band" fast>
          {band.map((b) => (
            <MotionItem key={b.num} variants={fadeUp}>
              <div className="feature-band-item">
                <span className="band-num">{b.num}</span>
                <div>
                  <h4>{b.title}</h4>
                  <p>{b.desc}</p>
                </div>
              </div>
            </MotionItem>
          ))}
        </MotionStagger>
      </div>
    </section>
  )
}
