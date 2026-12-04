import type { MetadataRoute } from 'next'
import { siteUrl } from '@/config/profile'
import { projects } from '@/content/projects'
import { publishedArticles } from '@/content/articles'

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['/', '/lab', ...projects.map(project => '/work/' + project.slug)]
  if (publishedArticles.length) paths.push('/articles', ...publishedArticles.map(article => '/articles/' + article.slug))
  return paths.map(path => ({ url: new URL(path, siteUrl).href }))
}
