import { createRoot } from 'react-dom/client'
import { MotionConfig } from 'framer-motion'
import { creator } from './creator.config'
import { Header, Hero, About } from './components/Opening'
import { Networks, Audience } from './components/Numbers'
import { Portfolio, Gallery, Projects } from './components/Portfolio'
import { Services, Contact } from './components/Commercial'
import '@fontsource/archivo-black/latin-400.css'
import '@fontsource/barlow-condensed/latin-700.css'
import './style.css'
import './sections.css'

for (const [key, value] of Object.entries(creator.theme)) {
  document.documentElement.style.setProperty('--' + key, value)
}

createRoot(document.getElementById('root')!).render(
  <MotionConfig reducedMotion="user">
    <a href="#sobre" className="skip">Pular para o conteúdo</a>
    <Header/>
    <main>
      <Hero/>
      <About/>
      <Networks/>
      <Audience/>
      <Portfolio/>
      <Gallery/>
      <Projects/>
      <Services/>
    </main>
    <Contact/>
  </MotionConfig>,
)
