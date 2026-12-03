import type { Media } from '../payload-types'

export function getFilmStill(media: number | Media | null) {
  if (typeof media !== 'object' || !media?.url) return null

  return {
    url: media.url,
    alt: media.alt,
    objectPosition: `${media.focalX ?? 50}% ${media.focalY ?? 50}%`,
  }
}
