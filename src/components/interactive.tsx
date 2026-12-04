'use client'

import { Check, Copy } from 'lucide-react'
import { animate, useInView, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

export function Metric({ value, suffix, prefix = '' }: { value: number; suffix: string; prefix?: string }) {
  const element = useRef<HTMLSpanElement>(null)
  const visible = useInView(element, { once: true })
  const reduced = useReducedMotion()
  useEffect(() => {
    if (!visible || reduced || prefix || !element.current || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const node = element.current
    const animation = animate(0, value, { duration: .85, onUpdate: current => { node.textContent = String(Math.round(current)) } })
    return () => { animation.stop(); node.textContent = String(value) }
  }, [visible, reduced, prefix, value])
  return <span><span className="sr-only">{prefix + value + suffix}</span><span aria-hidden="true">{prefix}<span ref={element}>{value}</span>{suffix}</span></span>
}

export function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState('')
  return <div>
    <button type="button" className="button secondary" onClick={async () => {
      try { await navigator.clipboard.writeText(email); setStatus('Email copied') }
      catch { setStatus('Clipboard unavailable. Select the email address to copy it.') }
    }}>{status === 'Email copied' ? <Check size={16}/> : <Copy size={16}/>} Copy email</button>
    <span className="copy-status" role="status">{status}</span>
  </div>
}
