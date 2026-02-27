export type OmdbRating = {
  Source: string
  Value: string
}

export type OmdbMovie = {
  Title: string
  Year: string
  Rated: string
  Released: string
  Runtime: string
  Genre: string
  Director: string
  Writer: string
  Actors: string
  Plot: string
  Language: string
  Country: string
  Awards: string
  Poster: string
  Ratings?: OmdbRating[]
  Metascore?: string
  imdbRating?: string
  imdbVotes?: string
  imdbID: string
  Type: 'movie' | 'series' | 'episode' | string
  DVD?: string
  BoxOffice?: string
  Production?: string
  Website?: string
  Response: 'True' | 'False'
  Error?: string
}

type FetchByImdbIdOptions = {
  plot?: 'short' | 'full'
}

const DEFAULT_API_KEY = 'dc3eee1d'
const cache = new Map<string, Promise<OmdbMovie>>()

function getApiKey() {
  const key = (import.meta.env.VITE_OMDB_API_KEY as string | undefined) ?? DEFAULT_API_KEY
  return key.trim() || DEFAULT_API_KEY
}

function buildUrl(params: Record<string, string>) {
  const url = new URL('http://www.omdbapi.com/')
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v)
  url.searchParams.set('apikey', getApiKey())
  return url.toString()
}

function assertMovie(payload: unknown): OmdbMovie {
  if (!payload || typeof payload !== 'object') throw new Error('OMDb returned an invalid response')
  const maybe = payload as Partial<OmdbMovie>
  if (maybe.Response !== 'True') {
    throw new Error(maybe.Error || 'OMDb request failed')
  }
  if (!maybe.imdbID || typeof maybe.imdbID !== 'string') throw new Error('OMDb response missing imdbID')
  if (!maybe.Title || typeof maybe.Title !== 'string') throw new Error('OMDb response missing Title')
  return maybe as OmdbMovie
}

export function getHeroUrl() {
  return buildUrl({ i: 'tt3896198', plot: 'full' })
}

export async function fetchHeroMovie() {
  const url = getHeroUrl()
  return fetchByUrl(url)
}

export async function fetchByImdbId(imdbId: string, options: FetchByImdbIdOptions = {}) {
  const plot = options.plot ?? 'short'
  const url = buildUrl({ i: imdbId, plot })
  return fetchByUrl(url)
}

export async function fetchByUrl(url: string) {
  if (!cache.has(url)) {
    const promise = (async () => {
      const res = await fetch(url)
      if (!res.ok) throw new Error(`OMDb HTTP error ${res.status}`)
      const json = (await res.json()) as unknown
      return assertMovie(json)
    })()
    cache.set(url, promise)
  }
  return cache.get(url)!
}

export async function fetchManyByImdbIds(
  imdbIds: string[],
  options: FetchByImdbIdOptions = {},
  concurrency = 6,
) {
  const ids = [...new Set(imdbIds)].filter(Boolean)
  const out: OmdbMovie[] = []
  let idx = 0

  async function worker() {
    while (idx < ids.length) {
      const current = ids[idx++]
      try {
        const movie = await fetchByImdbId(current, options)
        out.push(movie)
      } catch {
        // ignore individual failures to keep rows rendering
      }
    }
  }

  await Promise.all(Array.from({ length: Math.min(concurrency, ids.length) }, () => worker()))
  return out
}

