'use client'

import { lazy, Suspense, useState } from 'react'
import type { Project } from '@/content/projects'

const ArchitectureDiagram = lazy(() => import('./architecture-diagram'))

export function DiagramLoader({ diagram }: { diagram: NonNullable<Project['diagram']> }) {
  const [expanded, setExpanded] = useState(false)
  return <>
    <button type="button" aria-expanded={expanded} aria-controls="architecture-content" className="button secondary" onClick={() => setExpanded(value => !value)}>
      {expanded ? 'Hide interactive diagram' : 'Open interactive diagram'}
    </button>
    <div id="architecture-content">
      {expanded && <Suspense fallback={<p role="status">Loading architecture diagram…</p>}><ArchitectureDiagram diagram={diagram}/></Suspense>}
    </div>
  </>
}
