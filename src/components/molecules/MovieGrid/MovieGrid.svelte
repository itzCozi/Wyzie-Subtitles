<script lang="ts">
import MovieCard from '../MovieCard/MovieCard.svelte'

export const movies: any[] = []

// Pagination settings
export const itemsPerPage = 6 // 6 per page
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
    scrollToTop()
  }
}

const prevPage = () => {
  if (currentPage > 0) {
    currentPage--
    scrollToTop()
  }
}

const goToPage = (page: number) => {
  if (page >= 0 && page < totalPages) {
    currentPage = page
    scrollToTop()
  }
}

// Scroll to top of grid when page changes
const scrollToTop = () => {
  const grid = document.querySelector('.movie-grid-container')
  if (grid) {
    grid.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}
</script>

<div class="movie-grid-container">
  <div class="movie-grid">
    {#each visibleMovies as movie (movie.id)}
      <MovieCard
        id={movie.id}
        title={movie.title}
        posterPath={movie.poster_path}
        year={movie.year}
        type={movie.type}
      />
    {/each}
  </div>
  
  {#if totalPages > 1}
    <div class="pagination">
      <div class="pagination-info">
        Page {currentPage + 1} of {totalPages}
      </div>
      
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
        
        <div class="pagination-numbers">
          {#each Array(totalPages) as _, i}
            {#if i === 0 || i === totalPages - 1 || (i >= currentPage - 1 && i <= currentPage + 1)}
              <button 
                class="pagination-number {currentPage === i ? 'active' : ''}" 
                on:click={() => goToPage(i)}
              >{i + 1}</button>
            {:else if (i === currentPage - 2 || i === currentPage + 2)}
              <span class="pagination-ellipsis">...</span>
            {/if}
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
    </div>
  {/if}
</div>

<style>
  .movie-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1.5rem;
  }
  
  .pagination {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-top: 2rem;
    gap: 1rem;
  }
  
  .pagination-info {
    color: var(--color-text-light);
    font-size: 0.9rem;
  }
  
  .pagination-controls {
    display: flex;
    align-items: center;
    gap: 0.75rem;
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
  
  .pagination-numbers {
    display: flex;
    align-items: center;
    gap: 0.25rem;
  }
  
  .pagination-number {
    width: 40px;
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 1px solid var(--color-border);
    border-radius: 8px;
    background: var(--color-card-bg);
    color: var(--color-text);
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s ease;
  }
  
  .pagination-number:hover:not(.active) {
    background: var(--color-blue-50);
    color: var(--color-blue-700);
    border-color: var(--color-blue-200);
  }
  
  .pagination-number.active {
    background: var(--color-blue-600);
    color: white;
    border-color: var(--color-blue-700);
  }
  
  .pagination-ellipsis {
    color: var(--color-text-light);
    padding: 0 5px;
  }
  
  @media (max-width: 768px) {
    .movie-grid {
      grid-template-columns: repeat(2, 1fr);
      gap: 1rem;
    }
  }
  
  @media (max-width: 480px) {
    .movie-grid {
      grid-template-columns: 1fr;
      gap: 1rem;
    }
    
    .pagination-btn,
    .pagination-number {
      width: 36px;
      height: 36px;
    }
    
    .pagination-numbers {
      gap: 0.2rem;
    }
  }
</style>
