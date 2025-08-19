export interface Movie {
  id: string
  title: string
  overview: string
  poster_path: string
  backdrop_path?: string
  year: string
  type: 'movie' | 'tv'
  languages: string[]
  rating?: number
  genres?: string[]
}

export interface Subtitle {
  id: string
  movieId: string
  language: string
  format: string
  fileName: string
  downloadUrl: string
  uploadDate: string
  downloads: number
  rating?: number
}

export interface MovieDetails extends Movie {
  runtime?: number
  episodeCount?: number
  seasonCount?: number
  status?: string
  subtitles: Subtitle[]
}
