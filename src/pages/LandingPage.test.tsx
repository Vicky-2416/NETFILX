import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import * as omdb from '../lib/omdb'
import type { OmdbMovie } from '../lib/omdb'
import { LandingPage } from './LandingPage'

vi.mock('../lib/omdb', async () => {
  const actual = await vi.importActual<typeof import('../lib/omdb')>('../lib/omdb')
  return {
    ...actual,
    fetchHeroMovie: vi.fn(),
    fetchManyByImdbIds: vi.fn(),
  }
})

describe('LandingPage', () => {
  it('renders hero and at least one row from mocked OMDb data', async () => {
    const hero: OmdbMovie = {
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
    }

    vi.mocked(omdb.fetchHeroMovie).mockResolvedValue(hero)
    vi.mocked(omdb.fetchManyByImdbIds).mockResolvedValue([hero])

    render(<LandingPage />)

    expect(
      await screen.findByRole('heading', { name: 'Guardians of the Galaxy Vol. 2' }),
    ).toBeInTheDocument()
    expect(await screen.findByText('Trending Now')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /sign in/i })).toBeInTheDocument()
  })
})

