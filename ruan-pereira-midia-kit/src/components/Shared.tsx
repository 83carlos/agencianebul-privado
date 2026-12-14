import { type ReactNode, useEffect, useRef, useState } from 'react'
import { animate, motion, useInView, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Instagram, X } from 'lucide-react'
import { creator as c } from '../creator.config'

export function Reveal({ children, className = '', delay = 0 }: {children: ReactNode, className?: string, delay?: number}) {
  const reduce = useReducedMotion()
  return <motion.div className={className}
    initial={reduce ? false : { opacity: 0, y: 26 }}
    whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '0px 0px 30px' }}
    transition={{ duration: .63, delay, ease: [.16, 1, .3, 1] }}>
    {children}
  </motion.div>
}

export function Count({ value }: {value: number}) {
  const ref = useRef<HTMLSpanElement>(null)
  const seen = useInView(ref, {once:true})
  const reduce = useReducedMotion()
  const [number, setNumber] = useState(0)
  const digits = String(value).split('.')[1]?.length ?? 0
  const format = (n: number) => n.toFixed(digits).replace('.', ',')
  useEffect(() => {
    if (!seen || reduce) return
    const animation = animate(0, value, { duration: 1.1, ease: 'easeOut', onUpdate: setNumber })
    return () => animation.stop()
  }, [seen, reduce, value])
  return <span ref={ref}><span aria-hidden="true">{format(reduce ? value : number)}</span><span className="sr">{format(value)}</span></span>
}

export function Socials() {
  return <div className="socials">
    <a className="circle" href={c.contact.instagram} aria-label={'Instagram de '+c.name} target="_blank" rel="noreferrer"><Instagram size={22} /></a>
    <a className="circle" href={c.contact.tiktok} aria-label={'TikTok de '+c.name} target="_blank" rel="noreferrer">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16 2h-3.7v13.65a3.1 3.1 0 1 1-2.2-3V8.89a6.74 6.74 0 1 0 5.9 6.76V8.82A9.13 9.13 0 0 0 21.42 10V6.37C18.25 6.17 16.46 4.57 16 2Z"/></svg>
    </a>
  </div>
}

export function Arrows({ step, label }: {step:(n:number)=>void, label:string}) {
  return <div className="arrows">
    <button className="circle" aria-label={label + ' anterior'} onClick={() => step(-1)}><ArrowLeft /></button>
    <button className="circle" aria-label={label + ' seguinte'} onClick={() => step(1)}><ArrowRight /></button>
  </div>
}

export function Modal({ children, label, close, step }: {children: ReactNode, label: string, close: () => void, step?: (n:number)=>void}) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current!
    const saved = document.body.style.overflow
    const before = document.activeElement as HTMLElement
    dialog.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      dialog.close()
      document.body.style.overflow = saved
      before?.focus({preventScroll:true})
    }
  }, [])
  return <dialog ref={ref} aria-label={label} onCancel={e=>{e.preventDefault();close()}}
    onClick={e=>{ if(e.target === e.currentTarget) close() }}
    onKeyDown={e=>{
      if (!step || (e.target as HTMLElement).tagName==='VIDEO') return
      if (e.key==='ArrowLeft') step(-1)
      if (e.key==='ArrowRight') step(1)
    }}>
    <button className="close circle" onClick={close} aria-label="Fechar"><X/></button>
    {children}
  </dialog>
}

export function Marks() {
  return <svg className="marks" aria-hidden="true" viewBox="0 0 200 135" fill="none" stroke="currentColor" strokeWidth="6.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 46 61 6M21 3l21 50M53 48l54-35M66 8l18 51M88 48l44-32M101 4l18 51M125 31l43-26M138 4l14 40M166 49l27-27M166 9l19 43M35 91l42-34M46 54l21 44M77 80l52-32M96 41l8 50M115 77l50-38M132 40l15 42M76 121l36-25M84 90l22 38"/>
  </svg>
}

export function Logo() {
  return <a className="logo" aria-label={c.initials + '. ' + c.name + ' — Início'} href="#inicio">{c.initials}<i>.</i></a>
}
