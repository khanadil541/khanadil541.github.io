export type Article = {
  slug: string
  title: string
  description: string
  publishedOn: string
  reviewed: boolean
  mdx: string
}

// Add reviewed, repository-authored MDX here. Never evaluate visitor-submitted MDX.
const articles: Article[] = []
export const publishedArticles = articles.filter(article => article.reviewed)
