import { summarizeRatings } from '../lib/films'
import type { Review } from '../payload-types'
import { StarRating } from './StarRating'

const scoreCategories = [
  { key: 'story', label: 'Story' },
  { key: 'performances', label: 'Performances' },
  { key: 'visuals', label: 'Visuals' },
] as const

export function FilmReviews({ reviews }: { reviews: Review[] }) {
  const { average, count } = summarizeRatings(reviews)

  return (
    <section className="reviews" aria-labelledby="reviews-title">
      <h2 id="reviews-title">Reviews</h2>
      {reviews.length > 0 ? (
        <div className="reviews-content">
          <div className="reviews-summary">
            {average == null ? (
              <p>Unrated</p>
            ) : (
              <>
                <StarRating rating={average} />
                <p>Based on {count} scored {count === 1 ? 'review' : 'reviews'}</p>
              </>
            )}
          </div>
          <div className="review-list">
            {reviews.map((review) => <ReviewArticle key={review.id} review={review} />)}
          </div>
        </div>
      ) : (
        <p className="review-empty">No reviews yet.</p>
      )}
    </section>
  )
}

function ReviewArticle({ review }: { review: Review }) {
  const scores = scoreCategories.flatMap(({ key, label }) => {
    const rating = review.scores?.[key]
    return rating == null ? [] : [{ label, rating }]
  })

  return (
    <article className="review">
      <p className="review-author">{review.reviewer}</p>
      <h3>{review.title}</h3>
      {scores.length > 0 && (
        <dl className="review-scores">
          {scores.map(({ label, rating }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd><StarRating rating={rating} /></dd>
            </div>
          ))}
        </dl>
      )}
      <p className="review-body">{review.body}</p>
      {review.spoilers?.trim() && (
        <details className="review-spoilers">
          <summary className="outline-button">
            <span className="show-spoilers">Show spoilers</span>
            <span className="hide-spoilers">Hide spoilers</span>
          </summary>
          <p className="spoiler-text">{review.spoilers}</p>
        </details>
      )}
    </article>
  )
}
