'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Download, Menu, SunMoon, X } from 'lucide-react'
import { useEffect, useState } from 'react'

import { currentLink, homeSections, navigationLinks } from '@/config/navigation'

export function Navigation({ initials, availability, resume, hasArticles }: {
  initials: string; availability: string; resume: string; hasArticles: boolean
}) {
  const path = usePathname()
  const [openFor, setOpenFor] = useState<string>()
  const [section, setSection] = useState('')
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')
  const open = openFor === path
  useEffect(() => {
    if (path !== '/') return
    const update = () => {
      const active = homeSections.findLast(id => {
        const heading = document.getElementById(id)
        return heading && heading.getBoundingClientRect().top < 160
      })
      const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      setSection(nearBottom ? 'contact' : active ?? '')
    }
    const frame = requestAnimationFrame(update)
    addEventListener('scroll', update, { passive: true })
    addEventListener('resize', update)
    return () => {
      cancelAnimationFrame(frame)
      removeEventListener('scroll', update)
      removeEventListener('resize', update)
    }
  }, [path])

  function toggleTheme() {
    const next = (document.documentElement.dataset.theme || theme) === 'light' ? 'dark' : 'light'
    document.documentElement.dataset.theme = next
    setTheme(next)
    try { localStorage.setItem('portfolio-theme', next) } catch {}
  }

  return <header className="site-header">
    <div className="container nav-row" onKeyDown={event => {
      if (event.key === 'Escape' && open) {
        setOpenFor(undefined)
        document.getElementById('menu-toggle')?.focus()
      }
    }}>
      <Link href="/" className="brand" aria-label="Portfolio home" onClick={() => setOpenFor(undefined)}>{initials}<span>.</span></Link>
      <nav aria-label="Primary" id="primary-navigation" className={open ? 'navigation open' : 'navigation'}>
        {navigationLinks(hasArticles).map(([route, hash, label]) =>
          <Link key={label} href={route + hash} aria-current={currentLink(path, section, route, hash)} onClick={() => setOpenFor(undefined)}>{label}</Link>
        )}
        <a href={resume}>Download Resume <Download size={14} aria-hidden="true"/></a>
      </nav>
      <div className="nav-tools">
        <span className="nav-availability" title={availability}><span className="status-dot"/><span className="availability-text" aria-hidden="true">Available</span><span className="sr-only">{availability}</span></span>
        <button className="icon-button" type="button" onClick={toggleTheme} aria-label="Toggle color theme"><SunMoon size={17}/></button>
        <button id="menu-toggle" className="icon-button menu-toggle" type="button" aria-expanded={open} aria-controls="primary-navigation" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpenFor(open ? undefined : path)}>{open ? <X size={20}/> : <Menu size={20}/>}</button>
      </div>
    </div>
  </header>
}
