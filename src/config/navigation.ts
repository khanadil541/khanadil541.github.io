export const homeSections = ['work', 'about', 'experience', 'contact'] as const

const links = [
  ['/', '#work', 'Work'], ['/', '#about', 'About'], ['/', '#experience', 'Experience'],
  ['/lab', '', 'Engineering Lab'], ['/articles', '', 'Articles'], ['/', '#contact', 'Contact'],
] as const

export function navigationLinks(hasArticles: boolean) {
  return links.filter(([route]) => route !== '/articles' || hasArticles)
}

export function currentLink(path: string, section: string, route: string, hash: string) {
  if (hash) {
    if (path === '/' && hash === '#' + section) return 'location'
    if (hash === '#work' && path.startsWith('/work/')) return 'page'
    return undefined
  }
  return path === route || path.startsWith(route + '/') ? 'page' : undefined
}
