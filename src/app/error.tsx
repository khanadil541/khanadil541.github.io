'use client'

import Link from 'next/link'

export default function ErrorPage({ reset }: { reset: () => void }) {
  return <main id="main" className="container inner-page">
    <h1 className="section-title">This page couldn’t load<span>.</span></h1>
    <div className="actions">
      <button className="button primary" type="button" onClick={reset}>Try again</button>
      <Link className="button secondary" href="/">Portfolio home</Link>
    </div>
  </main>
}
