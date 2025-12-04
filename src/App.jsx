import { useState, useEffect } from 'react'
import './components/App.css'
import './themes/theme-dark-glass.css'
import './themes/theme-vibrant.css'
import './themes/theme-minimal.css'
import DesignSwitcher from './components/DesignSwitcher'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Stats from './components/Stats'
import Features from './components/Features'
import AppShowcase from './components/AppShowcase'
import Integrations from './components/Integrations'
import Testimonials from './components/Testimonials'
import Pricing from './components/Pricing'
import Contact from './components/Contact'
import Footer from './components/Footer'

const themeMap = {
  1: null, // Default neumorphic (no data-theme)
  2: 'dark-glass',
  3: 'vibrant',
  4: 'minimal',
}

function App() {
  const [currentDesign, setCurrentDesign] = useState(1)

  useEffect(() => {
    const theme = themeMap[currentDesign]
    if (theme) {
      document.documentElement.setAttribute('data-theme', theme)
    } else {
      document.documentElement.removeAttribute('data-theme')
    }
  }, [currentDesign])

  return (
    <>
      <DesignSwitcher
        currentDesign={currentDesign}
        onDesignChange={setCurrentDesign}
      />
      <div className="app" style={{ paddingTop: '70px' }}>
        <Navbar />
        <main>
          <Hero />
          <Stats />
          <Features />
          <AppShowcase />
          <Integrations />
          <Testimonials />
          <Pricing />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  )
}

export default App
