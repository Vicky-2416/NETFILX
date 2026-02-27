import { useMemo, useRef } from 'react'
import type { OmdbMovie } from '../lib/omdb'
import { PosterCard } from './PosterCard'

export function Row({ title, movies }: { title: string; movies: OmdbMovie[] }) {
  const scrollerRef = useRef<HTMLDivElement | null>(null)
  const scrollAmount = useMemo(() => 8 * 160, [])

  function scrollBy(delta: number) {
    const el = scrollerRef.current
    if (!el) return
    el.scrollBy({ left: delta, behavior: 'smooth' })
  }

  return (
    <section className="relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 className="mb-3 text-lg font-semibold text-white/95">{title}</h2>
      </div>

      <div className="group relative">
        <div className="absolute inset-y-0 left-0 z-10 hidden w-16 items-center justify-start bg-gradient-to-r from-netflixBlack to-transparent px-2 md:flex">
          <button
            type="button"
            onClick={() => scrollBy(-scrollAmount)}
            className="rounded-full bg-black/40 px-3 py-2 text-sm font-semibold text-white/90 opacity-0 backdrop-blur transition hover:bg-black/60 group-hover:opacity-100 focus:opacity-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
            aria-label={`Scroll ${title} left`}
          >
            ‹
          </button>
        </div>

        <div className="absolute inset-y-0 right-0 z-10 hidden w-16 items-center justify-end bg-gradient-to-l from-netflixBlack to-transparent px-2 md:flex">
          <button
            type="button"
            onClick={() => scrollBy(scrollAmount)}
            className="rounded-full bg-black/40 px-3 py-2 text-sm font-semibold text-white/90 opacity-0 backdrop-blur transition hover:bg-black/60 group-hover:opacity-100 focus:opacity-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
            aria-label={`Scroll ${title} right`}
          >
            ›
          </button>
        </div>

        <div
          ref={scrollerRef}
          className="hide-scrollbar flex gap-2 overflow-x-auto px-4 pb-2 sm:px-6 md:gap-3"
        >
          {movies.map((m) => (
            <PosterCard key={m.imdbID} movie={m} />
          ))}
        </div>
      </div>
    </section>
  )
}

