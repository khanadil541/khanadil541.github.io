import type { MetadataRoute } from 'next'
import { siteAddress } from '@/config/profile'
import { projects } from '@/content/projects'
import { publishedArticles } from '@/content/articles'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['/', '/lab', ...projects.map(project => '/work/' + project.slug)]
  if (publishedArticles.length) paths.push('/articles', ...publishedArticles.map(article => '/articles/' + article.slug))
  return paths.map(path => ({ url: siteAddress(path === '/' ? path : path + '/') }))
}
