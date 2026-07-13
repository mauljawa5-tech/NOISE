import { motion } from 'framer-motion'
import Waveform from './Waveform'
import Logo from './Logo'
import './Footer.css'

export default function Footer() {
  return (
    <motion.footer
      className="footer"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <div className="container footer-inner">
        <div className="footer-brand">
          <a href="#hero" className="logo">
            <Logo variant="full" size={40} animated />
          </a>
          <p>The Decentralized Attention Economy Protocol.</p>
          <Waveform bars={20} height={28} className="waveform-footer" />
        </div>

        <div className="footer-cols">
          <div>
            <h4>Protocol</h4>
            <a href="#attention">Attention Economy</a>
            <a href="#creatorfi">CreatorFi</a>
            <a href="#ai">AI Media</a>
            <a href="#marketplace">Marketplace</a>
          </div>
          <div>
            <h4>Token</h4>
            <a href="#token">Utility</a>
            <a href="#token">Tokenomics</a>
            <a href="#roadmap">Roadmap</a>
            <a href="#dao">DAO</a>
          </div>
          <div>
            <h4>Network</h4>
            <span>Robinhood Chain</span>
            <span>Ticker: $NOISE</span>
            <span>Supply: 1B</span>
            <span>SocialFi · AI Media</span>
          </div>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} $NOISE. All rights reserved.</span>
        <span className="footer-tag">Attention is the new asset class.</span>
      </div>
    </motion.footer>
  )
}
