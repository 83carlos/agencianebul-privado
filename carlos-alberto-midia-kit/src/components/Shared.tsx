import { useEffect, useRef, type ReactNode, type TouchEvent } from 'react'
import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import { m, useReducedMotion } from 'framer-motion'
import { creator, type Photo } from '../creator.config'

export function Logo() {
  return <a className="brand" href="#inicio" aria-label={creator.initials + ' — Início'}>
    {creator.initials.split('').map((letter, index) => <span key={index}>{letter}</span>)}
  </a>
}

export function Picture({ photo, sizes = '50vw', className = '' }: { photo: Photo; sizes?: string; className?: string }) {
  return <img className={className} src={photo.src} srcSet={photo.thumb + ' 600w, ' + photo.src + ' 1440w'}
    sizes={sizes} alt={photo.alt} loading="lazy" decoding="async" />
}

export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduced = useReducedMotion()
  return <m.div className={className} initial={reduced ? false : { opacity: 0, y: 32 }}
    whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '0px 0px -5% 0px' }}
    transition={{ duration: .85, delay, ease: [.2, .7, .2, 1] }}>{children}</m.div>
}

export const padded = (value: number) => String(value).padStart(2, '0')
export const wrap = (index: number, total: number) => (index + total) % total

export function Direction({ step, label, move, disabled }: {
  step: -1 | 1; label: string; move: (by: number) => void; disabled?: boolean
}) {
  const Icon = step === 1 ? ArrowRight : ArrowLeft
  return <button type="button" aria-label={label} className={'circle ' + (step < 0 ? 'prev' : 'next')}
    disabled={disabled} onClick={() => move(step)}><Icon size={21} strokeWidth={1.35} /></button>
}

export function useSwipe(move: (step: number) => void) {
  const start = useRef<{ x: number; y: number } | null>(null)
  return {
    onTouchStart(event: TouchEvent) {
      const touch = event.touches[0]
      start.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null
    },
    onTouchEnd(event: TouchEvent) {
      const touch = event.changedTouches[0]
      if (!start.current || !touch) return
      const dx = start.current.x - touch.clientX
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(start.current.y - touch.clientY) * 1.5) {
        move(Math.sign(dx))
      }
      start.current = null
    },
  }
}

export function Dialog({ name, children, onDismiss, move }: {
  name: string; children: ReactNode; onDismiss: () => void; move?: (by: number) => void
}) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current!
    const previous = document.activeElement
    dialog.showModal()
    document.documentElement.classList.add('locked')
    return () => {
      dialog.close()
      document.documentElement.classList.remove('locked')
      if (previous instanceof HTMLElement) previous.focus({ preventScroll: true })
    }
  }, [])
  return <dialog ref={ref} className="viewer" aria-label={name}
    onClick={e => { if (e.target === e.currentTarget) onDismiss() }}
    onCancel={e => { e.preventDefault(); onDismiss() }}
    onKeyDown={e => {
      if (!move || e.target instanceof HTMLVideoElement) return
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault()
        move(e.key === 'ArrowLeft' ? -1 : 1)
      }
    }}>
    <button className="circle close" aria-label="Fechar" onClick={onDismiss}><X size={22} /></button>
    {children}
  </dialog>
}
