<script lang="ts">
import { createEventDispatcher } from 'svelte'
import { onMount } from 'svelte'

export const placeholder = 'Search for movies, TV shows...'

let searchQuery = ''
let searchInput: HTMLInputElement
let showSuggestions = false
let suggestions: any[] = []
let loading = false

const dispatch = createEventDispatcher()

onMount(() => {
  // Add event listener to close suggestions when clicking outside
  const handleClickOutside = (event: MouseEvent) => {
    if (searchInput && !searchInput.contains(event.target as Node)) {
      showSuggestions = false
    }
  }

  document.addEventListener('click', handleClickOutside)

  return () => {
    document.removeEventListener('click', handleClickOutside)
  }
})

const handleSearch = () => {
  if (searchQuery.trim()) {
    dispatch('search', searchQuery.trim())
    window.location.href = `/browse/${encodeURIComponent(searchQuery.trim())}`
  }
}

const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Enter') {
    handleSearch()
  }
}

const handleInput = async () => {
  if (searchQuery.trim().length > 1) {
    loading = true
    showSuggestions = true

    // In a real implementation, this would fetch from an API
    // This is a mock implementation for now
    setTimeout(() => {
      const query = searchQuery.toLowerCase()
      suggestions = mockMovies
        .filter(movie => movie.title.toLowerCase().includes(query))
        .slice(0, 5)
      loading = false
    }, 300)
  } else {
    showSuggestions = false
    suggestions = []
  }
}

const selectSuggestion = (suggestion: any) => {
  searchQuery = suggestion.title
  showSuggestions = false
  handleSearch()
}

// Mock data for demonstration
const mockMovies = [
  { id: 1, title: 'The Shawshank Redemption', year: 1994 },
  { id: 2, title: 'The Godfather', year: 1972 },
  { id: 3, title: 'The Dark Knight', year: 2008 },
  { id: 4, title: 'Pulp Fiction', year: 1994 },
  { id: 5, title: 'Inception', year: 2010 },
  { id: 6, title: 'Interstellar', year: 2014 },
  { id: 7, title: 'Fight Club', year: 1999 },
  { id: 8, title: 'The Matrix', year: 1999 }
]
</script>

<div class="search-container">
  <div class="search-input-wrapper">
    <input
      type="text"
      class="search-input"
      bind:value={searchQuery}
      bind:this={searchInput}
      on:input={handleInput}
      on:keydown={handleKeydown}
      {placeholder}
      autocomplete="off"
    />
    <button class="search-button" on:click={handleSearch} aria-label="Search">
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="11" cy="11" r="8"></circle>
        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
      </svg>
    </button>
  </div>
  
  {#if showSuggestions}
    <div class="suggestions-container">
      {#if loading}
        <div class="suggestion-item loading">
          <div class="loader"></div>
          Loading...
        </div>
      {:else if suggestions.length === 0}
        <div class="suggestion-item no-results">
          No results found
        </div>
      {:else}
        {#each suggestions as suggestion}
          <button 
            class="suggestion-item" 
            on:click={() => selectSuggestion(suggestion)}
          >
            <span class="suggestion-title">{suggestion.title}</span>
            <span class="suggestion-year">{suggestion.year}</span>
          </button>
        {/each}
      {/if}
    </div>
  {/if}
</div>

<style>
  .search-container {
    position: relative;
    width: 100%;
    max-width: 600px;
    margin: 0 auto;
  }
  
  .search-input-wrapper {
    display: flex;
    align-items: center;
    position: relative;
  }
  
  .search-input {
    width: 100%;
    padding: 1rem 3rem 1rem 1.5rem;
    border-radius: 9999px;
    border: 2px solid var(--color-border);
    background-color: var(--color-card-bg);
    color: var(--color-text);
    font-size: 1rem;
    transition: all 0.3s ease;
    outline: none;
  }
  
  .search-input:focus {
    border-color: var(--color-primary);
    box-shadow: 0 0 0 3px var(--color-focus);
  }
  
  .search-button {
    position: absolute;
    right: 12px;
    background: none;
    border: none;
    color: var(--color-text);
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0.5rem;
    transition: color 0.3s ease;
  }
  
  .search-button:hover {
    color: var(--color-primary);
  }
  
  .suggestions-container {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    margin-top: 0.5rem;
    background: var(--color-card-bg);
    border-radius: 0.75rem;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    overflow: hidden;
    z-index: 10;
    border: 1px solid var(--color-border);
  }
  
  .suggestion-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0.75rem 1.5rem;
    cursor: pointer;
    background: none;
    border: none;
    width: 100%;
    text-align: left;
    color: var(--color-text);
    transition: background-color 0.2s ease;
  }
  
  .suggestion-item:not(:last-child) {
    border-bottom: 1px solid var(--color-border);
  }
  
  .suggestion-item:hover {
    background-color: var(--color-blue-50);
    color: var(--color-blue-700);
  }
  
  .suggestion-title {
    font-weight: 500;
  }
  
  .suggestion-year {
    color: var(--color-text-light);
    font-size: 0.85rem;
  }
  
  .loading, .no-results {
    justify-content: center;
    color: var(--color-text-light);
    cursor: default;
  }
  
  .loading {
    display: flex;
    gap: 0.5rem;
    align-items: center;
  }
  
  .loader {
    width: 16px;
    height: 16px;
    border: 2px solid var(--color-blue-200);
    border-top-color: var(--color-blue-600);
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
  }
  
  @keyframes spin {
    to { transform: rotate(360deg); }
  }

  @media (max-width: 640px) {
    .search-input {
      padding: 0.75rem 2.5rem 0.75rem 1rem;
      font-size: 0.9rem;
    }
  }
</style>
