import { describe, expect, it, vi } from 'vitest'
import { fetchByImdbId, fetchByUrl } from './omdb'

function mockFetchOnce(payload: unknown) {
  const fetchMock = vi.fn(async () => ({
    ok: true,
    status: 200,
    json: async () => payload,
  }))
  vi.stubGlobal('fetch', fetchMock as unknown as typeof fetch)
  return fetchMock
}

describe('omdb client', () => {
  it('fetches and parses a successful OMDb response', async () => {
    const fetchMock = mockFetchOnce({
      Title: 'Guardians of the Galaxy Vol. 2',
      Year: '2017',
      Rated: 'PG-13',
      Released: '05 May 2017',
      Runtime: '136 min',
      Genre: 'Action, Adventure, Comedy',
      Director: 'James Gunn',
      Writer: 'James Gunn',
      Actors: 'Chris Pratt',
      Plot: 'Test plot',
      Language: 'English',
      Country: 'United States',
      Awards: 'N/A',
      Poster: 'https://example.com/poster.jpg',
      imdbID: 'tt3896198',
      Type: 'movie',
      Response: 'True',
    })

    const movie = await fetchByImdbId('tt3896198')
    expect(movie.Title).toBe('Guardians of the Galaxy Vol. 2')
    expect(fetchMock).toHaveBeenCalled()
  })

  it('throws a friendly error when OMDb returns Response=False', async () => {
    mockFetchOnce({ Response: 'False', Error: 'Movie not found!' })

    await expect(fetchByUrl('http://www.omdbapi.com/?i=tt0000000&apikey=x')).rejects.toThrow(
      'Movie not found!',
    )
  })
})

