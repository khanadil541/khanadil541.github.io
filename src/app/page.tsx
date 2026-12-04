import type { Metadata } from 'next'
import { siteAddress } from '@/config/profile'
import Link from 'next/link'
import { Braces, CircuitBoard, CodeXml, Database, Download, FlaskConical, Github, Linkedin, Mail, Network, Users } from 'lucide-react'
import { HeroGraphic } from '@/components/artwork'
import { CopyEmail, Metric } from '@/components/interactive'
import { profile, education, experience, impact, siteUrl } from '@/config/profile'
import { expertise, stack } from '@/config/technologies'
import { projectPreviews } from '@/content/projects'
import { ProjectGrid } from '@/features/project-grid'

export const metadata: Metadata = { alternates: { canonical: siteAddress('/') } }
const icons = [CodeXml, Braces, Network, Database, CircuitBoard, Users]

export default function Home() {
  const person = { '@context': 'https://schema.org', '@type': 'Person', name: profile.name, jobTitle: profile.title, url: siteUrl.href, sameAs: [profile.linkedin, profile.github] }
  return <main id="main">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(person).replace(/</g, '\\u003c')}}/>
    <section className="container hero" aria-labelledby="hero-title">
      <div className="hero-content">
        <p className="eyebrow hero-role">{profile.name} · {profile.role}</p>
        <h1 id="hero-title">FULL STACK<br/><span>ENGINEER.</span></h1>
        <p className="hero-tagline">Product Engineering. System Architecture. Applied AI.</p>
        <p className="hero-description">I design systems, build products, and solve complex engineering problems across the entire software stack. With over 7 years of experience, I focus on building reliable, scalable, and maintainable software that delivers meaningful business impact.</p>
        <div className="actions">
          <Link href="/#work" className="button primary">Explore My Work</Link>
          {profile.resume && <a className="button secondary" href={profile.resume} download><Download size={17}/> Download résumé</a>}
        </div>
        <div className="socials">
          <a href={profile.linkedin}><Linkedin size={17}/> LinkedIn</a>
          <a href={profile.github}><Github size={17}/> GitHub</a>
          <Link href="/#contact"><Mail size={17}/> Contact</Link>
        </div>
      </div>
      <HeroGraphic/>
    </section>

    <section className="container impact" aria-label="Engineering impact">{impact.map(metric =>
      <div key={metric.label}><strong><Metric {...metric}/></strong><h2>{metric.label}</h2><p>{metric.detail}</p></div>
    )}</section>

    <section id="work" className="container section">
      <p className="eyebrow">Portfolio</p>
      <h2 className="section-title">Selected engineering work<span>.</span></h2>
      <ProjectGrid projects={projectPreviews}/>
    </section>

    <section id="about" className="container section editorial">
      <div><p className="eyebrow">About me</p><h2 className="section-title">I build systems,<br/> not just features<span>.</span></h2></div>
      <div className="prose">
        <p>I’m {profile.name}, a senior full-stack engineer based in {profile.location}, with over 7 years of experience building production software across e-commerce, marketing automation, customer engagement, distributed systems, and applied AI.</p>
        <p>My work spans complex user interfaces, backend services, event-driven architectures, third-party integrations, and performance optimization.</p>
        <p>I believe good engineering is about making thoughtful technical decisions, understanding trade-offs, and building systems that remain reliable and maintainable as products evolve.</p>
        <p>I enjoy taking ownership of challenging initiatives, collaborating across teams, mentoring engineers, and translating business problems into practical engineering solutions.</p>
      </div>
    </section>

    <section className="container section">
      <h2 className="section-title">Engineering expertise<span>.</span></h2>
      <div className="expertise-grid">{expertise.map(([title, items], index) => {
        const Icon = icons[index]
        return <article className="expertise-card" key={title}><Icon size={24}/><h3>{title}</h3><ul className="tags">{items.split(', ').map(item => <li key={item}>{item}</li>)}</ul></article>
      })}</div>
    </section>

    <section id="experience" className="container section editorial">
      <div><p className="eyebrow">Career</p><h2 className="section-title">Professional experience<span>.</span></h2></div>
      <ol className="timeline">{experience.map(job => <li key={job.company}>
        <p className="eyebrow">{job.location}{job.datesReviewed && ' · ' + job.start + ' – ' + job.end}</p>
        <h3>{job.company}</h3><p className="job-role">{job.role}</p><p>{job.detail}</p>
      </li>)}<li><p className="eyebrow">Education · {education.years}</p><h3>{education.degree}</h3><p>{education.school}</p></li></ol>
    </section>

    <section className="container section editorial">
      <h2 className="section-title">Technology stack<span>.</span></h2>
      <dl className="stack">{stack.map(([label, items]) => <div key={label}><dt>{label}</dt><dd>{items}</dd></div>)}</dl>
    </section>

    <section className="container section"><div className="lab-banner">
      <div><p className="eyebrow"><FlaskConical size={16}/> Interactive demos</p><h2>Engineering Lab</h2><p>Explore rate limiting and idempotency with configurable request simulations.</p></div>
      <Link className="button secondary" href="/lab">Explore the lab</Link>
    </div></section>

    <section id="contact" className="container section contact">
      <p className="eyebrow"><span className="status-dot"/> {profile.availability}</p>
      <h2>LET’S BUILD<br/><span>SOMETHING MEANINGFUL.</span></h2>
      <p>I’m open to senior engineering opportunities, challenging product problems, and conversations about building scalable software.</p>
      <a className="email-link" href={'mailto:' + profile.email}>{profile.email}</a>
      <div className="actions">
        <CopyEmail email={profile.email}/>
        <a className="button secondary" href={profile.linkedin}><Linkedin size={16}/> LinkedIn</a>
        <a className="button secondary" href={profile.github}><Github size={16}/> GitHub</a>
        {profile.resume && <a className="button secondary" href={profile.resume} download><Download size={16}/> Download résumé</a>}
      </div>
    </section>
  </main>
}
