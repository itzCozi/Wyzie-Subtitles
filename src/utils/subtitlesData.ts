// Wyzie Subtitles API Utilities
// Uses the sub.wyzie.ru API as documented

const API_BASE_URL = 'https://sub.wyzie.ru';

// Types for subtitle data
export interface Subtitle {
  id: string;
  fileName: string;
  format: string;
  language: string;
  source: string;
  encoding: string;
  hearingImpaired: boolean;
  downloadUrl: string;
  mediaId: string;
  season?: number;
  episode?: number;
}

export type SubtitleSource = 'subdl' | 'subf2m' | 'opensubtitles' | 'all';

export interface SubtitleSearchParams {
  id: string; // IMDB ID (tt123456) or TMDB ID
  language?: string; // ISO 639-1 language code (en, fr, es, etc)
  format?: 'srt' | 'ass' | 'sub';
  encoding?: string; // utf-8, etc
  source?: SubtitleSource;
  hi?: boolean; // hearing impaired
  season?: number; // for TV shows
  episode?: number; // for TV shows
}

/**
 * Search for subtitles based on provided parameters
 */
export async function searchSubtitles(params: SubtitleSearchParams): Promise<Subtitle[]> {
  // Build the search URL with the provided parameters
  const searchUrl = new URL('/search', API_BASE_URL);

  // Add all parameters to the URL
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined) {
      searchUrl.searchParams.append(key, value.toString());
    }
  });

  try {
    const response = await fetch(searchUrl.toString());

    if (!response.ok) {
      throw new Error(`Failed to fetch subtitles: ${response.statusText}`);
    }

    const data = await response.json();
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error('Error fetching subtitles:', error);
    return [];
  }
}

/**
 * Get movie subtitles by IMDB ID or TMDB ID
 */
export async function getMovieSubtitles(id: string, language?: string): Promise<Subtitle[]> {
  return searchSubtitles({ id, language });
}

/**
 * Get TV show subtitles by IMDB ID or TMDB ID, season and episode
 */
export async function getTVShowSubtitles(
  id: string,
  season: number,
  episode: number,
  language?: string
): Promise<Subtitle[]> {
  return searchSubtitles({ id, season, episode, language });
}

/**
 * Download a subtitle file
 */
export function getSubtitleDownloadUrl(subtitle: Subtitle): string {
  return subtitle.downloadUrl;
}
