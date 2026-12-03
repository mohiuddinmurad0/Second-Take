'use client'

import { useState } from 'react'
import type { DiscoverFilm, DiscoverLayout } from '../../lib/films'
import { Pagination } from '../ui/Pagination'
import { DiscoverFilters, type DiscoverFilterValues } from './DiscoverFilters'
import { FilmCard, FilmListRow } from './FilmCard'
import { FilmSlider } from './FilmSlider'

const pageSize = 6

type Props = {
  films: DiscoverFilm[]
  featuredId?: number
  heading: string
  layout: DiscoverLayout
  primaryHeading: boolean
}

export function DiscoverFilms({ films, featuredId, heading, layout, primaryHeading }: Props) {
  const [filters, setFilters] = useState<DiscoverFilterValues>({ genre: '', year: '', sort: 'highest' })
  const [page, setPage] = useState(1)
  const { genre, year, sort } = filters
  const Heading = primaryHeading ? 'h1' : 'h2'
  const genres = [...new Set(films.map((film) => film.genre))].sort((a, b) => a.localeCompare(b))
  const years = [...new Set(films.map((film) => film.releaseYear))].sort((a, b) => b - a)
  const unrated = sort === 'lowest' ? 6 : -1
  const direction = sort === 'lowest' ? 1 : -1
  const results = films
    .filter((film) => (!genre || film.genre === genre) && (!year || String(film.releaseYear) === year))
    .sort((a, b) => (
      direction * ((a.rating ?? unrated) - (b.rating ?? unrated))
      || b.releaseYear - a.releaseYear
      || a.id - b.id
    ))
  const pageCount = Math.ceil(results.length / pageSize)
  const currentPage = Math.min(page, Math.max(1, pageCount))
  const start = (currentPage - 1) * pageSize
  const resultCount = `${results.length} ${results.length === 1 ? 'film' : 'films'}`

  function updateFilters(values: DiscoverFilterValues) {
    setFilters(values)
    setPage(1)
  }

  return (
    <section className="discover" id="discover-films" aria-labelledby="discover-title">
      <header className="discover-header">
        <div>
          <Heading id="discover-title">{heading}</Heading>
          {layout === 'slider' && (
            <p>
              Auto-looping reel · <span className="slider-hint-desktop">Hover to pause</span>
              <span className="slider-hint-mobile">Use arrows to step</span>
            </p>
          )}
        </div>
        <DiscoverFilters genres={genres} years={years} values={filters} onChange={updateFilters} />
      </header>
      {results.length === 0 ? (
        <p className="discover-empty" role="status">No films match these filters.</p>
      ) : (
        <>
          {layout === 'list' && (
            <ul className="catalogue-list">
              {results.map((film) => <li key={film.id}><FilmListRow film={film} /></li>)}
            </ul>
          )}
          {layout === 'grid' && (
            <ul className="catalogue-grid">
              {results.slice(start, start + pageSize).map((film) => (
                <li key={film.id}><FilmCard film={film} featured={featuredId === film.id} /></li>
              ))}
            </ul>
          )}
          {layout === 'slider' && (
            <FilmSlider key={JSON.stringify([genre, year, sort])} films={results} featuredId={featuredId} />
          )}
          <div className={layout === 'grid' ? 'catalogue-footer' : 'visually-hidden'}>
            <p role="status">{layout === 'grid'
              ? `Showing ${start + 1}–${Math.min(start + pageSize, results.length)} of ${resultCount}`
              : resultCount}</p>
            {layout === 'grid' && (
              <Pagination label="Film pages" page={currentPage} pageCount={pageCount} onPageChange={setPage} />
            )}
          </div>
        </>
      )}
    </section>
  )
}
