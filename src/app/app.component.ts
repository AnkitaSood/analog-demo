import { Component, signal, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { CartComponent } from './components/cart.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, CartComponent],
  template: `
    <div class="app-container">
      <!-- Art Deco Header -->
      <header class="header">
        <div class="header-deco-top"></div>
        <nav class="nav">
          <a routerLink="/" class="logo">
            <span class="logo-mark">◆</span>
            <span class="logo-text">
              <span class="logo-main">Page</span><span class="logo-accent">Turner</span>
            </span>
            <span class="logo-tagline">Est. 1974</span>
          </a>
          
          <ul class="nav-links">
            <li>
              <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">
                <span class="nav-label">Browse</span>
              </a>
            </li>
            <li class="nav-divider">◇</li>
            <li>
              <a routerLink="/genre/romance" routerLinkActive="active">
                <span class="nav-label">Romance</span>
              </a>
            </li>
            <li class="nav-divider">◇</li>
            <li>
              <a routerLink="/genre/fantasy" routerLinkActive="active">
                <span class="nav-label">Fantasy</span>
              </a>
            </li>
            <li class="nav-divider">◇</li>
            <li>
              <a routerLink="/genre/thriller" routerLinkActive="active">
                <span class="nav-label">Thriller</span>
              </a>
            </li>
          </ul>
        </nav>
        <div class="header-deco-bottom"></div>
      </header>

      <!-- Cart Component -->
      <app-cart />

      <!-- Theme Toggle -->
      <button class="theme-toggle" (click)="toggleTheme()" [attr.aria-label]="isDark() ? 'Switch to light mode' : 'Switch to dark mode'">
        {{ isDark() ? '☀️' : '🌙' }}
      </button>

      <!-- Main Content -->
      <main class="main-content">
        <router-outlet />
      </main>

      <!-- Art Deco Footer -->
      <footer class="footer">
        <div class="footer-deco"></div>
        <div class="footer-content">
          <div class="footer-brand">
            <span class="footer-logo">◆ PageTurner</span>
            <p class="footer-tagline">Your Retro Reading Destination</p>
          </div>
          <div class="footer-links">
            <a href="#">About Us</a>
            <span class="footer-dot">•</span>
            <a href="#">Contact</a>
            <span class="footer-dot">•</span>
            <a href="#">FAQ</a>
          </div>
          <p class="footer-copy">Built with <span class="heart">♥</span> for book lovers everywhere</p>
        </div>
        <div class="footer-pattern"></div>
      </footer>
    </div>
  `,
  styles: [`
    .app-container {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
    }

    /* ===== HEADER ===== */
    .header {
      position: sticky;
      top: 0;
      z-index: 100;
      background: var(--color-bg-secondary);
      border-bottom: 1px solid var(--color-border);
    }

    .header-deco-top {
      height: 4px;
      background: linear-gradient(
        90deg,
        var(--burnt-orange) 0%,
        var(--avocado) 33%,
        var(--warm-brown) 66%,
        var(--burnt-orange) 100%
      );
    }

    .header-deco-bottom {
      height: 1px;
      background: linear-gradient(
        90deg,
        transparent 0%,
        var(--color-border) 20%,
        var(--color-border) 80%,
        transparent 100%
      );
    }

    .nav {
      max-width: 1200px;
      margin: 0 auto;
      padding: 1.25rem 2rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    /* Logo */
    .logo {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      text-decoration: none;
      transition: all 0.4s var(--ease-out-expo);
    }

    .logo:hover {
      transform: translateX(4px);
    }

    .logo-mark {
      font-size: 1.5rem;
      color: var(--color-accent-primary);
      animation: pulse 3s ease-in-out infinite;
    }

    @keyframes pulse {
      0%, 100% { opacity: 1; transform: scale(1); }
      50% { opacity: 0.7; transform: scale(1.1); }
    }

    .logo-text {
      font-family: var(--font-display);
      font-size: 1.75rem;
      font-weight: 900;
      letter-spacing: 0.05em;
      text-transform: uppercase;
    }

    .logo-main {
      color: var(--color-text-primary);
    }

    .logo-accent {
      background: var(--gradient-accent);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .logo-tagline {
      font-family: var(--font-accent);
      font-size: 0.7rem;
      color: var(--color-text-muted);
      letter-spacing: 0.2em;
      text-transform: uppercase;
      border-left: 1px solid var(--color-border);
      padding-left: 0.75rem;
    }

    /* Navigation Links */
    .nav-links {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      list-style: none;
      margin: 0;
      padding: 0;
    }

    .nav-divider {
      color: var(--color-accent-primary);
      font-size: 0.5rem;
      opacity: 0.5;
    }

    .nav-links a {
      color: var(--color-text-secondary);
      text-decoration: none;
      font-family: var(--font-body);
      font-size: 0.85rem;
      font-weight: 600;
      letter-spacing: 0.15em;
      text-transform: uppercase;
      padding: 0.75rem 1.25rem;
      position: relative;
      transition: all 0.3s var(--ease-out-expo);
    }

    .nav-links a::before {
      content: '';
      position: absolute;
      bottom: 0;
      left: 50%;
      width: 0;
      height: 2px;
      background: var(--gradient-accent);
      transition: all 0.4s var(--ease-out-expo);
      transform: translateX(-50%);
    }

    .nav-links a::after {
      content: '';
      position: absolute;
      top: 50%;
      left: 0;
      width: 4px;
      height: 4px;
      background: var(--color-accent-primary);
      transform: translateY(-50%) rotate(45deg) scale(0);
      transition: transform 0.3s var(--ease-out-expo);
    }

    .nav-links a:hover,
    .nav-links a.active {
      color: var(--color-text-primary);
    }

    .nav-links a:hover::before,
    .nav-links a.active::before {
      width: 100%;
    }

    .nav-links a:hover::after,
    .nav-links a.active::after {
      transform: translateY(-50%) rotate(45deg) scale(1);
    }

    /* ===== THEME TOGGLE ===== */
    .theme-toggle {
      position: fixed;
      bottom: 2rem;
      left: 2rem;
      z-index: 1000;
      width: 56px;
      height: 56px;
      border: 2px solid var(--color-border);
      background: var(--color-bg-secondary);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.5rem;
      transition: all 0.4s var(--ease-out-expo);
      clip-path: polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px);
      box-shadow: var(--shadow-sm);
    }

    .theme-toggle:hover {
      background: var(--color-accent-primary);
      border-color: var(--color-accent-primary);
      transform: scale(1.1);
      box-shadow: var(--shadow-md), var(--shadow-glow);
    }

    /* ===== MAIN CONTENT ===== */
    .main-content {
      flex: 1;
      width: 100%;
      max-width: 1200px;
      margin: 0 auto;
      padding: var(--space-xl) var(--space-lg);
    }

    /* ===== FOOTER ===== */
    .footer {
      background: var(--color-bg-secondary);
      border-top: 1px solid var(--color-border);
      position: relative;
      overflow: hidden;
    }

    .footer-deco {
      height: 4px;
      background: linear-gradient(
        90deg,
        var(--burnt-orange) 0%,
        var(--avocado) 33%,
        var(--warm-brown) 66%,
        var(--burnt-orange) 100%
      );
    }

    .footer-content {
      max-width: 1200px;
      margin: 0 auto;
      padding: var(--space-xl) var(--space-lg);
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: var(--space-md);
      position: relative;
      z-index: 1;
    }

    .footer-brand {
      text-align: center;
    }

    .footer-logo {
      font-family: var(--font-display);
      font-size: 1.5rem;
      font-weight: 700;
      color: var(--color-text-primary);
      letter-spacing: 0.1em;
      text-transform: uppercase;
    }

    .footer-tagline {
      font-family: var(--font-accent);
      font-size: 0.85rem;
      color: var(--color-text-muted);
      letter-spacing: 0.2em;
      margin-top: var(--space-xs);
    }

    .footer-links {
      display: flex;
      align-items: center;
      gap: var(--space-md);
    }

    .footer-links a {
      color: var(--color-text-secondary);
      text-decoration: none;
      font-size: 0.85rem;
      font-weight: 500;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      transition: color 0.3s var(--ease-out-expo);
    }

    .footer-links a:hover {
      color: var(--color-accent-primary);
    }

    .footer-dot {
      color: var(--color-accent-primary);
      font-size: 0.5rem;
    }

    .footer-copy {
      font-size: 0.85rem;
      color: var(--color-text-muted);
    }

    .heart {
      color: var(--burnt-orange);
      display: inline-block;
      animation: heartbeat 2s ease-in-out infinite;
    }

    @keyframes heartbeat {
      0%, 100% { transform: scale(1); }
      25% { transform: scale(1.2); }
      50% { transform: scale(1); }
      75% { transform: scale(1.2); }
    }

    .footer-pattern {
      position: absolute;
      inset: 0;
      background: 
        repeating-linear-gradient(
          90deg,
          transparent,
          transparent 100px,
          var(--color-border) 100px,
          var(--color-border) 101px
        );
      opacity: 0.3;
      pointer-events: none;
    }

    /* ===== RESPONSIVE ===== */
    @media (max-width: 768px) {
      .nav {
        flex-direction: column;
        gap: 1rem;
        padding: 1rem;
      }

      .logo-tagline {
        display: none;
      }

      .nav-links {
        flex-wrap: wrap;
        justify-content: center;
      }

      .nav-divider {
        display: none;
      }

      .footer-content {
        padding: var(--space-lg);
      }

      .theme-toggle {
        bottom: 1rem;
        left: 1rem;
        width: 48px;
        height: 48px;
      }
    }
  `],
})
export class AppComponent {
  private platformId = inject(PLATFORM_ID);
  isDark = signal(true);

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      // Check for saved theme preference or system preference
      const savedTheme = localStorage.getItem('theme');
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

      if (savedTheme) {
        this.isDark.set(savedTheme === 'dark');
      } else {
        this.isDark.set(prefersDark);
      }

      this.applyTheme();
    }
  }

  toggleTheme(): void {
    this.isDark.update(v => !v);
    if (isPlatformBrowser(this.platformId)) {
      this.applyTheme();
      localStorage.setItem('theme', this.isDark() ? 'dark' : 'light');
    }
  }

  private applyTheme(): void {
    document.documentElement.setAttribute('data-theme', this.isDark() ? 'dark' : 'light');
  }
}
