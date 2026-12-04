import Link from 'next/link'

export default function NotFound() {
  return <main id="main" className="container inner-page">
    <h1 className="section-title">Page unavailable<span>.</span></h1>
    <p>The page may have moved or may still be unpublished.</p>
    <Link className="text-link" href="/">Portfolio home</Link>
  </main>
}
