export const showcaseChange = 'portfolio:showcase'
const parameter = 'project'
const marker = 'portfolioShowcase'

export function projectFromSearch(search: string) {
  return new URLSearchParams(search).get(parameter) ?? ''
}

export function projectUrl(href: string, slug?: string) {
  const url = new URL(href)
  if (slug) url.searchParams.set(parameter, slug)
  else url.searchParams.delete(parameter)
  return url
}

export function subscribeToShowcase(update: () => void) {
  window.addEventListener('popstate', update)
  window.addEventListener(showcaseChange, update)
  return () => {
    window.removeEventListener('popstate', update)
    window.removeEventListener(showcaseChange, update)
  }
}

export function openShowcase(slug: string) {
  history.pushState({ [marker]: true }, '', projectUrl(location.href, slug))
  window.dispatchEvent(new Event(showcaseChange))
}

export function closeShowcase() {
  if (history.state?.[marker]) history.back()
  else {
    history.replaceState(null, '', projectUrl(location.href))
    window.dispatchEvent(new Event(showcaseChange))
  }
}
