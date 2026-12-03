'use client'

import { useEffect, useState, useSyncExternalStore } from 'react'
import type { DiscoverFilm } from '../../lib/films'
import { CarouselControls } from '../ui/CarouselControls'
import { FilmCard } from './FilmCard'

const rotationInterval = 4000
const motionPreference = '(prefers-reduced-motion: reduce)'

function subscribeToMotionPreference(onChange: () => void) {
  const query = window.matchMedia(motionPreference)
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

function prefersReducedMotion() {
  return window.matchMedia(motionPreference).matches
}

export function FilmSlider({ films, featuredId }: { films: DiscoverFilm[]; featuredId?: number }) {
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState<-1 | 1>(1)
  const [paused, setPaused] = useState(false)
  const [mouseOver, setMouseOver] = useState(false)
  const [hasCardFocus, setHasCardFocus] = useState(false)
  const [announcement, setAnnouncement] = useState('')
  const reduceMotion = useSyncExternalStore(subscribeToMotionPreference, prefersReducedMotion, () => true)
  const count = films.length
  const current = index % Math.max(1, count)

  useEffect(() => {
    if (count <= 1 || paused || mouseOver || hasCardFocus || reduceMotion) return

    const timer = window.setTimeout(() => {
      setDirection(1)
      setIndex((currentIndex) => (currentIndex + 1) % count)
    }, rotationInterval)
    return () => window.clearTimeout(timer)
  }, [count, index, paused, mouseOver, hasCardFocus, reduceMotion])

  function step(offset: -1 | 1) {
    const next = (current + offset + count) % count
    setDirection(offset)
    setIndex(next)
    setAnnouncement(`Film ${next + 1} of ${count}. ${films[next].title}.`)
  }

  const visible = Array.from({ length: Math.min(3, count) }, (_, offset) => films[(current + offset) % count])

  return (
    <div className="catalogue-slider" role="group" aria-label="Film slider">
      <CarouselControls
        activeIndex={current}
        slideCount={count}
        previousLabel="Previous film"
        nextLabel="Next film"
        onPrevious={() => step(-1)}
        onNext={() => step(1)}
        autoplay={reduceMotion ? undefined : { paused, onToggle: () => setPaused((value) => !value) }}
      >
        <div
          className="catalogue-slider-viewport"
          onMouseEnter={() => setMouseOver(true)}
          onMouseLeave={() => setMouseOver(false)}
          onFocus={() => setHasCardFocus(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setHasCardFocus(false)
          }}
        >
          <ol className="catalogue-slider-track" data-direction={direction} key={current}>
            {visible.map((film) => (
              <li key={film.id}><FilmCard film={film} featured={featuredId === film.id} /></li>
            ))}
          </ol>
        </div>
      </CarouselControls>
      <span className="visually-hidden" role="status">{announcement}</span>
    </div>
  )
}
