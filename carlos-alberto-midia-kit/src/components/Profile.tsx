import { useEffect, useRef, useState } from 'react'
import { animate, AnimatePresence, m, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Minus, Plus } from 'lucide-react'
import { creator } from '../creator.config'
import { Picture, Reveal } from './Shared'

export function About() {
  const section = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: section, offset: ['start end', 'end start'] })
  const position = useTransform(scrollYProgress, [0, 1], ['-6%', '6%'])
  return <section className="shell section about" id="sobre" ref={section} tabIndex={-1} aria-labelledby="profile-title">
    <figure>
      <div className="about-crop">
        <m.div style={reduced ? {} : { y: position }}><Picture photo={creator.portrait} sizes="(max-width: 760px) 94vw, 42vw" /></m.div>
      </div>
      <figcaption>{creator.name}<span>{creator.city}</span></figcaption>
    </figure>
    <div className="about-copy">
      <Reveal>
        <p className="kicker">Sobre mim</p>
        <h2 id="profile-title">{creator.quote[0]} <em>{creator.quote[1]}</em></h2>
      </Reveal>
      <Reveal delay={.08}>
        <p>Sou {creator.name}, tenho {creator.age} anos e crio conteúdo há {creator.years} anos.</p>
        {creator.biography.map(text => <p key={text}>{text}</p>)}
      </Reveal>
    </div>
  </section>
}

export function Topics() {
  const reduced = useReducedMotion()
  const rail = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: rail, offset: ['start end', 'end start'] })
  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-29%'])
  return <div ref={rail} className="topics">
    <m.ul style={reduced ? {} : { x }} aria-label="Temas de conteúdo">
      {creator.subjects.map(subject => <li key={subject}>{subject}</li>)}
      {!reduced && creator.subjects.map(subject => <li aria-hidden="true" key={'copy' + subject}>{subject}</li>)}
    </m.ul>
  </div>
}

export function Partnerships() {
  const [open, setOpen] = useState<number | null>(0)
  const reduced = useReducedMotion()
  return <section className="shell services section" id="parcerias" tabIndex={-1} aria-labelledby="service-title">
    <Reveal className="service-heading">
      <p className="kicker">Parcerias</p>
      <h2 id="service-title">O que eu<br /><em>entrego</em></h2>
      <p>{creator.partners}</p>
      <a className="underlined" href="#contato">Falar sobre um projeto</a>
    </Reveal>
    <div>
      <div className="offers">
        {creator.services.map((item, i) => {
          const active = open === i
          return <div className="offer" key={item.name}>
            <h3><button aria-expanded={active} aria-controls={'service-' + i}
              onClick={() => setOpen(active ? null : i)}>{item.name}
              {active ? <Minus strokeWidth={1.3} /> : <Plus strokeWidth={1.3} />}
            </button></h3>
            <div id={'service-' + i}>
              <AnimatePresence initial={false}>
                {active && <m.div className="offer-content" initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: reduced ? 0 : .32 }}>
                  <p>{item.text}</p>
                </m.div>}
              </AnimatePresence>
            </div>
          </div>
        })}
      </div>
      <div className="deliverables">
        <h3 className="kicker">Da ideia à publicação</h3>
        <ul>{creator.deliverables.map(item => <li key={item}>{item}</li>)}</ul>
      </div>
    </div>
  </section>
}

const format = new Intl.NumberFormat('pt-BR')

function Count({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: .5 })
  const reduced = useReducedMotion()
  useEffect(() => {
    if (reduced || !inView) return
    const number = ref.current!
    const animation = animate(0, value, {
      ease: 'easeOut', duration: 1.4,
      onUpdate: n => { number.textContent = format.format(Math.round(n)) },
    })
    return () => animation.stop()
  }, [inView, reduced, value])
  return <><span aria-hidden="true" ref={ref}>{format.format(value)}</span><span className="sr-only">{format.format(value)}</span></>
}

export function Audience() {
  const reduced = useReducedMotion()
  return <section id="audiencia" className="audience section" tabIndex={-1} aria-labelledby="audience-title">
    <div className="shell">
      <Reveal>
        <p className="kicker">Instagram</p>
        <h2 id="audience-title">Minha audiência</h2>
      </Reveal>
      <dl className="numbers">
        {creator.metrics.map(stat => <div key={stat.label}>
          <dt>{stat.label} <span>{stat.period}</span></dt>
          <dd><Count value={stat.value} /></dd>
        </div>)}
      </dl>
      <Reveal className="demographics">
        <div>
          <h3 className="kicker">Gênero</h3>
          {creator.audience.gender.map(group => <div className="gender" key={group.label}>
            <p>{group.label}<span>{group.percent}%</span></p>
            <div><m.i style={{ width: group.percent + '%' }} initial={reduced ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1, ease: 'easeOut' }} /></div>
          </div>)}
        </div>
        <div>
          <h3 className="kicker">Principal faixa etária</h3>
          <p className="age">{creator.audience.age}</p>
        </div>
        <div>
          <h3 className="kicker">Principais cidades</h3>
          <ul className="cities">{creator.audience.cities.map(city => <li key={city}>{city}</li>)}</ul>
        </div>
      </Reveal>
    </div>
  </section>
}
