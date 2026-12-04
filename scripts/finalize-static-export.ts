import { rm } from 'node:fs/promises'
import { publishedArticles } from '../src/content/articles'

// Next needs a concrete slug to export the dynamic route. Drop its placeholder
// and the empty index so the static host can serve a real 404.
if (!publishedArticles.length) {
  void rm('out/articles', { recursive: true, force: true }).catch(error => {
    console.error('Could not remove unpublished article routes:', error)
    process.exitCode = 1
  })
}
