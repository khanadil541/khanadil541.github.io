import type { Metadata } from 'next'
import { siteAddress } from '@/config/profile'
import Link from 'next/link'
import { Suspense, lazy } from 'react'

const title = 'Engineering Lab'
const description = 'Interactive simulations for rate limiting and idempotency.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: siteAddress('/lab/') },
  openGraph: { title, description, url: siteAddress('/lab/'), images: [siteAddress('/social-card.png')] },
}
const Demos = lazy(() => import('@/features/lab/demos'))

export default function Lab() {
  return <main id="main" className="container inner-page">
    <Link href="/" className="text-link">Portfolio home</Link>
    <header><h1 className="section-title">Engineering Lab<span>.</span></h1><p>Two browser-local simulations. The request timelines and state live in memory and reset with each run. A production deployment would need shared coordination across instances.</p></header>
    <Suspense fallback={<p role="status">Loading simulations…</p>}><Demos/></Suspense>
  </main>
}
