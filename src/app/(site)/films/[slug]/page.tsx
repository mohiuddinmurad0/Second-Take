import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { FilmOverview } from '../../../../components/FilmOverview'
import { FilmReviews } from '../../../../components/FilmReviews'
import { getFilmBySlug, getFilmReviews } from '../../../../lib/films'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const film = await getFilmBySlug(slug)

  return film ? { title: film.title, description: film.synopsis } : { title: 'Film not found' }
}

export default async function FilmPage({ params }: Props) {
  const { slug } = await params
  const film = await getFilmBySlug(slug)

  if (!film) notFound()

  const reviews = await getFilmReviews(film.id)

  return (
    <main className="site-shell film-page">
      <Link className="outline-button back-link" href="/#discover-films" prefetch={false}>
        <span aria-hidden="true">←</span> Back to films
      </Link>
      <FilmOverview film={film} />
      <FilmReviews reviews={reviews} />
    </main>
  )
}
