import Waveform from './Waveform'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <a href="#hero" className="logo">
            <span className="logo-mark">
              <span className="logo-bars">
                <i /><i /><i /><i />
              </span>
            </span>
            <span className="logo-text">
              NOISE<span className="logo-dollar">$</span>
            </span>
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
    </footer>
  )
}
