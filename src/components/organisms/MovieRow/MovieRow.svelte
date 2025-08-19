<script lang="ts">
import MovieCard from '../../molecules/MovieCard/MovieCard.svelte'

export const title = ''
export const movies: any[] = []
export const seeAllLink = ''

// Pagination settings
const itemsPerPage = 6 // 6 per page
let currentPage = 0
let totalPages = 0
let visibleMovies: any[] = []

$: {
  // Calculate total pages
  totalPages = Math.ceil(movies.length / itemsPerPage)

  // Get current page of movies
  const startIndex = currentPage * itemsPerPage
  visibleMovies = movies.slice(startIndex, startIndex + itemsPerPage)
}

// Navigation functions
const nextPage = () => {
  if (currentPage < totalPages - 1) {
    currentPage++
  }
}

const prevPage = () => {
  if (currentPage > 0) {
    currentPage--
  }
}

const goToPage = (page: number) => {
  if (page >= 0 && page < totalPages) {
    currentPage = page
  }
}
</script>

<section class="movie-row">
  <div class="movie-row-header">
    <h2 class="movie-row-title">{title}</h2>
    {#if seeAllLink}
      <a href={seeAllLink} class="see-all-link">See All</a>
    {/if}
  </div>
  
  <div class="movie-carousel">
    {#each visibleMovies as movie (movie.id)}
      <div class="movie-item">
        <MovieCard
          id={movie.id}
          title={movie.title}
          posterPath={movie.poster_path}
          year={movie.year}
          type={movie.type}
        />
      </div>
    {/each}
  </div>
  
  {#if totalPages > 1}
    <div class="pagination-controls">
      <button 
        class="pagination-btn" 
        on:click={prevPage} 
        disabled={currentPage === 0}
        aria-label="Previous page"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="15 18 9 12 15 6"></polyline>
        </svg>
      </button>
      
      <div class="pagination-indicators">
        {#each Array(totalPages) as _, i}
          <button 
            class="pagination-dot {currentPage === i ? 'active' : ''}" 
            on:click={() => goToPage(i)}
            aria-label="Go to page {i + 1}"
          ></button>
        {/each}
      </div>
      
      <button 
        class="pagination-btn" 
        on:click={nextPage} 
        disabled={currentPage === totalPages - 1}
        aria-label="Next page"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="9 18 15 12 9 6"></polyline>
        </svg>
      </button>
    </div>
  {/if}
</section>

<style>
  .movie-row {
    margin: 2rem 0;
  }
  
  .movie-row-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1.5rem;
  }
  
  .movie-row-title {
    font-size: 1.5rem;
    font-weight: 700;
    color: var(--color-text);
    margin: 0;
  }
  
  .see-all-link {
    color: var(--color-primary);
    text-decoration: none;
    font-weight: 500;
    font-size: 0.95rem;
    transition: color 0.2s ease;
  }
  
  .see-all-link:hover {
    color: var(--color-primary-hover);
    text-decoration: underline;
  }
  
  .movie-carousel {
    display: grid;
    grid-template-columns: repeat(6, 1fr);
    gap: 1.25rem;
    overflow-x: auto;
    padding-bottom: 0.5rem;
    scrollbar-width: thin;
  }
  
  .movie-item {
    height: 100%;
  }
  
  .pagination-controls {
    display: flex;
    justify-content: center;
    align-items: center;
    margin-top: 1.5rem;
    gap: 1rem;
  }
  
  .pagination-btn {
    background: var(--color-card-bg);
    border: 1px solid var(--color-border);
    color: var(--color-text);
    width: 40px;
    height: 40px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.2s ease;
  }
  
  .pagination-btn:hover:not(:disabled) {
    background: var(--color-blue-50);
    color: var(--color-blue-700);
    border-color: var(--color-blue-200);
  }
  
  .pagination-btn:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
  
  .pagination-indicators {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
  
  .pagination-dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: var(--color-border);
    border: none;
    padding: 0;
    cursor: pointer;
    transition: all 0.2s ease;
  }
  
  .pagination-dot:hover {
    background: var(--color-text-light);
  }
  
  .pagination-dot.active {
    background: var(--color-blue-600);
    transform: scale(1.2);
  }
  
  @media (max-width: 1200px) {
    .movie-carousel {
      grid-template-columns: repeat(4, 1fr);
      gap: 1rem;
    }
  }
  
  @media (max-width: 768px) {
    .movie-carousel {
      grid-template-columns: repeat(3, 1fr);
      gap: 1rem;
    }
    
    .movie-row-title {
      font-size: 1.25rem;
    }
    
    .pagination-btn {
      width: 36px;
      height: 36px;
    }
    
    .pagination-dot {
      width: 8px;
      height: 8px;
    }
  }
  
  @media (max-width: 480px) {
    .movie-carousel {
      grid-template-columns: repeat(2, 1fr);
      gap: 0.75rem;
    }
  }
</style>
