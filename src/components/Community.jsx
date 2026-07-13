import {
  Wallet,
  Coins,
  Upload,
  Zap,
  Users,
  ArrowRight,
} from 'lucide-react'
import { motion } from 'framer-motion'
import ConnectWallet from './ConnectWallet'
import { MotionItem, MotionStagger, fadeUp } from './Motion'
import './Sections.css'

const steps = [
  {
    icon: Wallet,
    step: '01',
    title: 'Connect Wallet',
    desc: 'MetaMask, WalletConnect, or Coinbase Wallet.',
  },
  {
    icon: Coins,
    step: '02',
    title: 'Acquire $NOISE',
    desc: 'DEX, community pools, or ecosystem rewards.',
  },
  {
    icon: Upload,
    step: '03',
    title: 'Create or Consume',
    desc: 'Upload, listen, share, and collect media.',
  },
  {
    icon: Zap,
    step: '04',
    title: 'Earn $NOISE',
    desc: 'Creator rewards, incentives, attention mining.',
  },
  {
    icon: Users,
    step: '05',
    title: 'Participate',
    desc: 'Governance, marketplace, creator economy.',
  },
]

export default function Community() {
  return (
    <section id="community" className="section section-alt">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-label">Community</span>
          <h2 className="section-title">Your Journey Into $NOISE</h2>
          <p className="section-subtitle">
            From first wallet connection to full participation in the attention
            economy — five steps into the network.
          </p>
        </motion.div>

        <MotionStagger className="journey">
          {steps.map(({ icon: Icon, step, title, desc }, i) => (
            <MotionItem key={step} className="journey-step" variants={fadeUp}>
              <div className="journey-icon-wrap">
                <motion.div
                  className="card-icon journey-icon"
                  whileHover={{ scale: 1.08, rotate: 3 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <Icon size={22} strokeWidth={1.75} />
                </motion.div>
                {i < steps.length - 1 && <div className="journey-line" />}
              </div>
              <span className="journey-num">{step}</span>
              <h3>{title}</h3>
              <p>{desc}</p>
            </MotionItem>
          ))}
        </MotionStagger>

        <motion.div
          className="cta-banner"
          initial={{ opacity: 0, y: 28, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div>
            <h3>Ready to turn attention into ownership?</h3>
            <p>Join the network. Own your voice. Earn from participation.</p>
          </div>
          <div className="cta-actions">
            <ConnectWallet className="connect-wallet-banner" label="Connect Wallet" />
            <a href="#token" className="btn btn-outline">
              View Tokenomics
              <ArrowRight size={18} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
