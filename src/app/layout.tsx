import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Navigation } from '@/components/navigation'
import { publishedArticles } from '@/content/articles'
import { profile, siteAddress, siteUrl } from '@/config/profile'
import './globals.css'

const title = profile.name + ' | ' + profile.title
export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: { default: title, template: '%s | ' + profile.name },
  description: profile.description,
  openGraph: { title, description: profile.description, type: 'website', siteName: profile.name, images: [siteAddress('/social-card.png')] },
  twitter: { card: 'summary_large_image', images: [siteAddress('/social-card.png')] },
  robots: { index: siteUrl.hostname !== 'localhost', follow: true },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={GeistSans.variable + ' ' + GeistMono.variable} suppressHydrationWarning>
    <head><script dangerouslySetInnerHTML={{ __html: 'try{if(localStorage.getItem("portfolio-theme")==="light")document.documentElement.dataset.theme="light"}catch{}' }}/></head>
    <body>
      <a className="skip-link" href="#main">Skip to content</a>
      <Navigation initials={profile.initials} availability={profile.availability} resume={profile.resume} hasArticles={publishedArticles.length > 0}/>
      {children}
      <footer className="container footer"><span>{profile.name} · {profile.title}</span><span>{profile.location}</span></footer>
    </body>
  </html>
}
