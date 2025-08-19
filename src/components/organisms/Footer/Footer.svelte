<script>
const currentYear = new Date().getFullYear()
</script>

<footer class="footer">
  <div class="footer-content">
    <div class="footer-section">
      <h3 class="footer-title">Wyzie Subtitles</h3>
      <p class="footer-description">
        Find and download high-quality subtitles for your favorite movies and TV shows.
      </p>
    </div>
    
    <div class="footer-section">
      <h4 class="footer-subtitle">Quick Links</h4>
      <ul class="footer-links">
        <li><a href="/">Home</a></li>
        <li><a href="/browse">Browse</a></li>
        <li><a href="/popular">Popular</a></li>
        <li><a href="/latest">Latest</a></li>
      </ul>
    </div>
    
    <div class="footer-section">
      <h4 class="footer-subtitle">Information</h4>
      <ul class="footer-links">
        <li><a href="/about">About Us</a></li>
        <li><a href="/faq">FAQ</a></li>
        <li><a href="/privacy">Privacy Policy</a></li>
        <li><a href="/terms">Terms of Service</a></li>
      </ul>
    </div>
  </div>
  
  <div class="footer-bottom">
    <div class="footer-bottom-content">
      <p class="copyright">© {currentYear} WyzieSubtitles.com. All rights reserved.</p>
      <p class="attribution">Made with ❤️ for subtitle enthusiasts</p>
    </div>
  </div>
</footer>

<style>
  .footer {
    background-color: var(--color-card-bg);
    border-top: 1px solid var(--color-border);
    padding-top: 3rem;
    margin-top: 3rem;
  }
  
  .footer-content {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 1rem;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 2rem;
  }
  
  .footer-section {
    margin-bottom: 2rem;
  }
  
  .footer-title {
    font-size: 1.5rem;
    font-weight: 700;
    margin-bottom: 1rem;
    color: var(--color-text);
  }
  
  .footer-description {
    color: var(--color-text-light);
    line-height: 1.6;
  }
  
  .footer-subtitle {
    font-size: 1.1rem;
    font-weight: 600;
    margin-bottom: 1rem;
    color: var(--color-text);
  }
  
  .footer-links {
    list-style: none;
    padding: 0;
    margin: 0;
  }
  
  .footer-links li {
    margin-bottom: 0.75rem;
  }
  
  .footer-links a {
    color: var(--color-text-light);
    text-decoration: none;
    transition: color 0.2s ease;
  }
  
  .footer-links a:hover {
    color: var(--color-primary);
  }
  
  .footer-bottom {
    border-top: 1px solid var(--color-border);
    padding: 1.5rem 0;
    margin-top: 1rem;
  }
  
  .footer-bottom-content {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 1rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 1rem;
  }
  
  .copyright, .attribution {
    color: var(--color-text-light);
    font-size: 0.9rem;
    margin: 0;
  }
  
  @media (max-width: 768px) {
    .footer-bottom-content {
      flex-direction: column;
      text-align: center;
    }
  }
</style>
