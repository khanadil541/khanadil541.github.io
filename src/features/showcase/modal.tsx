'use client'

import { Component, lazy, Suspense, useLayoutEffect, useRef, type CSSProperties, type ReactNode } from 'react'
import Link from 'next/link'
import { X } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { ProjectArtwork } from '@/components/project-artwork'
import type { ProjectPreview } from '@/content/projects'

const Preview = lazy(() => import('./previews'))

class PreviewBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() {
    return this.state.failed ? <p role="alert">The preview couldn’t load. The full case study is available below.</p> : this.props.children
  }
}

export function ProjectShowcaseModal({ project, close, opener }: {
  project: ProjectPreview
  close: () => void
  opener: HTMLElement | null
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const dismiss = useRef<HTMLButtonElement>(null)
  const preview = useRef<HTMLElement>(null)
  const closing = useRef(false)
  const reduced = useReducedMotion()

  useLayoutEffect(() => {
    closing.current = false
    const element = dialog.current
    const fallback = document.querySelector<HTMLElement>('[data-project-trigger="' + CSS.escape(project.slug) + '"]')
    const previousOverflow = document.body.style.overflow
    const previousGutter = document.documentElement.style.scrollbarGutter
    document.documentElement.style.scrollbarGutter = 'stable'
    document.body.style.overflow = 'hidden'
    element?.showModal()
    dismiss.current?.focus({ preventScroll: true })
    return () => {
      element?.close()
      document.body.style.overflow = previousOverflow
      document.documentElement.style.scrollbarGutter = previousGutter
      const restore = opener?.isConnected && opener.dataset.projectTrigger === project.slug ? opener : fallback
      restore?.focus({ preventScroll: true })
    }
  }, [opener, project.slug])

  function dismissShowcase() {
    if (closing.current) return
    closing.current = true
    close()
  }

  const kind = project.preview?.kind
  const previewAction = kind === 'flow' ? 'Explore Architecture' : kind === 'video' ? 'Watch Demo' : 'Open Interactive Demo'

  return <dialog ref={dialog} className="showcase-dialog" aria-labelledby="showcase-title"
    style={{ '--showcase-accent': project.accent } as CSSProperties}
    onCancel={event => { event.preventDefault(); dismissShowcase() }}
    onClick={event => { if (event.target === event.currentTarget) dismissShowcase() }}
    onKeyDown={event => {
      if (event.key !== 'Tab') return
      const controls = Array.from(event.currentTarget.querySelectorAll<HTMLElement>('a[href], button, input, select, textarea, summary, video[controls], [tabindex="0"]'))
        .filter(control => !control.matches(':disabled') && control.getClientRects().length)
      const first = controls[0]
      const last = controls.at(-1)
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus() }
      if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus() }
    }}>
    <motion.div className="showcase-shade" aria-hidden="true" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : .2 }}/>
    <motion.div className="showcase-shell" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : .23 }}>
      <header className="showcase-bar">
        <span className="eyebrow">Selected work</span>
        <button ref={dismiss} className="icon-button" type="button" onClick={dismissShowcase} aria-label="Close project showcase"><X size={21}/></button>
      </header>
      <div className="showcase-scroll">
        <div className="showcase-columns">
          <div className="showcase-description">
            <p className="eyebrow">{project.category}</p>
            <h2 id="showcase-title">{project.name}</h2>
            <p className="showcase-summary">{project.summary}</p>
            {project.highlights.filter(section => section.title === 'Business problem').map(section => <section key={section.title}><h3>{section.title}</h3><p>{section.body}</p></section>)}
            <section><h3>My technical ownership</h3><p>{project.contribution}</p></section>
            {project.highlights.filter(section => section.title !== 'Business problem').map(section => <section key={section.title}><h3>{section.title}</h3><p>{section.body}</p></section>)}
            {project.impact && <section className="showcase-impact"><h3>Verified impact</h3><p>{project.impact}</p></section>}
            <section><h3>Technology stack</h3><ul className="tags">{project.technologies.map(technology => <li key={technology}>{technology}</li>)}</ul></section>
          </div>
          <section ref={preview} tabIndex={-1} className="showcase-preview" aria-label={project.preview?.title ?? 'Project illustration'}>
            <motion.div className="showcase-art" layoutId={reduced ? undefined : 'project-art-' + project.slug} transition={{type: 'spring', stiffness: 380, damping: 38}}>
              <ProjectArtwork slug={project.slug}/>
            </motion.div>
            {project.preview && <div className="showcase-preview-content">
              <h3>{project.preview.title}</h3>
              <PreviewBoundary key={project.slug}><Suspense fallback={<p role="status">Loading project preview…</p>}><Preview config={project.preview}/></Suspense></PreviewBoundary>
            </div>}
          </section>
        </div>
      </div>
      <footer className="showcase-actions">
        <Link className="button primary" href={'/work/' + project.slug}>Read Full Case Study</Link>
        {project.preview && <button type="button" className="button secondary" onClick={() => {
          preview.current?.focus({ preventScroll: true })
          if (kind === 'video') preview.current?.querySelector('video')?.play().catch(() => {})
          preview.current?.scrollIntoView({ block: 'nearest', behavior: reduced ? 'instant' : 'smooth' })
        }}>{previewAction}</button>}
      </footer>
    </motion.div>
  </dialog>
}
