import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { MDXRemote } from 'next-mdx-remote/rsc'
import { publishedArticles } from '@/content/articles'

type Props = { params: Promise<{ slug: string }> }
export function generateStaticParams() { return publishedArticles.map(({ slug }) => ({ slug })) }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const article = publishedArticles.find(item => item.slug === slug)
  if (!article) notFound()
  const path = '/articles/' + slug
  return {
    title: article.title, description: article.description, alternates: { canonical: path },
    openGraph: { type: 'article', title: article.title, description: article.description, url: path, publishedTime: article.publishedOn, images: ['/opengraph-image'] },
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
