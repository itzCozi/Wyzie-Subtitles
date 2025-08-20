// Wyzie Subtitles API Utilities
// Using the official wyzie-lib package

import {
  searchSubtitles as wyzieSearch,
  type SubtitleData,
  type SearchSubtitlesParams,
  parseToVTT,
} from 'wyzie-lib';

// Re-export the VTT parser for use in other files
export { parseToVTT };

// Types for subtitle data (mapped from wyzie-lib's SubtitleData)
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
 * Uses the wyzie-lib package
 */
export async function searchSubtitles(params: SubtitleSearchParams): Promise<Subtitle[]> {
  try {
    // Create the wyzie-lib params object with the correct type structure
    let wyzieParams: SearchSubtitlesParams;

    // Map ID to either TMDB or IMDB ID based on format
    if (params.id) {
      if (params.id.startsWith('tt')) {
        wyzieParams = {
          imdb_id: params.id,
        } as SearchSubtitlesParams;
      } else {
        wyzieParams = {
          tmdb_id: parseInt(params.id, 10),
        } as SearchSubtitlesParams;
      }
    } else {
      throw new Error('ID is required for searching subtitles');
    }

    // Add other parameters
    if (params.language) wyzieParams.language = params.language;
    if (params.format) wyzieParams.format = params.format;
    if (params.encoding) wyzieParams.encoding = params.encoding;
    if (params.source) wyzieParams.source = params.source;
    if (params.hi !== undefined) wyzieParams.hi = params.hi;

    // Handle season and episode
    if (params.season && params.episode) {
      wyzieParams.season = params.season;
      wyzieParams.episode = params.episode;
    }

    // Call wyzie-lib's searchSubtitles function
    const subtitleData = await wyzieSearch(wyzieParams);

    // Convert the response to our internal format
    return subtitleData.map((item) => ({
      id: item.id,
      fileName: item.display || item.language || 'subtitle',
      format: item.format || 'srt',
      language: item.language || 'en',
      source: String(item.source), // Convert to string as our type expects string
      encoding: item.encoding || 'UTF-8',
      hearingImpaired: item.isHearingImpaired === true,
      downloadUrl: item.url,
      mediaId: params.id,
      season: params.season,
      episode: params.episode,
    }));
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
 * Get the download URL for a subtitle
 */
export function getSubtitleDownloadUrl(subtitle: Subtitle): string {
  return subtitle.downloadUrl;
}

/**
 * Parse subtitle content to VTT format
 * @param subtitleUrl URL of the subtitle to parse
 * @returns Promise resolving to VTT format content
 */
export async function getSubtitleAsVTT(subtitleUrl: string): Promise<string> {
  try {
    return await parseToVTT(subtitleUrl);
  } catch (error) {
    console.error('Error parsing subtitle to VTT:', error);
    return '';
  }
}
