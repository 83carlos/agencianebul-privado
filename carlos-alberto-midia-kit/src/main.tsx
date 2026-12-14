import { createRoot } from 'react-dom/client'
import { LazyMotion, domAnimation, MotionConfig } from 'framer-motion'
import { creator } from './creator.config'
import { Header, Cover } from './components/Cover'
import { About, Topics, Partnerships, Audience } from './components/Profile'
import { Portfolio, Gallery } from './components/Work'
import { Contact } from './components/Contact'
import './styles.css'

for (const [key, value] of Object.entries(creator.theme)) {
  document.documentElement.style.setProperty('--' + key, value)
}

createRoot(document.getElementById('root')!).render(
  <LazyMotion features={domAnimation} strict>
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#sobre">Pular para o conteúdo</a>
      <Header />
      <main>
        <Cover />
        <About />
        <Topics />
        <Portfolio />
        <Gallery />
        <Partnerships />
        <Audience />
        <Contact />
      </main>
    </MotionConfig>
  </LazyMotion>,
)
