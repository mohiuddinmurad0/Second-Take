import Link from 'next/link'

export default function FilmNotFound() {
  return (
    <main className="site-shell empty-page">
      <h1>Film not found</h1>
      <Link className="outline-button" href="/#discover-films">
        <span aria-hidden="true">←</span> Back to films
      </Link>
    </main>
  )
}
