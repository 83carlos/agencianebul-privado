import { useEffect, useRef, useState } from 'react'
import { ChevronDown, Instagram, Menu, Pause, Play, X } from 'lucide-react'
import { AnimatePresence, m, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { creator } from '../creator.config'
import { Direction, Logo, padded, useSwipe, wrap } from './Shared'

const sections = [
  ['sobre', 'Sobre'], ['portfolio', 'Portfólio'], ['galeria', 'Galeria'],
  ['parcerias', 'Parcerias'], ['audiencia', 'Audiência'],
]

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 42)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return <>
    {open && <div className="nav-backdrop" onClick={() => setOpen(false)} />}
    <header className={'site-header' + (scrolled ? ' scrolled' : '') + (open ? ' expanded' : '')}
      onKeyDown={e => { if (e.key === 'Escape') { setOpen(false); toggle.current?.focus() } }}
      onBlur={e => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false) }}
      onClick={e => { if ((e.target as Element).closest('a')) setOpen(false) }}>
      <div className="shell head-inner">
        <Logo />
        <button ref={toggle} className="menu" aria-expanded={open} aria-controls="nav"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav id="nav" aria-label="Principal">
          {sections.map(([id, title]) => <a key={id} href={'#' + id}>{title}</a>)}
        </nav>
        <a className="contact-link" href="#contato">Fechar parceria</a>
      </div>
    </header>
  </>
}

export function Cover() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [hidden, setHidden] = useState(document.hidden)
  const reduced = useReducedMotion()
  const section = useRef<HTMLElement>(null)
  const visible = useInView(section, { amount: .35 })
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end start'] })
  const offset = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const shrink = useTransform(scrollYProgress, [0, .85], [1, .84])
  const opacity = useTransform(scrollYProgress, [.03, .68], [1, 0])
  const slides = creator.cover
  const current = slides[index]
  const move = (step: number) => setIndex(n => wrap(n + step, slides.length))
  const swipe = useSwipe(move)
  const running = !paused && !reduced && visible && !hidden

  useEffect(() => {
    const changed = () => setHidden(document.hidden)
    document.addEventListener('visibilitychange', changed)
    return () => document.removeEventListener('visibilitychange', changed)
  }, [])

  return <section className="cover" id="inicio" ref={section} aria-label="Capa e retratos" tabIndex={-1}
    {...swipe} onKeyDown={e => {
      if (e.key === 'ArrowLeft') move(-1)
      if (e.key === 'ArrowRight') move(1)
    }}>
    <m.div className="stage" style={reduced ? {} : { y: offset, scale: shrink }}>
      <AnimatePresence initial={false}>
        <m.div className={'still ' + current.position} key={current.photo.src}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0 : .85 }}>
          <img src={current.photo.src} srcSet={current.photo.thumb + ' 600w, ' + current.photo.src + ' 1440w'}
            sizes="(max-width: 700px) 100vw, 100vh" alt={current.photo.alt} fetchPriority="high"
            className={running ? 'drift' : 'drift resting'} />
        </m.div>
      </AnimatePresence>
    </m.div>
    <div className="cover-shade" />
    <div className="shutters" aria-hidden="true">
      {Array.from({ length: 8 }, (_, i) => <span key={i} />)}
    </div>
    <m.div className="cover-title" style={reduced ? {} : { opacity }}>
      <h1 aria-label={creator.name}>{creator.name.split(' ').map((word, i) =>
        <span key={i}><span>{i > 0 ? ' ' : ''}{word}</span></span>)}</h1>
      <p>{creator.occupation.map(text => <span key={text}>{text}</span>)}</p>
    </m.div>
    <div className="cover-controls shell">
      <Direction step={-1} label="Retrato anterior" move={move} />
      <Direction step={1} label="Próximo retrato" move={move} />
    </div>
    <div className="footline shell">
      <a className="social" href={creator.instagram.url} target="_blank" rel="noreferrer">
        <Instagram size={17} />@{creator.instagram.username}
      </a>
      <a className="scroll-down" href="#sobre" aria-label="Explorar o perfil">
        <span>Explorar</span><ChevronDown size={19} />
      </a>
      <div className="pager">
        <span aria-live={running ? 'off' : 'polite'}>{padded(index + 1)}</span>
        <span className="rail">
          <span key={index} className={running ? 'elapsed' : 'elapsed resting'} onAnimationEnd={() => move(1)} />
        </span>
        <span>{padded(slides.length)}</span>
        {!reduced && <button aria-label={paused ? 'Retomar apresentação' : 'Pausar apresentação'}
          onClick={() => setPaused(p => !p)}>{paused ? <Play size={14} /> : <Pause size={14} />}</button>}
      </div>
    </div>
  </section>
}
