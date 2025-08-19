<script lang="ts">
import ThemeToggle from '../../atoms/ThemeToggle/ThemeToggle.svelte'
</script>

<header class="header">
  <div class="header-content">
    <div class="logo-container">
      <a href="/" class="logo-link">
        <span class="logo-text">Wyzie<span class="logo-accent">Subtitles</span></span>
      </a>
    </div>
    
    <nav class="nav-menu">
      <ul class="nav-list">
        <li class="nav-item">
          <a href="/browse" class="nav-link">Browse</a>
        </li>
        <li class="nav-item">
          <a href="/popular" class="nav-link">Popular</a>
        </li>
        <li class="nav-item">
          <a href="/latest" class="nav-link">Latest</a>
        </li>
        <li class="nav-item">
          <a href="/about" class="nav-link">About</a>
        </li>
      </ul>
    </nav>
    
    <div class="actions">
      <ThemeToggle />
    </div>
  </div>
</header>

<style>
  .header {
    padding: 1.25rem 0;
    background-color: var(--color-bg);
    border-bottom: 1px solid var(--color-border);
    position: sticky;
    top: 0;
    z-index: 100;
    transition: all 0.3s ease;
  }
  
  .header-content {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 1rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  
  .logo-container {
    display: flex;
    align-items: center;
  }
  
  .logo-link {
    display: flex;
    align-items: center;
    text-decoration: none;
  }
  
  .logo-text {
    font-size: 1.5rem;
    font-weight: 700;
    color: var(--color-text);
  }
  
  .logo-accent {
    color: var(--color-primary);
    margin-left: 2px;
  }
  
  .nav-menu {
    display: flex;
  }
  
  .nav-list {
    display: flex;
    list-style: none;
    margin: 0;
    padding: 0;
  }
  
  .nav-item {
    margin: 0 0.75rem;
  }
  
  .nav-link {
    color: var(--color-text);
    text-decoration: none;
    font-weight: 500;
    padding: 0.5rem 0.75rem;
    border-radius: 0.5rem;
    transition: all 0.2s ease;
  }
  
  .nav-link:hover {
    color: var(--color-primary);
    background-color: var(--color-blue-50);
  }
  
  .actions {
    display: flex;
    align-items: center;
  }
  
  @media (max-width: 768px) {
    .nav-menu {
      display: none;
    }
    
    .header-content {
      justify-content: space-between;
    }
  }
</style>
