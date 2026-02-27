export type MovieRowSeed = {
  title: string
  imdbIds: string[]
}

// A small curated set of popular titles to create Netflix-like rows.
// (We fetch by IMDb ID so OMDb returns consistent poster/title metadata.)
export const ROW_SEEDS: MovieRowSeed[] = [
  {
    title: 'Trending Now',
    imdbIds: [
      'tt3896198', // Guardians of the Galaxy Vol. 2 (hero)
      'tt4154796', // Avengers: Endgame
      'tt10872600', // Spider-Man: No Way Home
      'tt2911666', // John Wick
      'tt1375666', // Inception
      'tt0120737', // The Lord of the Rings: The Fellowship of the Ring
      'tt0468569', // The Dark Knight
      'tt0816692', // Interstellar
      'tt0109830', // Forrest Gump
      'tt0110912', // Pulp Fiction
    ],
  },
  {
    title: 'Action & Adventure',
    imdbIds: [
      'tt0120915', // Star Wars: Episode I
      'tt2527336', // Star Wars: The Last Jedi
      'tt4154756', // Avengers: Infinity War
      'tt0848228', // The Avengers
      'tt2015381', // Guardians of the Galaxy
      'tt3501632', // Thor: Ragnarok
      'tt0451279', // Wonder Woman
      'tt0974015', // Justice League
      'tt1630029', // Avatar: The Way of Water
      'tt0499549', // Avatar
    ],
  },
  {
    title: 'Comedies',
    imdbIds: [
      'tt0107048', // Groundhog Day
      'tt0363771', // The Chronicles of Narnia (family-adventure-ish)
      'tt0103776', // Batman Returns (not comedy, but keeps variety if some fail)
      'tt0088763', // Back to the Future
      'tt0118715', // The Big Lebowski
      'tt0241527', // Harry Potter and the Sorcerer's Stone
      'tt0109686', // Dumb and Dumber
      'tt0126029', // Shrek
    ],
  },
  {
    title: 'Critically Acclaimed',
    imdbIds: [
      'tt0133093', // The Matrix
      'tt0111161', // The Shawshank Redemption
      'tt0068646', // The Godfather
      'tt0167260', // The Lord of the Rings: The Return of the King
      'tt0120815', // Saving Private Ryan
      'tt6751668', // Parasite
      'tt0102926', // The Silence of the Lambs
      'tt0076759', // Star Wars: Episode IV
    ],
  },
]

