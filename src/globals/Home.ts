import type { GlobalConfig } from 'payload'
import { DiscoverFilms } from '../blocks/DiscoverFilms'
import { FeaturedFilm } from '../blocks/FeaturedFilm'

export const Home = {
  slug: 'home',
  label: 'Home',
  fields: [
    { name: 'blocks', type: 'blocks', blocks: [FeaturedFilm, DiscoverFilms] },
  ],
} satisfies GlobalConfig
