import { useRef, useState, type ReactNode } from 'react'
import { ArrowUpRight, Expand, Instagram, Play } from 'lucide-react'
import { creator as c } from '../creator.config'
import { Arrows, Marks, Modal, Reveal } from './Shared'

type VideoItem = (typeof c.videos)[number]
type PhotoItem = (typeof c.photos)[number]
type ViewerProps = {
  items: (PhotoItem | VideoItem)[], index: number, onIndex: (n: number) => void,
}
function Viewer({items, index, onIndex}: ViewerProps) {
  const touchX = useRef(0)
  const item = items[index]
  const [error, setError] = useState(false)
  const step = (dir:number) => {
    setError(false)
    onIndex((index+dir+items.length)%items.length)
  }
  const isVideo = 'title' in item
  const label = isVideo ? item.title : item.caption
  return <Modal label={label} close={()=>onIndex(-1)} step={step}>
    <div className="viewer">
      <div className="stage" key={item.src}
        onTouchStart={e=>touchX.current=e.touches[0].clientX}
        onTouchEnd={e=>{
          const dx=e.changedTouches[0].clientX-touchX.current
          if (!isVideo && Math.abs(dx)>60) step(dx>0?-1:1)
        }}>
        {isVideo ? (error
          ? <a className="pill" href={item.link} target="_blank" rel="noreferrer">Ver no Instagram <ArrowUpRight/></a>
          : <video aria-label={item.title} src={item.src} poster={item.thumb} controls playsInline autoPlay onError={()=>setError(true)}/>)
          : <img src={item.src} alt={item.alt}/>}
      </div>
      <div className="viewer-actions">
        <div aria-live="polite">
          <p>{index+1} / {items.length} &nbsp; {label}</p>
          {item.link && <a href={item.link} target="_blank" rel="noreferrer">Ver no Instagram <ArrowUpRight size={15}/></a>}
        </div>
        <Arrows step={step} label={isVideo?'Vídeo':'Foto'}/>
      </div>
    </div>
  </Modal>
}

function Rail({id,tag,title,label,children}: {id:string,tag:string,title:string,label:string,children:ReactNode}) {
  const track = useRef<HTMLDivElement>(null)
  const step = (n:number) => {
    const rail = track.current!
    const max = rail.scrollWidth-rail.clientWidth
    const cards = [...rail.children] as HTMLElement[]
    const offsets = cards.map(card=>card.offsetLeft-cards[0].offsetLeft)
    const current = rail.scrollLeft
    const next = n>0 ? offsets.find(x=>x>current+4) : offsets.reverse().find(x=>x<current-4)
    const wrap = (n>0 && current>=max-4) || (n<0 && current<=4)
    rail.scrollTo({left:wrap ? (n>0?0:max) : next ?? 0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
  }
  return <section id={id} className="section rail-section">
    <div className="container">
      <Reveal className="section-heading">
        <div><span className="sticker">{tag}</span><h2>{title}</h2></div>
        <Arrows step={step} label={label}/>
      </Reveal>
      <div ref={track} className="rail">{children}</div>
    </div>
  </section>
}

export function Portfolio() {
  const [index,setIndex] = useState(-1)
  return <>
    <Rail id="portfolio" title="Portfólio" tag="Em vídeo" label="Reel">
      {c.videos.map((video,i)=>
        <button key={video.src} className="reel" onClick={()=>setIndex(i)} aria-label={'Reproduzir '+video.category+' '+video.title}>
          <img src={video.thumb} loading="lazy" alt=""/>
          <div className="play"><Play size={23} fill="currentColor"/></div>
          <span><b>{video.category}</b>{' '}{video.title}</span>
        </button>)}
    </Rail>
    {index>=0 && <Viewer items={c.videos} index={index} onIndex={setIndex}/>}
  </>
}

export function Gallery() {
  const [index,setIndex] = useState(-1)
  return <>
    <Rail id="galeria" title="Galeria" tag="Em fotos" label="Imagem">
      {c.photos.map((photo,i)=><button className="photo" key={photo.src} aria-label={'Ampliar '+photo.caption} onClick={()=>setIndex(i)}>
        <img loading="lazy" src={photo.thumb} alt={photo.alt}/>
        <span><Expand size={19}/></span>
      </button>)}
    </Rail>
    <div className="container more"><a href={c.contact.instagram} target="_blank" rel="noreferrer" className="text-link"><Instagram size={18}/> {c.handle} <ArrowUpRight size={17}/></a></div>
    {index>=0 && <Viewer items={c.photos} index={index} onIndex={setIndex}/>}
  </>
}

export function Projects() {
  const [index,setIndex] = useState(-1)
  return <>
    <section id="parcerias" className="section projects">
      <Marks/>
      <div className="container">
        <Reveal><span className="sticker">Parcerias</span><h2>Projetos <br/>realizados</h2></Reveal>
        <div className="projects-list">
          {c.projects.map((photo,i)=><Reveal key={photo.src} delay={i*.075}>
            <button className="polaroid" aria-label={'Ampliar campanha '+photo.caption} onClick={()=>setIndex(i)}>
              <img src={photo.thumb} alt={photo.alt} loading="lazy"/>
              <span>{photo.caption}</span>
            </button>
          </Reveal>)}
        </div>
      </div>
    </section>
    <section className="section brands">
      <div className="container">
        <Reveal><h2>Marcas</h2></Reveal>
        <div className="logos">
          {c.brands.map(b=><div key={b.name}><img loading="lazy" src={b.src} alt={b.name}/></div>)}
        </div>
      </div>
    </section>
    {index>=0 && <Viewer items={c.projects} index={index} onIndex={setIndex}/>}
  </>
}
