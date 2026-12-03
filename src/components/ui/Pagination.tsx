import styles from './Pagination.module.css'

type Props = {
  label: string
  page: number
  pageCount: number
  onPageChange: (page: number) => void
}

export function Pagination({ label, page, pageCount, onPageChange }: Props) {
  if (pageCount <= 1) return null

  return (
    <nav className={styles.pagination} aria-label={label}>
      <button type="button" className="outline-button" disabled={page === 1} onClick={() => onPageChange(page - 1)}>
        <span aria-hidden="true">←</span> Previous
      </button>
      {Array.from({ length: pageCount }, (_, index) => {
        const number = index + 1
        return (
          <button
            type="button"
            className="outline-button"
            aria-label={`Page ${number}`}
            aria-current={page === number ? 'page' : undefined}
            key={number}
            onClick={() => onPageChange(number)}
          >
            {number}
          </button>
        )
      })}
      <button type="button" className="outline-button" disabled={page === pageCount} onClick={() => onPageChange(page + 1)}>
        Next <span aria-hidden="true">→</span>
      </button>
    </nav>
  )
}
