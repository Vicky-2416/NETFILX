import type { OmdbMovie } from '../lib/omdb'

function compactMeta(movie: OmdbMovie) {
  const parts = [movie.Year, movie.Runtime, movie.Rated].filter(Boolean)
  return parts.join(' • ')
}

export function Hero({ movie }: { movie: OmdbMovie }) {
  const poster =
    movie.Poster && movie.Poster !== 'N/A'
      ? movie.Poster
      : 'https://via.placeholder.com/1200x675/111111/ffffff?text=No+Poster'

  return (
    <section className="relative min-h-[72vh] w-full overflow-hidden">
      <div
        className="absolute inset-0 scale-110 bg-cover bg-center blur-[2px]"
        style={{ backgroundImage: `url(${poster})` }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-black/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-netflixBlack via-black/10 to-black/40" />

      <div className="relative mx-auto flex max-w-7xl px-4 pb-14 pt-28 sm:px-6 md:pt-32">
        <div className="max-w-2xl">
          <div className="text-xs font-semibold tracking-[0.25em] text-white/70">
            FEATURED TODAY
          </div>
          <h1 className="mt-3 text-4xl font-extrabold leading-tight text-white sm:text-5xl md:text-6xl">
            {movie.Title}
          </h1>
          <div className="mt-3 text-sm text-white/80">{compactMeta(movie)}</div>
          <p className="mt-4 overflow-hidden text-sm leading-relaxed text-white/80 [display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:4] sm:text-base">
            {movie.Plot}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              className="inline-flex items-center justify-center rounded bg-white px-5 py-2.5 text-sm font-semibold text-black hover:bg-white/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              Play
            </button>
            <button
              type="button"
              className="inline-flex items-center justify-center rounded bg-white/20 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              More Info
            </button>
          </div>

          <div className="mt-8 flex flex-wrap gap-2 text-xs text-white/70">
            <span className="rounded bg-white/10 px-2 py-1">{movie.Genre}</span>
            <span className="rounded bg-white/10 px-2 py-1">{movie.Director}</span>
            {movie.imdbRating ? (
              <span className="rounded bg-white/10 px-2 py-1">IMDb {movie.imdbRating}</span>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  )
}

