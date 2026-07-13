import ParticleField from './components/ParticleField'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import AttentionEconomy from './components/AttentionEconomy'
import CreatorFi from './components/CreatorFi'
import SocialFi from './components/SocialFi'
import AIMedia from './components/AIMedia'
import Marketplace from './components/Marketplace'
import TokenUtility from './components/TokenUtility'
import Roadmap from './components/Roadmap'
import DAO from './components/DAO'
import Community from './components/Community'
import Vision from './components/Vision'
import Footer from './components/Footer'
import CursorGlow from './components/CursorGlow'
import './App.css'

function App() {
  return (
    <div className="app">
      <ParticleField density={48} />
      <CursorGlow />
      <Navbar />
      <main>
        <Hero />
        <AttentionEconomy />
        <CreatorFi />
        <SocialFi />
        <AIMedia />
        <Marketplace />
        <TokenUtility />
        <Roadmap />
        <DAO />
        <Community />
        <Vision />
      </main>
      <Footer />
    </div>
  )
}

export default App
