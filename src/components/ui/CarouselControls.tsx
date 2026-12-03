import type { ReactNode } from 'react'
import styles from './CarouselControls.module.css'

type Props = {
  children: ReactNode
  activeIndex: number
  slideCount: number
  previousLabel: string
  nextLabel: string
  onPrevious: () => void
  onNext: () => void
  autoplay?: {
    paused: boolean
    onToggle: () => void
  }
}

export function CarouselControls({
  children,
  activeIndex,
  slideCount,
  previousLabel,
  nextLabel,
  onPrevious,
  onNext,
  autoplay,
}: Props) {
  const hasNavigation = slideCount > 1
  const markerCount = Math.min(4, slideCount)
  const activeMarker = Math.floor(activeIndex * markerCount / Math.max(1, slideCount))
  const playbackLabel = autoplay?.paused ? 'Play' : 'Pause'

  return (
    <div className={styles.layout} data-navigation={hasNavigation}>
      <div className={styles.viewport}>{children}</div>
      {hasNavigation && (
        <>
          <output className={styles.progress} aria-live="off" aria-label="Slider position">
            <span className="visually-hidden">{activeIndex + 1} / {slideCount}</span>
            <span className={styles.markers} aria-hidden="true">
              {Array.from({ length: markerCount }, (_, marker) => (
                <span key={marker} data-active={marker === activeMarker} />
              ))}
            </span>
          </output>
          {autoplay && (
            <button
              type="button"
              className={styles.playback}
              aria-label={playbackLabel}
              title={`${playbackLabel} autoplay`}
              onClick={autoplay.onToggle}
            >
              <span className={autoplay.paused ? styles.playIcon : styles.pauseIcon} aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            className={`outline-button ${styles.arrow} ${styles.previous}`}
            aria-label={previousLabel}
            onClick={onPrevious}
          >
            <span aria-hidden="true">‹</span>
          </button>
          <button
            type="button"
            className={`outline-button ${styles.arrow} ${styles.next}`}
            aria-label={nextLabel}
            onClick={onNext}
          >
            <span aria-hidden="true">›</span>
          </button>
        </>
      )}
    </div>
  )
}
