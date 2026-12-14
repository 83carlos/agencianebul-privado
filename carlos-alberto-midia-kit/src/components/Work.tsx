import { useEffect, useRef, useState } from 'react'
import { Expand, Instagram, Play } from 'lucide-react'
import { m, useReducedMotion } from 'framer-motion'
import { creator, type Reel } from '../creator.config'
import { Dialog, Direction, Picture, Reveal, padded, useSwipe, wrap } from './Shared'

function ReelCover({ reel, autoplay, onOpen }: { reel: Reel; autoplay: boolean; onOpen: () => void }) {
  const [preview, setPreview] = useState(false)
  const reduced = useReducedMotion()
  return <button className="reel" aria-haspopup="dialog" onClick={() => { setPreview(false); onOpen() }}
    onPointerEnter={event => { if (event.pointerType === 'mouse' && !reduced) setPreview(true) }}
    onPointerLeave={() => setPreview(false)} onBlur={() => setPreview(false)}>
    <span className="poster">
      <img loading="lazy" decoding="async" src={reel.poster} alt="" />
      {(preview || autoplay) && <video src={reel.preview} muted playsInline autoPlay loop aria-hidden="true" />}
      <span className="clip-meta">
        <span className="play"><Play strokeWidth={1.5} fill="currentColor" size={14} /></span>
        <span>{reel.duration}</span>
      </span>
    </span>
    <span className="reel-title"><span className="sr-only">Assistir a </span>{reel.title}</span>
  </button>
}

export function Portfolio() {
  const [current, setCurrent] = useState<number | null>(null)
  const [failed, setFailed] = useState(false)
  const reels = creator.portfolio
  const [mobilePreview, setMobilePreview] = useState<number | null>(null)
  const grid = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced || current !== null || !window.matchMedia('(pointer: coarse)').matches) return
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
    if (connection?.saveData) return
    const cards = [...grid.current!.children]
    const active = new Set<Element>()
    // A narrow band of the viewport activates just one preview on touch screens.
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) active.add(entry.target)
        else active.delete(entry.target)
      }
      const index = cards.findIndex(card => active.has(card))
      setMobilePreview(index < 0 ? null : index)
    }, { rootMargin: '-40% 0px -40% 0px' })
    cards.forEach(card => observer.observe(card))
    return () => observer.disconnect()
  }, [current, reduced])
  const active = current === null ? null : reels[current]
  function move(by: number) {
    setFailed(false)
    setCurrent(n => n === null ? null : wrap(n + by, reels.length))
  }

  return <section className="work section shell" id="portfolio" tabIndex={-1} aria-labelledby="work-title">
    <div className="work-heading">
      <Reveal>
        <p className="kicker">Portfólio audiovisual</p>
        <h2 id="work-title">Trabalhos</h2>
        <a className="underlined" href={creator.instagram.url + 'reels/'} target="_blank" rel="noreferrer">Ver Reels no Instagram</a>
      </Reveal>
    </div>
    <div className="work-grid" ref={grid}>
      {reels.map((reel, index) => <Reveal key={reel.source} delay={(index % 3) * .07}>
        <ReelCover reel={reel} autoplay={!reduced && current === null && mobilePreview === index} onOpen={() => { setFailed(false); setCurrent(index) }} />
      </Reveal>)}
    </div>
    {active && current !== null && <Dialog name={active.title} move={move} onDismiss={() => setCurrent(null)}>
      <div className={'screen' + (active.wide ? ' wide' : '')}>
        {!failed ? <video key={active.video} src={active.video} aria-label={active.description} poster={active.poster}
          controls playsInline autoPlay onError={() => setFailed(true)}>
          <track kind="captions" label="Português" srcLang="pt-BR" src={active.captions} />
        </video> :
          <p className="unavailable">Não foi possível carregar o vídeo. <a href={active.source} target="_blank" rel="noreferrer">Abrir no Instagram</a></p>}
        <div className="viewer-caption"><strong>{active.title}</strong><a href={active.source} target="_blank" rel="noreferrer"><Instagram size={16} />Ver original</a></div>
      </div>
      <div className="viewer-actions">
        <Direction step={-1} label="Reel anterior" move={move} /><span aria-live="polite">{padded(current + 1)} / {padded(reels.length)}</span>
        <Direction step={1} label="Próximo Reel" move={move} />
      </div>
    </Dialog>}
  </section>
}

export function Gallery() {
  const images = creator.gallery
  const strip = useRef<HTMLDivElement>(null)
  const [start, setStart] = useState(true)
  const [end, setEnd] = useState(false)
  const [active, setActive] = useState<number | null>(null)
  const reduced = useReducedMotion()
  const move = (step: number) => setActive(n => n === null ? null : wrap(n + step, images.length))
  const swipe = useSwipe(move)

  useEffect(() => {
    const rail = strip.current!
    const update = () => {
      setStart(rail.scrollLeft <= 2)
      setEnd(rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 3)
    }
    const observer = new ResizeObserver(update)
    observer.observe(rail)
    rail.addEventListener('scroll', update, { passive: true })
    return () => {
      observer.disconnect()
      rail.removeEventListener('scroll', update)
    }
  }, [])

  function scroll(by: number) {
    const rail = strip.current!
    const stops = [...rail.children].map(item => (item as HTMLElement).offsetLeft)
    const next = by > 0
      ? stops.find(left => left > rail.scrollLeft + 4)
      : stops.findLast(left => left < rail.scrollLeft - 4)
    rail.scrollTo({ left: next ?? (by < 0 ? 0 : rail.scrollWidth), behavior: reduced ? 'instant' : 'smooth' })
  }
  return <section className="gallery section" id="galeria" tabIndex={-1} aria-labelledby="gallery-title">
    <Reveal className="shell gallery-intro">
      <div>
        <p className="kicker">Galeria</p>
        <h2 id="gallery-title">Em fotos</h2>
      </div>
      <div className="rail-controls">
        <Direction step={-1} move={scroll} disabled={start} label="Voltar na galeria" />
        <Direction step={1} move={scroll} disabled={end} label="Avançar na galeria" />
      </div>
    </Reveal>
    <div className="gallery-scroll" ref={strip}>
      {images.map((photo, index) => <button key={photo.file} className="frame" aria-haspopup="dialog"
        aria-label={'Ampliar foto ' + (index + 1) + ' — ' + photo.alt} onClick={() => setActive(index)}>
        <Picture photo={photo} sizes="(max-width: 740px) 75vw, 36vw" />
        <span><Expand size={19} /></span>
      </button>)}
    </div>
    {active !== null && <Dialog name="Galeria de fotografias" move={move} onDismiss={() => setActive(null)}>
      <div className="enlarged" {...swipe}>
        <m.img key={images[active].src} src={images[active].src} alt={images[active].alt}
          initial={reduced ? false : { opacity: .6, scale: .985 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: .3 }} />
        <a className="original" href={images[active].source} target="_blank" rel="noreferrer"><Instagram size={16} />Ver original</a>
      </div>
      <div className="viewer-actions">
        <Direction step={-1} move={move} label="Foto anterior" />
        <span aria-live="polite">{padded(active + 1)} / {padded(images.length)}</span>
        <Direction step={1} move={move} label="Próxima foto" />
      </div>
    </Dialog>}
  </section>
}
