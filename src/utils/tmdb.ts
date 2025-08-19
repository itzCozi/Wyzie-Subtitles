// TMDB API utilities for fetching movie and TV show data

// API configuration
const TMDB_API_KEY = '83cf49a49fa70f817083793bc7aa29cf';
const TMDB_API_URL = 'https://api.themoviedb.org/3';
const TMDB_IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

// API authentication headers
const headers = {
  Authorization:
    'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI4M2NmNDlhNDlmYTcwZjgxNzA4Mzc5M2JjN2FhMjljZiIsIm5iZiI6MTc1MTUwOTA2MC4yNzMsInN1YiI6IjY4NjVlODQ0ZTEyZTkyZmQ4MGRhNDI4ZCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.VYxYc6XB8_3dzePuaJWkXuq4qShwFWVQP6q20wWLASM',
  'Content-Type': 'application/json',
};

/**
 * Get movie or TV show details by TMDB ID
 */
export async function getMediaDetails(id: string | number, type: 'movie' | 'tv' = 'movie') {
  const response = await fetch(`${TMDB_API_URL}/${type}/${id}?append_to_response=credits,videos`, {
    headers,
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch ${type} details: ${response.statusText}`);
  }

  return await response.json();
}

/**
 * Search movies by query
 */
export async function searchMovies(query: string, page: number = 1) {
  const url = new URL(`${TMDB_API_URL}/search/movie`);
  url.searchParams.append('query', query);
  url.searchParams.append('page', page.toString());

  const response = await fetch(url.toString(), { headers });

  if (!response.ok) {
    throw new Error(`Failed to search movies: ${response.statusText}`);
  }

  return await response.json();
}

/**
 * Search TV shows by query
 */
export async function searchTVShows(query: string, page: number = 1) {
  const url = new URL(`${TMDB_API_URL}/search/tv`);
  url.searchParams.append('query', query);
  url.searchParams.append('page', page.toString());

  const response = await fetch(url.toString(), { headers });

  if (!response.ok) {
    throw new Error(`Failed to search TV shows: ${response.statusText}`);
  }

  return await response.json();
}

/**
 * Get popular movies
 */
export async function getPopularMovies(page: number = 1) {
  const response = await fetch(`${TMDB_API_URL}/movie/popular?page=${page}`, {
    headers,
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch popular movies: ${response.statusText}`);
  }

  return await response.json();
}

/**
 * Get popular TV shows
 */
export async function getPopularTVShows(page: number = 1) {
  const response = await fetch(`${TMDB_API_URL}/tv/popular?page=${page}`, {
    headers,
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch popular TV shows: ${response.statusText}`);
  }

  return await response.json();
}

/**
 * Get trending media for the week
 */
export async function getTrendingMedia(timeWindow: 'day' | 'week' = 'week', page: number = 1) {
  const response = await fetch(`${TMDB_API_URL}/trending/all/${timeWindow}?page=${page}`, {
    headers,
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch trending media: ${response.statusText}`);
  }

  return await response.json();
}

/**
 * Get a properly sized image URL
 */
export function getImageUrl(path: string | null, size: string = 'w500') {
  if (!path) return null;
  return `${TMDB_IMAGE_BASE_URL}/${size}${path}`;
}

/**
 * Convert TMDB ID to IMDB ID format (for movies only)
 * Note: This doesn't actually convert the ID, just creates the tt prefix format
 */
export function formatImdbId(id: string | number) {
  // Check if already in IMDb format
  if (typeof id === 'string' && id.startsWith('tt')) {
    return id;
  }

  // Otherwise assume it's a TMDB ID that needs to be used directly
  return id.toString();
}
