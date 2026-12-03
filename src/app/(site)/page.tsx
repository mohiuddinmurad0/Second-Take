import Link from 'next/link'
import { DiscoverFilms } from '../../components/discover/DiscoverFilms'
import { FilmOverview } from '../../components/FilmOverview'
import { getDiscoverFilms, getFilmReviews, getHomeContent, summarizeRatings } from '../../lib/films'

type Props = { searchParams: Promise<{ layout?: string | string[] }> }

export default async function HomePage({ searchParams }: Props) {
  const [{ featured, discover }, { layout }] = await Promise.all([getHomeContent(), searchParams])

  if (!featured && !discover) {
    return (
      <main className="site-shell empty-page" id="discover-films">
        <h1>Films</h1>
        <p>No featured film yet.</p>
      </main>
    )
  }

  const films = discover ? await getDiscoverFilms() : []
  const average = featured && (
    discover
      ? films.find(({ id }) => id === featured.film.id)?.rating ?? null
      : summarizeRatings(await getFilmReviews(featured.film.id)).average
  )
  const previewLayout = layout === 'list' || layout === 'grid' || layout === 'slider' ? layout : undefined

  return (
    <main className="site-shell home-page">
      {featured && (
        <FilmOverview
          film={featured.film}
          label={featured.label}
          rating={average}
          action={
            <Link className="primary-button" href={`/films/${encodeURIComponent(featured.film.slug)}`} prefetch={false}>
              Read reviews
            </Link>
          }
        />
      )}
      {discover && (
        <DiscoverFilms
          films={films}
          featuredId={featured?.film.id}
          heading={discover.heading}
          layout={previewLayout ?? discover.layout}
          primaryHeading={!featured}
        />
      )}
    </main>
  )
}
