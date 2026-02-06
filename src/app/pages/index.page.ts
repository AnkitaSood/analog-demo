import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BookService, Genre } from '../services/book.service';

@Component({
    selector: 'app-home',
    standalone: true,
    imports: [CommonModule, RouterLink],
    template: `
    <!-- Hero Section - Japanese-inspired asymmetric layout -->
    <section class="hero">
      <div class="hero-content">
        <div class="hero-badge anim-fade-up delay-0">
          <span class="badge-diamond">◆</span>
          <span>Discover Your Next Favorite Read</span>
          <span class="badge-diamond">◆</span>
        </div>
        
        <h1 class="hero-title anim-from-left delay-1">
          Welcome to<br>
          <span class="gradient-text">PageTurner</span>
        </h1>
        
        <div class="hero-deco-line anim-fade-up delay-2"></div>
        
        <p class="hero-subtitle anim-fade-up delay-3">
          Explore the top 10 book genres of the year, curated from millions of Goodreads reviews.
          Find your perfect story today.
        </p>
        
        <div class="hero-stats anim-fade-up delay-4">
          <div class="stat">
            <span class="stat-number">50K+</span>
            <span class="stat-label">Books</span>
          </div>
          <div class="stat-divider">◇</div>
          <div class="stat">
            <span class="stat-number">10</span>
            <span class="stat-label">Top Genres</span>
          </div>
          <div class="stat-divider">◇</div>
          <div class="stat">
            <span class="stat-number">4.5⭐</span>
            <span class="stat-label">Avg Rating</span>
          </div>
        </div>
      </div>
      
      <div class="hero-visual anim-from-right delay-2">
        <div class="book-stack">
          <div class="book book-1">📕</div>
          <div class="book book-2">📗</div>
          <div class="book book-3">📘</div>
          <div class="book book-4">📙</div>
        </div>
        <div class="visual-pattern"></div>
      </div>
    </section>

    <!-- Genres Section -->
    <section class="genres-section">
      <div class="section-header">
        <div class="header-deco">
          <span class="deco-line left"></span>
          <span class="deco-diamond">◆</span>
          <span class="deco-line right"></span>
        </div>
        <h2>Top 10 Genres</h2>
        <p class="section-subtitle">Based on Goodreads reader engagement and reviews</p>
      </div>

      <div class="genres-grid">
        @for (genre of genres; track genre.id; let i = $index) {
          <a [routerLink]="['/genre', genre.id]" 
             class="genre-card anim-fade-up"
             [style.animation-delay]="(i * 80) + 'ms'"
             [style.--card-gradient]="genre.gradient">
            <div class="card-rank">#{{ i + 1 }}</div>
            <div class="card-pattern"></div>
            <div class="card-content">
              <div class="genre-icon">{{ genre.icon }}</div>
              <h3 class="genre-name">{{ genre.name }}</h3>
              <p class="genre-description">{{ genre.description }}</p>
              <div class="genre-meta">
                <span class="book-count">{{ genre.bookCount.toLocaleString() }} books</span>
                <span class="explore-link">
                  Explore
                  <span class="arrow">→</span>
                </span>
              </div>
            </div>
            <div class="card-corner tl"></div>
            <div class="card-corner tr"></div>
            <div class="card-corner bl"></div>
            <div class="card-corner br"></div>
          </a>
        }
      </div>
    </section>

    <!-- Features Section -->
    <section class="features-section">
      <div class="features-deco"></div>
      <div class="features-grid">
        <div class="feature anim-fade-up delay-0">
          <div class="feature-icon">🚚</div>
          <h3>Free Shipping</h3>
          <p>On all orders over $25</p>
        </div>
        <div class="feature anim-fade-up delay-1">
          <div class="feature-icon">⚡</div>
          <h3>Fast Delivery</h3>
          <p>2-3 business days</p>
        </div>
        <div class="feature anim-fade-up delay-2">
          <div class="feature-icon">🔒</div>
          <h3>Secure Payment</h3>
          <p>100% secure checkout</p>
        </div>
        <div class="feature anim-fade-up delay-3">
          <div class="feature-icon">💯</div>
          <h3>Best Prices</h3>
          <p>Guaranteed lowest prices</p>
        </div>
      </div>
    </section>
  `,
    styles: [`
    :host {
      display: block;
    }

    /* ===== HERO SECTION ===== */
    .hero {
      display: grid;
      grid-template-columns: 1fr 0.8fr;
      gap: var(--space-3xl);
      padding: var(--space-2xl) 0;
      align-items: center;
      min-height: 70vh;
    }

    .hero-badge {
      display: inline-flex;
      align-items: center;
      gap: var(--space-sm);
      padding: var(--space-sm) var(--space-md);
      background: var(--color-surface);
      border: 1px solid var(--color-border-accent);
      font-family: var(--font-body);
      font-size: 0.75rem;
      font-weight: 600;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: var(--color-accent-primary);
      margin-bottom: var(--space-lg);
    }

    .badge-diamond {
      font-size: 0.5rem;
      opacity: 0.7;
    }

    .hero-title {
      font-family: var(--font-display);
      font-size: clamp(3rem, 8vw, 5rem);
      font-weight: 900;
      line-height: 0.95;
      letter-spacing: 0.02em;
      text-transform: uppercase;
      margin-bottom: var(--space-md);
    }

    .hero-deco-line {
      width: 120px;
      height: 4px;
      background: var(--gradient-accent);
      margin-bottom: var(--space-lg);
    }

    .hero-subtitle {
      font-size: 1.15rem;
      font-weight: 300;
      color: var(--color-text-secondary);
      line-height: 1.8;
      max-width: 480px;
      margin-bottom: var(--space-xl);
    }

    .hero-stats {
      display: flex;
      align-items: center;
      gap: var(--space-lg);
    }

    .stat {
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
    }

    .stat-number {
      font-family: var(--font-display);
      font-size: 2rem;
      font-weight: 700;
      background: var(--gradient-accent);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .stat-label {
      font-size: 0.75rem;
      font-weight: 600;
      color: var(--color-text-muted);
      text-transform: uppercase;
      letter-spacing: 0.15em;
    }

    .stat-divider {
      color: var(--color-accent-primary);
      font-size: 0.75rem;
      opacity: 0.5;
    }

    /* Hero Visual */
    .hero-visual {
      position: relative;
      display: flex;
      justify-content: center;
      align-items: center;
      padding: var(--space-xl);
    }

    .book-stack {
      position: relative;
      width: 280px;
      height: 280px;
    }

    .book {
      position: absolute;
      font-size: 4.5rem;
      filter: drop-shadow(0 20px 40px rgba(0, 0, 0, 0.3));
      transition: all 0.6s var(--ease-out-expo);
    }

    .book-1 {
      top: 0;
      left: 50%;
      transform: translateX(-50%) rotate(-8deg);
    }

    .book-2 {
      top: 50%;
      right: 0;
      transform: translateY(-50%) rotate(5deg);
    }

    .book-3 {
      bottom: 0;
      left: 50%;
      transform: translateX(-50%) rotate(3deg);
    }

    .book-4 {
      top: 50%;
      left: 0;
      transform: translateY(-50%) rotate(-5deg);
    }

    .hero-visual:hover .book-1 {
      transform: translateX(-50%) rotate(-12deg) translateY(-15px);
    }

    .hero-visual:hover .book-2 {
      transform: translateY(-50%) rotate(10deg) translateX(15px);
    }

    .hero-visual:hover .book-3 {
      transform: translateX(-50%) rotate(8deg) translateY(15px);
    }

    .hero-visual:hover .book-4 {
      transform: translateY(-50%) rotate(-10deg) translateX(-15px);
    }

    .visual-pattern {
      position: absolute;
      inset: 0;
      background: 
        radial-gradient(circle at 30% 30%, rgba(211, 84, 0, 0.15) 0%, transparent 50%),
        radial-gradient(circle at 70% 70%, rgba(107, 142, 35, 0.1) 0%, transparent 50%);
      border: 2px solid var(--color-border);
      clip-path: polygon(20px 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%, 0 20px);
      z-index: -1;
    }

    /* ===== GENRES SECTION ===== */
    .genres-section {
      padding: var(--space-2xl) 0;
    }

    .section-header {
      text-align: center;
      margin-bottom: var(--space-xl);
    }

    .header-deco {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: var(--space-md);
      margin-bottom: var(--space-md);
    }

    .deco-line {
      width: 60px;
      height: 2px;
      background: var(--gradient-accent);
    }

    .deco-diamond {
      color: var(--color-accent-primary);
      font-size: 0.75rem;
    }

    .section-header h2 {
      font-family: var(--font-display);
      font-size: clamp(2rem, 5vw, 3rem);
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      margin-bottom: var(--space-sm);
    }

    .section-subtitle {
      font-size: 1rem;
      color: var(--color-text-muted);
      font-weight: 300;
    }

    /* Genres Grid */
    .genres-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: var(--space-lg);
    }

    .genre-card {
      position: relative;
      display: block;
      padding: var(--space-xl);
      background: var(--color-bg-card);
      border: 1px solid var(--color-border);
      text-decoration: none;
      color: inherit;
      overflow: hidden;
      transition: all 0.5s var(--ease-out-expo);
      
      /* Art Deco corner cuts */
      clip-path: polygon(
        0 16px,
        16px 0,
        calc(100% - 16px) 0,
        100% 16px,
        100% calc(100% - 16px),
        calc(100% - 16px) 100%,
        16px 100%,
        0 calc(100% - 16px)
      );
    }

    .genre-card::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 4px;
      background: var(--card-gradient);
      opacity: 0;
      transition: opacity 0.4s var(--ease-out-expo);
    }

    .genre-card:hover {
      background: var(--color-bg-card-hover);
      transform: translateY(-12px);
      box-shadow: var(--shadow-lg), var(--shadow-glow);
    }

    .genre-card:hover::before {
      opacity: 1;
    }

    .card-rank {
      position: absolute;
      top: var(--space-md);
      right: var(--space-md);
      font-family: var(--font-display);
      font-size: 0.7rem;
      font-weight: 700;
      padding: var(--space-xs) var(--space-sm);
      background: var(--gradient-accent);
      color: var(--cream);
      letter-spacing: 0.1em;
    }

    .card-pattern {
      position: absolute;
      inset: 0;
      background: var(--card-gradient);
      opacity: 0;
      transition: opacity 0.4s var(--ease-out-expo);
    }

    .genre-card:hover .card-pattern {
      opacity: 0.05;
    }

    .card-content {
      position: relative;
      z-index: 1;
    }

    .genre-icon {
      font-size: 3.5rem;
      margin-bottom: var(--space-md);
    }

    .genre-name {
      font-family: var(--font-display);
      font-size: 1.5rem;
      font-weight: 700;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      color: var(--color-text-primary);
      margin-bottom: var(--space-sm);
    }

    .genre-description {
      font-size: 0.9rem;
      color: var(--color-text-muted);
      margin-bottom: var(--space-lg);
      line-height: 1.6;
      font-weight: 300;
    }

    .genre-meta {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-top: var(--space-md);
      border-top: 1px solid var(--color-border);
    }

    .book-count {
      font-size: 0.75rem;
      font-weight: 600;
      color: var(--color-text-muted);
      letter-spacing: 0.1em;
      text-transform: uppercase;
    }

    .explore-link {
      display: flex;
      align-items: center;
      gap: var(--space-sm);
      font-size: 0.8rem;
      font-weight: 700;
      color: var(--color-accent-primary);
      letter-spacing: 0.1em;
      text-transform: uppercase;
      transition: gap 0.3s var(--ease-out-expo);
    }

    .genre-card:hover .explore-link {
      gap: var(--space-md);
    }

    .arrow {
      transition: transform 0.3s var(--ease-out-expo);
    }

    .genre-card:hover .arrow {
      transform: translateX(4px);
    }

    /* Art Deco corner accents */
    .card-corner {
      position: absolute;
      width: 20px;
      height: 20px;
      border-style: solid;
      border-color: var(--color-accent-primary);
      opacity: 0;
      transition: opacity 0.4s var(--ease-out-expo);
    }

    .card-corner.tl { top: 8px; left: 8px; border-width: 2px 0 0 2px; }
    .card-corner.tr { top: 8px; right: 8px; border-width: 2px 2px 0 0; }
    .card-corner.bl { bottom: 8px; left: 8px; border-width: 0 0 2px 2px; }
    .card-corner.br { bottom: 8px; right: 8px; border-width: 0 2px 2px 0; }

    .genre-card:hover .card-corner {
      opacity: 0.5;
    }

    /* ===== FEATURES SECTION ===== */
    .features-section {
      padding: var(--space-2xl) 0;
      margin-top: var(--space-xl);
      position: relative;
    }

    .features-deco {
      position: absolute;
      top: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 80%;
      height: 1px;
      background: linear-gradient(
        90deg,
        transparent 0%,
        var(--color-border) 20%,
        var(--color-accent-primary) 50%,
        var(--color-border) 80%,
        transparent 100%
      );
    }

    .features-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: var(--space-lg);
    }

    .feature {
      text-align: center;
      padding: var(--space-lg);
      background: var(--color-surface);
      border: 1px solid var(--color-border);
      transition: all 0.4s var(--ease-out-expo);
    }

    .feature:hover {
      background: var(--color-surface-hover);
      transform: translateY(-4px);
    }

    .feature-icon {
      font-size: 2.5rem;
      margin-bottom: var(--space-md);
    }

    .feature h3 {
      font-family: var(--font-display);
      font-size: 1rem;
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: var(--color-text-primary);
      margin-bottom: var(--space-sm);
    }

    .feature p {
      font-size: 0.85rem;
      color: var(--color-text-muted);
      font-weight: 300;
    }

    /* Gradient text utility */
    .gradient-text {
      background: var(--gradient-accent);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    /* ===== RESPONSIVE ===== */
    @media (max-width: 1024px) {
      .hero {
        grid-template-columns: 1fr;
        gap: var(--space-xl);
        text-align: center;
        min-height: auto;
        padding: var(--space-xl) 0;
      }

      .hero-content {
        order: 1;
      }

      .hero-visual {
        order: 0;
      }

      .hero-subtitle {
        margin-left: auto;
        margin-right: auto;
      }

      .hero-stats {
        justify-content: center;
      }

      .book-stack {
        width: 200px;
        height: 200px;
      }

      .book {
        font-size: 3rem;
      }
    }

    @media (max-width: 768px) {
      .features-grid {
        grid-template-columns: repeat(2, 1fr);
      }

      .genres-grid {
        grid-template-columns: 1fr;
      }
    }

    @media (max-width: 480px) {
      .features-grid {
        grid-template-columns: 1fr;
      }

      .hero-stats {
        flex-direction: column;
        gap: var(--space-md);
      }

      .stat-divider {
        display: none;
      }
    }
  `]
})
export default class HomePageComponent {
    private bookService = inject(BookService);
    genres: Genre[] = this.bookService.getGenres();
}
