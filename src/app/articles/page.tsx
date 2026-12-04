import type { Metadata } from 'next'
import { siteAddress } from '@/config/profile'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { publishedArticles } from '@/content/articles'

const title = 'Engineering Articles'
const description = 'Writing on software engineering and system design.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: siteAddress('/articles/') },
  openGraph: { title, description, url: siteAddress('/articles/'), images: [siteAddress('/social-card.png')] },
}

export default function Articles() {
  if (!publishedArticles.length) notFound()
  return <main id="main" className="container inner-page">
    <Link href="/" className="text-link">Portfolio home</Link>
    <header><h1 className="section-title">Engineering articles<span>.</span></h1></header>
    <ul>{publishedArticles.map(article => <li key={article.slug} className="case-section">
      <time dateTime={article.publishedOn}>{article.publishedOn}</time>
      <h2><Link className="text-link" href={'/articles/' + article.slug}>{article.title}</Link></h2>
      <p>{article.description}</p>
    </li>)}</ul>
  </main>
}
