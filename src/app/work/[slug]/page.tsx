import type { Metadata } from 'next'
import { siteAddress } from '@/config/profile'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { DiagramLoader } from '@/features/diagram-loader'
import { projects } from '@/content/projects'
import { LatencyChart } from '@/features/latency-chart'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() { return projects.map(({ slug }) => ({ slug })) }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = projects.find(item => item.slug === slug)
  if (!project) notFound()
  const path = '/work/' + slug
  return {
    title: project.name, description: project.summary, alternates: { canonical: siteAddress(path + '/') },
    openGraph: { title: project.name, description: project.summary, url: siteAddress(path + '/'), images: [siteAddress('/social-card.png')] },
  }
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params
  const project = projects.find(item => item.slug === slug)
  if (!project) notFound()
  return <main id="main" className="container inner-page">
    <Link className="text-link" href="/#work">Selected work</Link>
    <article>
      <header className="case-intro py-6">
        <p className="eyebrow">{project.category}</p>
        <h1 className="section-title">{project.name}<span>.</span></h1><p>{project.summary}</p>
      </header>
      <section className="case-section"><h2>My responsibilities</h2><p>{project.contribution}</p></section>
      {project.sections.map(section => <section key={section.title} className="case-section"><h2>{section.title}</h2><p>{section.body}</p></section>)}
      {project.diagram && <section className="case-section"><h2>Architecture diagram</h2><DiagramLoader diagram={project.diagram}/></section>}
      {project.impact && <section className="case-section"><h2>Results and impact</h2><p>{project.impact}</p></section>}
      {slug === 'customer-profile-pipeline' && <section className="case-section"><h2>Execution time comparison</h2><LatencyChart/></section>}
      <section className="case-section"><h2>Technologies used</h2><ul className="tags">{project.technologies.map(tag => <li key={tag}>{tag}</li>)}</ul></section>
    </article>
  </main>
}
