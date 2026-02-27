import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ErrorState } from '../components/ErrorState'
import { Hero } from '../components/Hero'
import { LoadingSkeleton, PosterSkeleton } from '../components/LoadingSkeleton'
import { Navbar } from '../components/Navbar'
import { Row } from '../components/Row'
import { ROW_SEEDS } from '../lib/imdbSeeds'
import type { OmdbMovie } from '../lib/omdb'
import { fetchHeroMovie, fetchManyByImdbIds } from '../lib/omdb'

type RowState = {
  title: string
  movies: OmdbMovie[]
  loading: boolean
}

export function LandingPage() {
  const runIdRef = useRef(0)
  const [hero, setHero] = useState<OmdbMovie | null>(null)
  const [heroError, setHeroError] = useState<string | null>(null)
  const [heroLoading, setHeroLoading] = useState(true)

  const initialRows = useMemo<RowState[]>(
    () =>
      ROW_SEEDS.map((r) => ({
        title: r.title,
        movies: [],
        loading: true,
      })),
    [],
  )
  const [rows, setRows] = useState<RowState[]>(initialRows)

  const load = useCallback(() => {
    const runId = ++runIdRef.current
    setHero(null)
    setHeroError(null)
    setHeroLoading(true)
    setRows(initialRows)

    void (async () => {
      try {
        const movie = await fetchHeroMovie()
        if (runId !== runIdRef.current) return
        setHero(movie)
      } catch (e) {
        if (runId !== runIdRef.current) return
        setHeroError(e instanceof Error ? e.message : 'Failed to load featured movie')
      } finally {
        if (runId === runIdRef.current) setHeroLoading(false)
      }
    })()

    ROW_SEEDS.forEach((seed) => {
      void (async () => {
        const movies = await fetchManyByImdbIds(seed.imdbIds, { plot: 'short' }, 6)
        if (runId !== runIdRef.current) return
        setRows((prev) =>
          prev.map((r) =>
            r.title === seed.title ? { ...r, movies, loading: false } : r,
          ),
        )
      })()
    })
  }, [initialRows])

  useEffect(() => {
    load()
  }, [load])

  return (
    <div className="min-h-full bg-netflixBlack text-white">
      <Navbar />

      {heroLoading ? (
        <section className="relative min-h-[72vh] w-full overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-netflixBlack" />
          <div className="relative mx-auto max-w-7xl px-4 pb-14 pt-28 sm:px-6 md:pt-32">
            <div className="max-w-2xl">
              <div className="h-3 w-40 rounded bg-white/10" />
              <div className="mt-4 h-12 w-[80%] rounded bg-white/10" />
              <div className="mt-3 h-4 w-52 rounded bg-white/10" />
              <div className="mt-5">
                <LoadingSkeleton lines={4} />
              </div>
              <div className="mt-6 flex gap-3">
                <div className="h-10 w-24 rounded bg-white/10" />
                <div className="h-10 w-28 rounded bg-white/10" />
              </div>
            </div>
          </div>
        </section>
      ) : heroError ? (
        <div className="mx-auto max-w-7xl px-4 pt-28 sm:px-6">
          <ErrorState title="Couldn’t load OMDb data" message={heroError} onRetry={load} />
        </div>
      ) : hero ? (
        <Hero movie={hero} />
      ) : null}

      <main className="-mt-16 space-y-10 pb-16 md:-mt-28">
        {rows.map((row) => (
          <div key={row.title}>
            {row.loading ? (
              <section className="relative">
                <div className="mx-auto max-w-7xl px-4 sm:px-6">
                  <div className="mb-3 h-5 w-48 rounded bg-white/10" />
                </div>
                <div className="hide-scrollbar flex gap-2 overflow-x-auto px-4 pb-2 sm:px-6 md:gap-3">
                  {Array.from({ length: 10 }).map((_, i) => (
                    <PosterSkeleton key={i} />
                  ))}
                </div>
              </section>
            ) : row.movies.length ? (
              <Row title={row.title} movies={row.movies} />
            ) : null}
          </div>
        ))}
      </main>

      <footer className="border-t border-white/10 py-8">
        <div className="mx-auto max-w-7xl px-4 text-xs text-white/60 sm:px-6">
          Data from OMDb. UI inspired by Netflix landing/browse layout.
        </div>
      </footer>
    </div>
  )
}

