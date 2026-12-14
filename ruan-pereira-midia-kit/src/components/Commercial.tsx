import { useState, type FormEvent } from 'react'
import { ArrowUp, ArrowUpRight, Mail, MapPin, MessageCircle, Plus } from 'lucide-react'
import { creator as c } from '../creator.config'
import { Logo, Marks, Modal, Reveal, Socials } from './Shared'

export function Services(){
  return <section className="section services">
    <div className="container split">
      <Reveal><h2>O que<br/>podemos<br/>fazer <em>juntos?</em></h2></Reveal>
      <Reveal>
        {c.services.map(([name,desc],i)=><details key={name} name="servico">
          <summary><span>0{i+1}</span>{name}<Plus aria-hidden="true"/></summary>
          <p>{desc}</p>
        </details>)}
      </Reveal>
    </div>
  </section>
}

function Brief({close}: {close:()=>void}) {
  const [draft,setDraft] = useState('')
  const submit = (e:FormEvent<HTMLFormElement>)=>{
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const field = (k:string)=>String(form.get(k)).trim()
    const subject = field('parceria')+' — '+field('empresa')
    const body = 'Olá, equipe de '+c.name+'!\n\n'+field('mensagem')+'\n\n'+field('nome')+' | '+field('empresa')+'\n'+field('email')
    setDraft('mailto:'+c.contact.email+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body))
  }
  return <Modal close={close} label="Proposta de parceria">
    <form onSubmit={submit} onChange={()=>setDraft('')} className="brief">
      <h2>Proposta de<br/>parceria</h2>
      <p>Prepare um rascunho para abrir no seu aplicativo de e-mail. O site não armazena nem envia seus dados.</p>
      <div className="fields">
        <label>Nome<input name="nome" required maxLength={75} autoComplete="name"/></label>
        <label>Empresa<input name="empresa" required maxLength={90} autoComplete="organization"/></label>
        <label>E-mail<input name="email" required type="email" maxLength={150} autoComplete="email"/></label>
        <label>Tipo de parceria<select required name="parceria" defaultValue="">
          <option disabled value="">Selecione</option>
          {c.services.map(([name])=><option key={name}>{name}</option>)}<option>Outra</option>
        </select></label>
      </div>
      <label>Mensagem<textarea required name="mensagem" rows={3} maxLength={800}/></label>
      {draft?<div role="status"><a className="pill" href={draft}>Abrir rascunho no e-mail <ArrowUpRight size={18}/></a></div>
        :<button className="pill">Preparar proposta <Mail size={18}/></button>}
    </form>
  </Modal>
}

export function Contact(){
  const [open,setOpen] = useState(false)
  return <footer className="section contact" id="contato">
    <Marks/>
    <div className="container">
      <div className="split">
        <Reveal>
          <span className="sticker">Contato</span>
          <h2>Vamos<br/>conversar?</h2>
          <button className="pill" onClick={()=>setOpen(true)}>Criar proposta <ArrowUpRight size={21}/></button>
        </Reveal>
        <Reveal className="contacts">
          <h3>Assessoria</h3>
          <a href={c.contact.whatsapp} target="_blank" rel="noreferrer" aria-label={'WhatsApp da assessoria '+c.contact.phone}>
            <MessageCircle/> {c.contact.phone} <ArrowUpRight size={19}/></a>
          <a href={'mailto:'+c.contact.email}><Mail/><span>{c.contact.email}</span></a>
          <p><MapPin/> {c.location}</p>
          <Socials/>
        </Reveal>
      </div>
      <div className="credits">
        <Logo/><p>© {new Date().getFullYear()} {c.name}</p>
        <p>Design e desenvolvimento por <strong>{c.credit}</strong></p>
        <a aria-label="Voltar ao início" className="circle" href="#inicio"><ArrowUp/></a>
      </div>
    </div>
    {open && <Brief close={()=>setOpen(false)}/>}
  </footer>
}
