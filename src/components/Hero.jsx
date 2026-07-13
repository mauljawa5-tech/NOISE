import { motion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import Waveform from './Waveform'
import ConnectWallet from './ConnectWallet'
import './Hero.css'

const ease = [0.22, 1, 0.36, 1]

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
}

const item = {
  hidden: { opacity: 0, y: 36 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease },
  },
}

export default function Hero() {
  return (
    <section id="hero" className="hero bg-grid">
      <div className="glow-orb glow-orb-primary hero-glow-1" />
      <div className="glow-orb glow-orb-primary hero-glow-2" />
      <div className="hero-scanlines" aria-hidden="true" />
      <div className="hero-ring hero-ring-1" aria-hidden="true" />
      <div className="hero-ring hero-ring-2" aria-hidden="true" />

      <motion.div
        className="container hero-content"
        variants={container}
        initial="hidden"
        animate="show"
      >
        <motion.div className="hero-badge" variants={item}>
          <Sparkles size={14} />
          <span>Attention Economy Protocol</span>
          <span className="badge-dot" />
          <span className="badge-chain">Robinhood Chain</span>
        </motion.div>

        <motion.h1 className="hero-title" variants={item}>
          Your Attention
          <br />
          <span className="text-gradient">Has Value.</span>
        </motion.h1>

        <motion.p className="hero-subtitle" variants={item}>
          $NOISE transforms voices, creativity, and communities into a
          decentralized digital economy powered by blockchain and AI.
        </motion.p>

        <motion.div className="hero-actions" variants={item}>
          <ConnectWallet className="connect-wallet-hero" label="Connect Wallet" />
          <a href="#attention" className="btn btn-outline">
            How It Works
            <ArrowRight size={18} />
          </a>
        </motion.div>

        <motion.div variants={item}>
          <Waveform bars={64} height={80} className="waveform-hero" intensity={1.35} />
        </motion.div>

        <motion.div className="hero-stats" variants={item}>
          {[
            { value: '1B', label: 'Total Supply' },
            { value: '40%', label: 'Community Rewards' },
            { value: '5', label: 'Ecosystem Layers' },
          ].map((stat, i) => (
            <div key={stat.label} className="stat-group">
              {i > 0 && <div className="stat-divider" />}
              <div className="stat">
                <motion.span
                  className="stat-value"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.9 + i * 0.12, duration: 0.5, ease }}
                >
                  {stat.value}
                </motion.span>
                <span className="stat-label">{stat.label}</span>
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}
