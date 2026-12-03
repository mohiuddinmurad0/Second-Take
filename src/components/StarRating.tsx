export function StarRating({ rating }: { rating: number }) {
  return (
    <span className="star-rating" role="img" aria-label={`${Number(rating.toFixed(1))} out of 5 stars`}>
      {[0, 1, 2, 3, 4].map((index) => {
        const fill = Math.max(0, Math.min(1, rating - index)) * 100

        return (
          <span aria-hidden="true" className="star-rating__star" key={index}>
            ★
            <span className="star-rating__fill" style={{ width: `${fill}%` }}>★</span>
          </span>
        )
      })}
    </span>
  )
}
