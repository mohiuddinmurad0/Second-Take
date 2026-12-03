import Image from 'next/image'
import Link from 'next/link'
import type { DiscoverFilm } from '../../lib/films'
import { StarRating } from '../StarRating'

type Props = { film: DiscoverFilm; featured?: boolean }

function FilmStill({ film, sizes }: { film: DiscoverFilm; sizes: string }) {
  return (
    <span className="catalogue-still">
      {film.still && (
        <Image
          src={film.still.url}
          alt={film.still.alt}
          fill
          sizes={sizes}
          style={{ objectPosition: film.still.objectPosition }}
        />
      )}
    </span>
  )
}

function FilmRating({ rating }: { rating: number | null }) {
  return rating == null
    ? <span className="catalogue-unrated">Unrated</span>
    : <StarRating rating={rating} />
}

export function FilmListRow({ film }: { film: DiscoverFilm }) {
  return (
    <Link className="catalogue-row" href={`/films/${encodeURIComponent(film.slug)}`} prefetch={false}>
      <FilmStill film={film} sizes="(max-width: 700px) 64px, 86px" />
      <div className="catalogue-row-title">
        <h3>{film.title}</h3>
        <p>{film.releaseYear} · {film.genre}</p>
      </div>
      <FilmRating rating={film.rating} />
    </Link>
  )
}

export function FilmCard({ film, featured }: Props) {
  const filmPath = `/films/${encodeURIComponent(film.slug)}`
  const action = film.hasReviews ? (featured ? 'Read review' : 'View note') : 'View film'

  return (
    <article className={featured ? 'catalogue-card catalogue-card--featured' : 'catalogue-card'}>
      <div className="catalogue-card-face">
        <div className="catalogue-card-title">
          <h3>{film.title}</h3>
          <FilmRating rating={film.rating} />
        </div>
        <div className="catalogue-card-mat">
          <FilmStill film={film} sizes="(max-width: 700px) calc(100vw - 96px), (max-width: 1150px) 29vw, 310px" />
        </div>
      </div>
      <div className="catalogue-card-footer">
        <p>
          {film.releaseYear} · {film.genre}
          {featured && ` · ${film.runtimeMinutes} min`}
        </p>
        <Link
          href={film.hasReviews ? `${filmPath}#reviews-title` : filmPath}
          aria-label={`${action} for ${film.title}`}
          prefetch={false}
        >
          {action}
        </Link>
        {film.hasReviews && (
          <details className="catalogue-card-menu">
            <summary aria-label={`More options for ${film.title}`}>⋮</summary>
            <Link href={filmPath} prefetch={false}>View film</Link>
          </details>
        )}
      </div>
    </article>
  )
}
