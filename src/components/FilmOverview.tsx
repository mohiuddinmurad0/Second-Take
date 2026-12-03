import Image from 'next/image'
import type { ReactNode } from 'react'
import { getFilmStill } from '../lib/film-still'
import type { Film } from '../payload-types'
import { StarRating } from './StarRating'

type Props = {
  film: Film
  label?: string
  rating?: number | null
  action?: ReactNode
}

export function FilmOverview({ film, label, rating, action }: Props) {
  const still = getFilmStill(film.still)

  return (
    <section className="film-overview" aria-labelledby="film-title">
      <div className="film-heading">
        {label && <p className="film-kicker">{label}</p>}
        <h1 id="film-title">{film.title}</h1>
        <div className="film-meta">
          <span>{film.releaseYear} · {film.genre} · {film.runtimeMinutes} min</span>
          {rating != null && <StarRating rating={rating} />}
        </div>
      </div>
      {still && (
        <div className="film-still">
          <Image
            src={still.url}
            alt={still.alt}
            fill
            sizes="(max-width: 700px) calc(100vw - 48px), (max-width: 1152px) 54vw, 624px"
            style={{ objectPosition: still.objectPosition }}
            preload
          />
        </div>
      )}
      <p className="film-synopsis">{film.synopsis}</p>
      {action && <div className="film-action">{action}</div>}
    </section>
  )
}
