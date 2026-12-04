'use client'

import { useState, useSyncExternalStore } from 'react'
import { PanelTopOpen } from 'lucide-react'
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'framer-motion'
import { ProjectShowcaseModal } from './showcase/modal'
import { closeShowcase, openShowcase, projectFromSearch, subscribeToShowcase } from './showcase/url'

const getSelected = () => projectFromSearch(window.location.search)
const getServerSelected = () => ''
import type { ProjectPreview } from '@/content/projects'
import { filters, filterProjects, type Filter } from './project-filters'
import { ProjectArtwork } from '@/components/project-artwork'

export function ProjectGrid({ projects }: { projects: ProjectPreview[] }) {
  const [active, setActive] = useState<Filter>('All')
  const [opener, setOpener] = useState<HTMLButtonElement | null>(null)
  const slug = useSyncExternalStore(subscribeToShowcase, getSelected, getServerSelected)
  const selected = projects.find(project => project.slug === slug)
  const shown = filterProjects(projects, active)
  const reduced = useReducedMotion()
  return <LayoutGroup>
    <div className="filters" aria-label="Filter projects" role="group">
      {filters.map(filter => <button key={filter} type="button" aria-pressed={filter === active} onClick={() => setActive(filter)}>{filter}</button>)}
    </div>
    <p className="sr-only" role="status">{shown.length} projects</p>
    <div className="project-grid">
      {shown.map((project) => <article className="project-card" key={project.slug}>
        <motion.div layoutId={reduced ? undefined : 'project-art-' + project.slug}><ProjectArtwork slug={project.slug}/></motion.div>
        <div className="project-body">
          <p className="eyebrow">{project.category}</p>
          <h3>{project.name}</h3>
          <p>{project.summary}</p>
          {project.impact && <p className="project-impact">{project.impact}</p>}
          <ul className="tags">{project.technologies.slice(0, 4).map(tag => <li key={tag}>{tag}</li>)}</ul>
          <button className="text-link showcase-trigger" type="button" data-project-trigger={project.slug} aria-haspopup="dialog" aria-label={'Explore project ' + project.name}
            onClick={event => { setOpener(event.currentTarget); openShowcase(project.slug) }}><PanelTopOpen size={17} aria-hidden="true"/> Explore project</button>
        </div>
      </article>)}
    </div>
    <AnimatePresence>
      {selected && <ProjectShowcaseModal key="showcase" project={selected} close={closeShowcase} opener={opener}/>}
    </AnimatePresence>
  </LayoutGroup>
}
