import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUpRight, MapPin, Menu, Pause, Play, X } from 'lucide-react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { creator as c } from '../creator.config'
import { Logo, Marks, Reveal, Socials } from './Shared'

const links = [
  ['sobre', 'Sobre'], ['redes', 'Redes sociais'], ['publico', 'Público'],
  ['portfolio', 'Portfólio'], ['parcerias', 'Parcerias'],
]
export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const scroll = () => setScrolled(scrollY > 22)
    const close = () => { if(innerWidth >= 960) setOpen(false) }
    scroll()
    window.addEventListener('scroll', scroll, {passive:true})
    window.addEventListener('resize', close)
    return () => {window.removeEventListener('scroll', scroll);window.removeEventListener('resize', close)}
  }, [])
  return <header className={(scrolled ? 'scrolled ' : '') + (open ? 'open' : '')}
    onBlur={e=>{if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false)}}
    onKeyDown={e=>{if(e.key==='Escape'){setOpen(false);toggle.current?.focus()}}}
    onClick={e=>{if((e.target as Element).closest('a'))setOpen(false)}}>
    <div className="container topbar">
      <Logo/>
      <a href="#contato" className="contact-btn">Contato <ArrowUpRight size={19}/></a>
      <button ref={toggle} className="menu" aria-expanded={open} aria-controls="nav" aria-label={open ? 'Fechar menu' : 'Abrir menu'}
        onClick={()=>setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
      <nav id="nav" aria-label="Principal">
        {links.map(([id,title])=><a key={id} href={'#'+id}>{title}</a>)}
      </nav>
    </div>
    {open && <button className="outside" aria-label="Recolher navegação" tabIndex={-1} onClick={()=>setOpen(false)}/>}
  </header>
}

function Stamp() {
  return <a href="#sobre" className="stamp" aria-label={'• '+c.handle+' • Sobre mim'}>
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <defs><path id="seal" d="M60 60m-42 0a42 42 0 1 1 84 0a42 42 0 1 1 -84 0"/></defs>
      <text><textPath href="#seal" textLength="263">{(' • '+c.handle+' • Sobre mim').toUpperCase()}</textPath></text>
    </svg>
    <ArrowDown strokeWidth={1.8}/>
  </a>
}

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const [paused,setPaused] = useState(false)
  const {scrollYProgress} = useScroll({target:ref,offset:['start start','end start']})
  const y = useTransform(scrollYProgress, [0,1], ['0%','12%'])
  const names = c.name.split(' ')
  return <section id="inicio" ref={ref} aria-label={c.name} className={'hero'+(paused?' paused':'')}>
    <div className="sky">
      <motion.div className="hero-image" style={{y:reduce ? 0 : y}}>
        <img src={c.cover.src} srcSet={c.cover.mobile+' 720w, '+c.cover.src+' 1170w'}
          sizes="(max-width: 760px) 100vw, 64vw" alt={c.cover.alt} fetchPriority="high"/>
      </motion.div>
      <div className="spray spray-hero" aria-hidden="true"/>
      <div className="container hero-content">
        <div className="copy">
          <div className="eyebrow"><span className="sticker">Mídia kit</span></div>
          <h1>
            <span>{names[0]}<svg viewBox="0 0 95 91" className="rays" aria-hidden="true">
              <path d="M10 43Q12 24 23 3Q31 -2 32 7L15 46Q12 51 10 43M31 57Q48 33 70 21Q80 20 76 30Q57 44 35 61Q28 64 31 57M47 74Q69 67 90 71Q96 76 91 80Q69 80 47 81Q41 79 47 74" fill="currentColor"/>
            </svg></span>{' '}
            <span>{names.slice(1).join(' ')}<svg className="under" aria-hidden="true" viewBox="0 0 487 33" preserveAspectRatio="none"><path d="M6 24Q215 -12 479 8L474 12L484 17Q244 7 12 32L18 29L1 30Z" fill="currentColor"/></svg></span>
          </h1>
          <p>{c.role}</p>
          <div className="hero-buttons">
            <a className="pill" href="#portfolio"><Play fill="currentColor" size={17}/> Ver portfólio</a>
            <Socials/>
          </div>
        </div>
        <Stamp/>
      </div>
    </div>
    <div className="ticker">
      <span className="sr">{c.topics.join(', ')}</span>
      <div className="ribbon" aria-hidden="true">
        {[0,1].map(i=><div key={i}>{[...c.topics,...c.topics,...c.topics].map((t,j)=><span key={j}>{t}
          <svg width="38" height="38" viewBox="0 0 32 32"><path stroke="currentColor" strokeWidth="6" d="M16 1v30M1 16h30M5 5l22 22M5 27 27 5"/></svg>
        </span>)}</div>)}
      </div>
      <button onClick={()=>setPaused(!paused)} aria-label={paused?'Retomar animações':'Pausar animações'}>{paused?<Play size={16}/>:<Pause size={16}/>}</button>
    </div>
  </section>
}

export function About() {
  return <section className="about section" id="sobre">
    <Marks/>
    <div className="container split">
      <Reveal className="about-photo">
        <div className="spray" aria-hidden="true"/>
        <figure className="polaroid">
          <img loading="lazy" src={c.portrait.src} alt={c.portrait.alt}/>
          <figcaption>{c.handle}</figcaption>
        </figure>
        <svg className="loop" viewBox="0 0 149 110" aria-hidden="true"><path d="M147 11Q88-5 76 40C56 114 118 69 90 46Q67 23 15 84M15 52L8 94L46 92" fill="none" stroke="currentColor" strokeWidth="8" strokeLinecap="round"/></svg>
      </Reveal>
      <Reveal className="about-copy">
        <span className="sticker">Biografia</span>
        <h2>Quem é o<br/>{c.name.split(' ')[0]}?</h2>
        <p className="location"><MapPin size={19}/> {c.location}</p>
        {c.bio.map(paragraph=><p key={paragraph}>{paragraph}</p>)}
      </Reveal>
    </div>
  </section>
}
