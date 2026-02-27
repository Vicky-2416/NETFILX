import type { OmdbMovie } from '../lib/omdb'

export function PosterCard({ movie }: { movie: OmdbMovie }) {
  const poster = movie.Poster && movie.Poster !== 'N/A' ? movie.Poster : undefined

  return (
    <button
      type="button"
      className="group relative w-36 shrink-0 overflow-hidden rounded-md bg-white/5 outline-none transition md:w-40"
      aria-label={movie.Title}
    >
      <div className="aspect-[2/3] w-full">
        {poster ? (
          <img
            src={poster}
            alt={movie.Title}
            loading="lazy"
            className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.06] group-focus-visible:scale-[1.06]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-white/10 px-3 text-center text-xs text-white/70">
            No Poster
          </div>
        )}
      </div>

      <div className="pointer-events-none absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-2">
          <div className="overflow-hidden text-left text-xs font-semibold text-white [display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:2]">
            {movie.Title}
          </div>
          <div className="mt-1 text-left text-[11px] text-white/70">{movie.Year}</div>
        </div>
      </div>

      <div className="absolute inset-0 rounded-md ring-0 ring-white/70 transition group-focus-visible:ring-2" />
    </button>
  )
}

