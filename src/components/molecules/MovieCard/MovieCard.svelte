<script lang="ts">
export const id = ''
export const title = ''
export const posterPath = ''
export const year = ''
export const type = 'movie' // 'movie' or 'tv'

const getImageUrl = (path: string) => {
  // In a real app, this would be a proper URL to the image
  // For now, we'll use a placeholder if no path is provided
  if (!path) {
    return `https://placehold.co/300x450/1f2937/e5e7eb?text=${encodeURIComponent(title)}`
  }
  return path
}
</script>

<a href={`/title/${type}/${id}`} class="movie-card">
  <div class="movie-poster-wrapper">
    <img
      src={getImageUrl(posterPath)}
      alt={`${title} poster`}
      class="movie-poster"
      loading="lazy"
    />
    
    <div class="movie-overlay">
      <!-- Language pills removed -->
    </div>
  </div>
  
  <div class="movie-info">
    <h3 class="movie-title">{title}</h3>
    <div class="movie-meta">
      <span class="movie-year">{year}</span>
      <span class="movie-type">{type === 'movie' ? 'Movie' : 'TV Series'}</span>
    </div>
  </div>
</a>

<style>
  .movie-card {
    display: flex;
    flex-direction: column;
    border-radius: 0.75rem;
    overflow: hidden;
    background-color: var(--color-card-bg);
    border: 1px solid var(--color-border);
    transition: transform 0.2s ease, box-shadow 0.2s ease;
    text-decoration: none;
    height: 100%;
  }
  
  .movie-poster-wrapper {
    position: relative;
    padding-top: 150%;
    overflow: hidden;
  }
  
  .movie-poster {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s ease;
  }
  
  .movie-card:hover .movie-poster {
    transform: scale(1.05);
  }
  
  .movie-overlay {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    padding: 1rem;
    background: linear-gradient(to top, rgba(0, 0, 0, 0.8), transparent);
    opacity: 0;
    transition: opacity 0.3s ease;
  }
  
  .movie-card:hover .movie-overlay {
    opacity: 1;
  }
  
  .movie-info {
    padding: 1rem;
    flex-grow: 1;
    display: flex;
    flex-direction: column;
  }
  
  .movie-title {
    color: var(--color-text);
    font-size: 1rem;
    font-weight: 600;
    margin: 0 0 0.5rem 0;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    line-clamp: 2;
    overflow: hidden;
  }
  
  .movie-meta {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    margin-top: auto;
  }
  
  .movie-year, .movie-type {
    color: var(--color-text-light);
    font-size: 0.85rem;
  }
  
  .movie-type {
    padding: 0.2rem 0.5rem;
    background-color: var(--color-blue-100);
    color: var(--color-blue-700);
    border-radius: 0.25rem;
    font-weight: 500;
    font-size: 0.75rem;
  }
</style>
