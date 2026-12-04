import type { Metadata } from 'next'
import { siteAddress } from '@/config/profile'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { MDXRemote } from 'next-mdx-remote/rsc'
import { publishedArticles } from '@/content/articles'

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false

export function generateStaticParams() {
  // Static export requires one concrete parameter. With no articles this path renders a 404.
  return publishedArticles.length
    ? publishedArticles.map(({ slug }) => ({ slug }))
    : [{ slug: '_unpublished' }]
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const article = publishedArticles.find(item => item.slug === slug)
  if (!article) notFound()
  const path = '/articles/' + slug
  return {
    title: article.title, description: article.description, alternates: { canonical: siteAddress(path + '/') },
    openGraph: { type: 'article', title: article.title, description: article.description, url: siteAddress(path + '/'), publishedTime: article.publishedOn, images: [siteAddress('/social-card.png')] },
  }
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params
  const article = publishedArticles.find(item => item.slug === slug)
  if (!article) notFound()
  return <main id="main" className="container inner-page">
    <Link className="text-link" href="/articles">Engineering articles</Link>
    <article className="article-body prose"><header className="py-6">
      <time dateTime={article.publishedOn}>{article.publishedOn}</time>
      <h1 className="section-title">{article.title}</h1><p>{article.description}</p>
    </header><MDXRemote source={article.mdx}/></article>
  </main>
}
