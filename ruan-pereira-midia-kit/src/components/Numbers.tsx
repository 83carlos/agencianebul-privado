import { motion, useReducedMotion } from 'framer-motion'
import { creator as c } from '../creator.config'
import { Count, Reveal, Socials } from './Shared'

export function Networks() {
  return <section className="section networks" id="redes">
    <div className="container">
      <Reveal className="section-heading">
        <div><span className="sticker">Nas</span><h2>Redes sociais</h2></div>
        <Socials/>
      </Reveal>
      <div className="followers">
        {c.networks.map((n,i)=><Reveal key={n.name} delay={i*.065}>
          <h3>{n.name}</h3>
          <strong className="total"><Count value={n.followers}/>M</strong>
          <span>{n.detail}</span>
        </Reveal>)}
      </div>
      <div className="breakdown">
        {c.networks.filter(n=>n.metrics.length).map(n=><Reveal key={n.name} className="network">
          <p>{n.name}</p>
          <div className="number-grid">
            {n.metrics.map(m=><div key={m.label}>
              <strong>{m.plus?'+':''}<Count value={m.amount}/>{m.unit}</strong>
              <p>{m.label}</p>
            </div>)}
          </div>
        </Reveal>)}
      </div>
      <p className="source">Dados do mídia kit · {c.edition}. {c.attribution}</p>
    </div>
  </section>
}

export function Audience() {
  const reduce = useReducedMotion()
  const {genders,cities} = c.audience
  return <section className="section audience" id="publico">
    <div className="spray" aria-hidden="true"/>
    <div className="container">
      <Reveal><span className="sticker">Meu</span><h2>Público</h2></Reveal>
      <div className="split">
        <Reveal className="audience-graph">
          <svg viewBox="0 0 112 112" aria-hidden="true">
            <circle cx="56" cy="56" r="46" fill="none" stroke="var(--orange)" strokeWidth="19"/>
            <motion.circle cx="56" cy="56" r="46" fill="none" stroke="var(--blue)" strokeWidth="19.4"
              initial={reduce?false:{pathLength:0}} whileInView={{pathLength:genders[0].amount/100}}
              viewport={{once:true}} transition={{duration:1.18,ease:'easeOut'}}/>
          </svg>
          <div>{genders.map(g=><p key={g.label}><strong><Count value={g.amount}/>%</strong>{g.label}</p>)}</div>
        </Reveal>
        <Reveal className="cities">
          <h3>Principais cidades de alcance</h3>
          <ol>{cities.map((city,i)=><li key={city}><span>0{i+1}</span>{city}</li>)}</ol>
        </Reveal>
      </div>
    </div>
  </section>
}
