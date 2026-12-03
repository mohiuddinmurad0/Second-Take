import config from '@payload-config'
import { connection } from 'next/server'
import { getPayload } from 'payload'
import { cache } from 'react'
import type { Home, Review } from '../payload-types'
import { getFilmStill } from './film-still'

type DiscoverBlock = Extract<NonNullable<Home['blocks']>[number], { blockType: 'discoverFilms' }>
export type DiscoverLayout = DiscoverBlock['layout']

export type DiscoverFilm = {
  id: number
  slug: string
  title: string
  genre: string
  releaseYear: number
  runtimeMinutes: number
  still: ReturnType<typeof getFilmStill>
  rating: number | null
  hasReviews: boolean
}

export async function getHomeContent() {
  await connection()
  const payload = await getPayload({ config })
  const home = await payload.findGlobal({ slug: 'home', depth: 2 })
  const featuredBlock = home.blocks?.find((block) => block.blockType === 'featuredFilm')
  const discover = home.blocks?.find((block) => block.blockType === 'discoverFilms')
  const featuredFilm = featuredBlock?.film

  return {
    discover,
    featured: featuredBlock && featuredFilm && typeof featuredFilm !== 'number'
      ? { film: featuredFilm, label: featuredBlock.label }
      : null,
  }
}

export async function getDiscoverFilms(): Promise<DiscoverFilm[]> {
  const payload = await getPayload({ config })
  const [films, reviews] = await Promise.all([
    payload.find({
      collection: 'films',
      depth: 1,
      pagination: false,
      select: { title: true, slug: true, releaseYear: true, genre: true, runtimeMinutes: true, still: true },
    }),
    payload.find({
      collection: 'reviews',
      depth: 0,
      pagination: false,
      select: { film: true, rating: true },
    }),
  ])

  const reviewsByFilm = new Map<number, Pick<Review, 'rating'>[]>()
  for (const review of reviews.docs) {
    const filmId = typeof review.film === 'number' ? review.film : review.film?.id
    if (filmId == null) continue

    const filmReviews = reviewsByFilm.get(filmId)
    if (filmReviews) filmReviews.push(review)
    else reviewsByFilm.set(filmId, [review])
  }

  return films.docs.map(({ id, title, slug, releaseYear, genre, runtimeMinutes, still }) => {
    const filmReviews = reviewsByFilm.get(id) ?? []
    return {
      id, title, slug, releaseYear, genre, runtimeMinutes,
      still: getFilmStill(still),
      rating: summarizeRatings(filmReviews).average,
      hasReviews: filmReviews.length > 0,
    }
  })
}

export const getFilmBySlug = cache(async (slug: string) => {
  await connection()
  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'films',
    where: { slug: { equals: slug } },
    depth: 1,
    limit: 1,
  })

  return docs[0] ?? null
})

export async function getFilmReviews(filmId: number) {
  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'reviews',
    where: { film: { equals: filmId } },
    depth: 0,
    pagination: false,
    sort: '-createdAt',
  })

  return docs
}

export function summarizeRatings(reviews: Pick<Review, 'rating'>[]) {
  const ratings = reviews.flatMap(({ rating }) => (rating == null ? [] : [rating]))
  const count = ratings.length
  const average = count > 0 ? ratings.reduce((total, rating) => total + rating, 0) / count : null

  return { average, count }
}
