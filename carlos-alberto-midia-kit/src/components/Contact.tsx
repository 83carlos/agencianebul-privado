import { Instagram } from 'lucide-react'
import { creator } from '../creator.config'
import { Logo, Picture, Reveal } from './Shared'

export function Contact() {
  return <>
    <section id="contato" className="contact" tabIndex={-1} aria-labelledby="contact-title">
      <Picture photo={creator.contactPhoto} sizes="100vw" />
      <Reveal className="shell contact-content">
        <p className="kicker">Contato comercial</p>
        <h2 id="contact-title">{creator.contact.title}</h2>
        <a className="primary" href={creator.instagram.message} target="_blank" rel="noreferrer">
          <Instagram size={18} />Conversar no Instagram
        </a>
        <p>{creator.contact.conditions}</p>
      </Reveal>
    </section>
    <footer className="shell">
      <Logo />
      <p>© {creator.year} {creator.name}</p>
      <a href={creator.instagram.url} target="_blank" rel="noreferrer">@{creator.instagram.username}</a>
      <p>Design &amp; Development by <strong>{creator.agency}</strong>.</p>
    </footer>
  </>
}
