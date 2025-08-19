import type { Movie } from '../types/movie'

const TMDB_READ_API_KEY =
  'eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI1NzlkZWYyZDY5ZWFlNDk4ZjJiOTI4MTgyNDdjM2ViMCIsInN1YiI6IjY2MjdmMGJlNjJmMzM1MDE0YmQ4NTFmMiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.h3KpPvkiaz8uNz1bntAKqsPrxG_4UUWaY3kYME6N6m8'
const TMDB_BASE_URL = 'https://api.themoviedb.org/3'

/**
 * Maps a TMDB movie/TV show result to our Movie type
 */
const mapToMovie = (item: any, type: 'movie' | 'tv'): Movie => {
  return {
    id: item.id.toString(),
    title: type === 'movie' ? item.title : item.name,
    overview: item.overview,
    poster_path: `https://image.tmdb.org/t/p/w500${item.poster_path}`,
    backdrop_path: item.backdrop_path
      ? `https://image.tmdb.org/t/p/original${item.backdrop_path}`
      : undefined,
    year:
      type === 'movie'
        ? item.release_date
          ? item.release_date.substring(0, 4)
          : ''
        : item.first_air_date
          ? item.first_air_date.substring(0, 4)
          : '',
    type,
    languages: item.original_language
      ? [item.original_language.toUpperCase()]
      : [],
    rating: item.vote_average,
    genres: item.genre_ids?.map((id: number) => getGenreName(id, type)) || []
  }
}

// Cache for genre mappings
let movieGenres: Record<number, string> = {}
let tvGenres: Record<number, string> = {}

/**
 * Get genre name by ID
 */
const getGenreName = (id: number, type: 'movie' | 'tv'): string => {
  const genres = type === 'movie' ? movieGenres : tvGenres
  return genres[id] || 'Unknown'
}

/**
 * Fetch genre mappings from TMDB
 */
const fetchGenres = async () => {
  try {
    const headers = {
      Authorization: `Bearer ${TMDB_READ_API_KEY}`,
      'Content-Type': 'application/json'
    }

    // Get movie genres
    const movieResponse = await fetch(`${TMDB_BASE_URL}/genre/movie/list`, {
      headers
    })
    const movieData = await movieResponse.json()
    if (movieData.genres) {
      movieGenres = Object.fromEntries(
        movieData.genres.map((genre: any) => [genre.id, genre.name])
      )
    }

    // Get TV genres
    const tvResponse = await fetch(`${TMDB_BASE_URL}/genre/tv/list`, {
      headers
    })
    const tvData = await tvResponse.json()
    if (tvData.genres) {
      tvGenres = Object.fromEntries(
        tvData.genres.map((genre: any) => [genre.id, genre.name])
      )
    }
  } catch (error) {
    console.error('Error fetching genres:', error)
  }
}

/**
 * Fetch movies by category from TMDB
 */
export const fetchMoviesByCategory = async (
  category: string,
  type: 'movie' | 'tv',
  page = 1,
  limit = 10
): Promise<Movie[]> => {
  try {
    // Ensure genres are loaded
    if (
      Object.keys(movieGenres).length === 0 ||
      Object.keys(tvGenres).length === 0
    ) {
      await fetchGenres()
    }

    const headers = {
      Authorization: `Bearer ${TMDB_READ_API_KEY}`,
      'Content-Type': 'application/json'
    }

    // Map category to the appropriate TMDB endpoint
    let endpoint = ''
    switch (category) {
      case 'popular':
        endpoint = `${TMDB_BASE_URL}/${type}/popular`
        break
      case 'top_rated':
        endpoint = `${TMDB_BASE_URL}/${type}/top_rated`
        break
      case 'now_playing':
        endpoint =
          type === 'movie'
            ? `${TMDB_BASE_URL}/movie/now_playing`
            : `${TMDB_BASE_URL}/tv/on_the_air`
        break
      case 'upcoming':
        endpoint = type === 'movie' ? `${TMDB_BASE_URL}/movie/upcoming` : ''
        break
      case 'latest':
        endpoint = `${TMDB_BASE_URL}/discover/${type}?sort_by=release_date.desc`
        break
      default:
        endpoint = `${TMDB_BASE_URL}/${type}/popular`
    }

    if (!endpoint) {
      return []
    }

    const url = new URL(endpoint)
    url.searchParams.append('page', page.toString())
    url.searchParams.append('language', 'en-US')

    const response = await fetch(url.toString(), { headers })
    const data = await response.json()

    if (data.results && data.results.length > 0) {
      // Map TMDB results to our Movie type and limit results if needed
      return data.results
        .slice(0, limit)
        .map((item: any) => mapToMovie(item, type))
    }

    return []
  } catch (error) {
    console.error(`Error fetching ${category} ${type}:`, error)
    return []
  }
}

/**
 * Get a list of available categories for movies and TV shows
 */
export const getAvailableCategories = () => {
  return {
    movie: [
      { id: 'popular', name: 'Popular Movies' },
      { id: 'top_rated', name: 'Top Rated Movies' },
      { id: 'now_playing', name: 'Now Playing' },
      { id: 'upcoming', name: 'Upcoming Movies' },
      { id: 'latest', name: 'Latest Movies' }
    ],
    tv: [
      { id: 'popular', name: 'Popular TV Shows' },
      { id: 'top_rated', name: 'Top Rated TV Shows' },
      { id: 'now_playing', name: 'Currently Airing' },
      { id: 'latest', name: 'Latest TV Shows' }
    ]
  }
}

/**
 * Fetch detailed information about a specific movie or TV show
 */
export const getContentDetails = async (
  id: string,
  type: 'movie' | 'tv'
): Promise<any> => {
  try {
    // Ensure genres are loaded
    if (
      Object.keys(movieGenres).length === 0 ||
      Object.keys(tvGenres).length === 0
    ) {
      await fetchGenres()
    }

    const headers = {
      Authorization: `Bearer ${TMDB_READ_API_KEY}`,
      'Content-Type': 'application/json'
    }

    const endpoint = `${TMDB_BASE_URL}/${type}/${id}`
    const url = new URL(endpoint)
    url.searchParams.append('language', 'en-US')
    url.searchParams.append('append_to_response', 'credits,videos,similar')

    const response = await fetch(url.toString(), { headers })

    if (!response.ok) {
      throw new Error(`Failed to fetch ${type} details`)
    }

    const data = await response.json()

    // Map the response to our MovieDetails structure
    const details = {
      id: data.id.toString(),
      title: type === 'movie' ? data.title : data.name,
      overview: data.overview,
      poster_path: data.poster_path
        ? `https://image.tmdb.org/t/p/w500${data.poster_path}`
        : null,
      backdrop_path: data.backdrop_path
        ? `https://image.tmdb.org/t/p/original${data.backdrop_path}`
        : null,
      year:
        type === 'movie'
          ? data.release_date
            ? data.release_date.substring(0, 4)
            : ''
          : data.first_air_date
            ? data.first_air_date.substring(0, 4)
            : '',
      type,
      languages:
        data.spoken_languages?.map((lang: any) =>
          lang.iso_639_1.toUpperCase()
        ) || [],
      rating: data.vote_average,
      genres: data.genres?.map((genre: any) => genre.name) || [],
      runtime: type === 'movie' ? data.runtime : null,
      status: data.status,

      // TV specific fields
      episodeCount: type === 'tv' ? data.number_of_episodes : null,
      seasonCount: type === 'tv' ? data.number_of_seasons : null,

      // Additional information
      cast:
        data.credits?.cast?.slice(0, 10).map((person: any) => ({
          id: person.id,
          name: person.name,
          character: person.character,
          profile_path: person.profile_path
            ? `https://image.tmdb.org/t/p/w200${person.profile_path}`
            : null
        })) || [],

      crew:
        data.credits?.crew
          ?.filter(
            (person: any) =>
              person.job === 'Director' ||
              person.job === 'Producer' ||
              person.job === 'Writer'
          )
          .slice(0, 5)
          .map((person: any) => ({
            id: person.id,
            name: person.name,
            job: person.job,
            profile_path: person.profile_path
              ? `https://image.tmdb.org/t/p/w200${person.profile_path}`
              : null
          })) || [],

      videos:
        data.videos?.results
          ?.filter(
            (video: any) =>
              video.site === 'YouTube' &&
              (video.type === 'Trailer' || video.type === 'Teaser')
          )
          .slice(0, 3)
          .map((video: any) => ({
            id: video.id,
            key: video.key,
            name: video.name,
            type: video.type,
            site: video.site
          })) || [],

      similar:
        data.similar?.results
          ?.slice(0, 6)
          .map((item: any) => mapToMovie(item, type)) || []
    }

    return details
  } catch (error) {
    console.error(`Error fetching ${type} details:`, error)
    return null
  }
}

/**
 * Search for movies and TV shows by query
 */
export const searchContent = async (
  query: string,
  type?: 'movie' | 'tv'
): Promise<Movie[]> => {
  try {
    // Ensure genres are loaded
    if (
      Object.keys(movieGenres).length === 0 ||
      Object.keys(tvGenres).length === 0
    ) {
      await fetchGenres()
    }

    const headers = {
      Authorization: `Bearer ${TMDB_READ_API_KEY}`,
      'Content-Type': 'application/json'
    }

    let results: Movie[] = []

    // If a type is specified, search only that type
    if (type) {
      const url = new URL(`${TMDB_BASE_URL}/search/${type}`)
      url.searchParams.append('query', query)
      url.searchParams.append('language', 'en-US')
      url.searchParams.append('include_adult', 'false')
      url.searchParams.append('page', '1')

      const response = await fetch(url.toString(), { headers })
      const data = await response.json()

      if (data.results) {
        results = data.results.map((item: any) => mapToMovie(item, type))
      }
    } else {
      // Search both movies and TV shows
      const movieUrl = new URL(`${TMDB_BASE_URL}/search/movie`)
      movieUrl.searchParams.append('query', query)
      movieUrl.searchParams.append('language', 'en-US')
      movieUrl.searchParams.append('include_adult', 'false')
      movieUrl.searchParams.append('page', '1')

      const tvUrl = new URL(`${TMDB_BASE_URL}/search/tv`)
      tvUrl.searchParams.append('query', query)
      tvUrl.searchParams.append('language', 'en-US')
      tvUrl.searchParams.append('include_adult', 'false')
      tvUrl.searchParams.append('page', '1')

      const [movieResponse, tvResponse] = await Promise.all([
        fetch(movieUrl.toString(), { headers }),
        fetch(tvUrl.toString(), { headers })
      ])

      const [movieData, tvData] = await Promise.all([
        movieResponse.json(),
        tvResponse.json()
      ])

      const movieResults = movieData.results
        ? movieData.results.map((item: any) => mapToMovie(item, 'movie'))
        : []
      const tvResults = tvData.results
        ? tvData.results.map((item: any) => mapToMovie(item, 'tv'))
        : []

      results = [...movieResults, ...tvResults]
    }

    return results
  } catch (error) {
    console.error('Error searching content:', error)
    return []
  }
}
