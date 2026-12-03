import { fileURLToPath } from 'node:url'
import { getPayload } from 'payload'
import config from '../payload.config'
import { sampleCatalogue } from './catalogue'

const payload = await getPayload({ config })
const filmSlug = 'the-quiet-harbor'
const reviewSlug = 'the-quiet-harbor-where-the-tide-keeps-secrets'
const stillFilename = 'the-quiet-harbor.png'

try {
  const existingStill = await payload.find({
    collection: 'media',
    where: { filename: { equals: stillFilename } },
    limit: 1,
  })
  const still =
    existingStill.docs[0] ??
    (await payload.create({
      collection: 'media',
      data: { alt: 'A lighthouse keeper looks across a rocky harbor at dusk.' },
      filePath: fileURLToPath(new URL('./assets/the-quiet-harbor.png', import.meta.url)),
    }))

  const existingFilm = await payload.find({
    collection: 'films',
    where: { slug: { equals: filmSlug } },
    limit: 1,
  })
  const film =
    existingFilm.docs[0] ??
    (await payload.create({
      collection: 'films',
      data: {
        title: 'The Quiet Harbor',
        slug: filmSlug,
        releaseYear: 2026,
        genre: 'Drama',
        runtimeMinutes: 104,
        synopsis: 'Returning home to a fading coastal town, a lighthouse keeper finds letters lost at sea.',
        still: still.id,
      },
    }))

  const existingReview = await payload.find({
    collection: 'reviews',
    where: { slug: { equals: reviewSlug } },
    limit: 1,
  })
  const review =
    existingReview.docs[0] ??
    (await payload.create({
      collection: 'reviews',
      data: {
        title: 'Where the tide keeps secrets',
        slug: reviewSlug,
        film: film.id,
        reviewer: 'Clara Bennett',
        rating: 4,
        scores: { story: 4.5, performances: 4, visuals: 3.5 },
        body: 'The film makes the lighthouse keeper’s daily rounds feel like a record of everything the town has left unsaid. As the letters surface, the spare performances and long views of the harbor give each discovery room to land.',
        spoilers: 'The last letter reveals that the keeper’s mother knew the lighthouse would close. In the final scene, the keeper relights the beacon for the returning ferry.',
      },
    }))

  for (const { alt, rating, note, ...sample } of sampleCatalogue) {
    const existing = await payload.find({
      collection: 'films',
      where: { slug: { equals: sample.slug } },
      limit: 1,
      depth: 0,
    })
    let catalogueFilm = existing.docs[0]

    if (!catalogueFilm) {
      const filename = `${sample.slug}.jpg`
      const media = await payload.find({
        collection: 'media',
        where: { filename: { equals: filename } },
        limit: 1,
      })
      const sampleStill = media.docs[0] ?? (await payload.create({
        collection: 'media',
        data: { alt },
        filePath: fileURLToPath(new URL(`./assets/${filename}`, import.meta.url)),
      }))
      catalogueFilm = await payload.create({
        collection: 'films',
        data: { ...sample, still: sampleStill.id },
      })
    }

    const noteSlug = `${sample.slug}-viewing-note`
    const existingNote = await payload.find({
      collection: 'reviews',
      where: { slug: { equals: noteSlug } },
      limit: 1,
      depth: 0,
    })

    if (existingNote.docs.length === 0) {
      await payload.create({
        collection: 'reviews',
        data: {
          title: 'Viewing note',
          slug: noteSlug,
          film: catalogueFilm.id,
          reviewer: 'Second Take',
          rating,
          body: note,
        },
      })
    }
  }

  const home = await payload.findGlobal({ slug: 'home' })

  if (!home.blocks?.length) {
    await payload.updateGlobal({
      slug: 'home',
      data: {
        blocks: [
          { blockType: 'featuredFilm', label: 'Editor’s Pick', film: film.id },
          { blockType: 'discoverFilms', heading: 'Discover films', layout: 'list' },
        ],
      },
    })
  }

  payload.logger.info(`${sampleCatalogue.length + 1} sample films ready, including ${film.title} and “${review.title}”.`)
} finally {
  await payload.destroy()
}
