import { Component, signal } from '@angular/core';
import { ANALOG_FEATURES, Feature } from '../models/feature';

@Component({
  selector: 'features-page',
  standalone: true,
  template: `
    <section class="features-page">
      <header class="page-header">
        <h1 class="page-title animate-fade-in">
          <span class="gradient-text">Features</span> of AnalogJS 2.0
        </h1>
        <p class="page-subtitle animate-fade-in delay-1">
          Discover the powerful features that make Analog the ultimate Angular meta-framework
        </p>
      </header>
      
      <!-- Filter Tabs -->
      <div class="filter-tabs animate-fade-in delay-2">
        <button 
          class="filter-tab" 
          [class.active]="filter() === 'all'"
          (click)="filter.set('all')"
        >
          All Features
        </button>
        <button 
          class="filter-tab" 
          [class.active]="filter() === 'new'"
          (click)="filter.set('new')"
        >
          <span class="new-badge">NEW</span>
          What's New in 2.0
        </button>
      </div>
      
      <!-- Features List -->
      <div class="features-list">
        @for (feature of filteredFeatures(); track feature.id; let i = $index) {
          <article class="feature-card animate-fade-in" [style.animation-delay]="(i * 100) + 'ms'">
            <div class="feature-header">
              <div class="feature-icon-large">{{ feature.icon }}</div>
              <div class="feature-meta">
                <h2>{{ feature.title }}</h2>
                @if (feature.isNew) {
                  <span class="tag">New in 2.0</span>
                }
              </div>
            </div>
            
            <p class="feature-description">{{ feature.description }}</p>
            
            @if (feature.codeExample) {
              <div class="code-section">
                <div class="code-header">
                  <span class="code-label">Example</span>
                  <button class="copy-code-btn" (click)="copyCode(feature.codeExample!)">
                    {{ copiedId() === feature.id ? '✓ Copied' : '📋 Copy' }}
                  </button>
                </div>
                <pre class="code-block"><code>{{ feature.codeExample }}</code></pre>
              </div>
            }
            
            @if (feature.docsUrl) {
              <a [href]="feature.docsUrl" target="_blank" class="docs-link">
                <span>View Documentation</span>
                <span class="link-icon">↗</span>
              </a>
            }
          </article>
        }
      </div>
      
      <!-- Comparison Table -->
      <section class="comparison-section">
        <h2 class="section-title">
          Vitest Support: <span class="gradient-text">Analog vs Angular CLI</span>
        </h2>
        <p class="section-subtitle">
          Both solutions support Vitest, but with different feature sets
        </p>
        
        <div class="comparison-table-wrapper">
          <table class="comparison-table">
            <thead>
              <tr>
                <th>Feature</th>
                <th>AnalogJS</th>
                <th>Angular CLI</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Zone.js Testing</td>
                <td><span class="check">✓</span></td>
                <td><span class="check">✓</span></td>
              </tr>
              <tr>
                <td>Zoneless Testing</td>
                <td><span class="check">✓</span></td>
                <td><span class="check">✓</span></td>
              </tr>
              <tr>
                <td>Browser Mode</td>
                <td><span class="check">✓</span></td>
                <td><span class="cross">✗</span></td>
              </tr>
              <tr>
                <td>VS Code Extension</td>
                <td><span class="check">✓</span></td>
                <td><span class="check">✓</span></td>
              </tr>
              <tr>
                <td>Component Testing</td>
                <td><span class="check">✓</span></td>
                <td><span class="cross">✗</span></td>
              </tr>
              <tr>
                <td>Existing Projects</td>
                <td><span class="check">✓</span></td>
                <td><span class="cross">✗</span></td>
              </tr>
              <tr>
                <td>Storybook Integration</td>
                <td><span class="check">✓</span></td>
                <td><span class="cross">✗</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      
      <!-- Ecosystem Section -->
      <section class="ecosystem-section">
        <h2 class="section-title">
          <span class="gradient-text">Ecosystem</span> Compatibility
        </h2>
        
        <div class="ecosystem-grid">
          <div class="ecosystem-card">
            <span class="eco-icon">⚡</span>
            <h3>Vite 6.x & 7.x</h3>
            <p>Including Rolldown-Vite releases</p>
          </div>
          <div class="ecosystem-card">
            <span class="eco-icon">🧪</span>
            <h3>Vitest 3.x & 4.x</h3>
            <p>Full testing framework support</p>
          </div>
          <div class="ecosystem-card">
            <span class="eco-icon">🔷</span>
            <h3>Angular v17-v21</h3>
            <p>Latest Angular versions supported</p>
          </div>
          <div class="ecosystem-card">
            <span class="eco-icon">📐</span>
            <h3>Nx 22.x</h3>
            <p>Monorepo workspace support</p>
          </div>
          <div class="ecosystem-card">
            <span class="eco-icon">📖</span>
            <h3>Storybook 10.x</h3>
            <p>Component documentation & testing</p>
          </div>
          <div class="ecosystem-card">
            <span class="eco-icon">🚀</span>
            <h3>Astro 5.x</h3>
            <p>Islands architecture support</p>
          </div>
        </div>
      </section>
    </section>
  `,
  styles: [`
    .features-page {
      padding: 2rem 0;
    }
    
    .page-header {
      text-align: center;
      margin-bottom: 3rem;
    }
    
    .page-title {
      font-size: clamp(2.5rem, 5vw, 3.5rem);
      margin-bottom: 1rem;
    }
    
    .page-subtitle {
      font-size: 1.2rem;
      color: var(--color-text-secondary);
      max-width: 600px;
      margin: 0 auto;
    }
    
    /* Filter Tabs */
    .filter-tabs {
      display: flex;
      justify-content: center;
      gap: 1rem;
      margin-bottom: 3rem;
    }
    
    .filter-tab {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.75rem 1.5rem;
      background: var(--color-bg-card);
      border: var(--border-subtle);
      border-radius: var(--radius-full);
      color: var(--color-text-secondary);
      font-size: 0.95rem;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.3s ease;
    }
    
    .filter-tab:hover {
      background: var(--color-bg-card-hover);
      color: var(--color-text-primary);
    }
    
    .filter-tab.active {
      background: var(--color-accent-gradient);
      border-color: transparent;
      color: white;
    }
    
    .new-badge {
      font-size: 0.7rem;
      font-weight: 700;
      padding: 0.2rem 0.5rem;
      background: rgba(255, 255, 255, 0.2);
      border-radius: 4px;
    }
    
    .filter-tab.active .new-badge {
      background: rgba(255, 255, 255, 0.3);
    }
    
    /* Features List */
    .features-list {
      display: flex;
      flex-direction: column;
      gap: 2rem;
      margin-bottom: 4rem;
    }
    
    .feature-card {
      background: var(--color-bg-card);
      border: var(--border-subtle);
      border-radius: var(--radius-xl);
      padding: 2rem;
      transition: all 0.3s ease;
    }
    
    .feature-card:hover {
      background: var(--color-bg-card-hover);
      border-color: rgba(129, 140, 248, 0.2);
      box-shadow: var(--shadow-glow);
    }
    
    .feature-header {
      display: flex;
      align-items: flex-start;
      gap: 1.5rem;
      margin-bottom: 1.5rem;
    }
    
    .feature-icon-large {
      width: 64px;
      height: 64px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, rgba(129, 140, 248, 0.2), rgba(244, 114, 182, 0.2));
      border-radius: 16px;
      font-size: 2rem;
      flex-shrink: 0;
    }
    
    .feature-meta h2 {
      font-size: 1.5rem;
      margin-bottom: 0.5rem;
    }
    
    .feature-description {
      font-size: 1.1rem;
      line-height: 1.7;
      color: var(--color-text-secondary);
      margin-bottom: 1.5rem;
    }
    
    /* Code Section */
    .code-section {
      margin-bottom: 1.5rem;
    }
    
    .code-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 0.5rem;
    }
    
    .code-label {
      font-size: 0.85rem;
      color: var(--color-text-muted);
      font-weight: 500;
    }
    
    .copy-code-btn {
      padding: 0.4rem 0.8rem;
      background: rgba(129, 140, 248, 0.1);
      border: 1px solid rgba(129, 140, 248, 0.2);
      border-radius: 6px;
      color: var(--color-accent-primary);
      font-size: 0.8rem;
      cursor: pointer;
      transition: all 0.2s ease;
    }
    
    .copy-code-btn:hover {
      background: rgba(129, 140, 248, 0.2);
    }
    
    .code-block {
      background: rgba(0, 0, 0, 0.4);
      border: var(--border-subtle);
      border-radius: var(--radius-md);
      padding: 1.5rem;
      overflow-x: auto;
      margin: 0;
    }
    
    .code-block code {
      font-size: 0.85rem;
      line-height: 1.6;
      color: var(--color-text-secondary);
    }
    
    .docs-link {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      color: var(--color-accent-primary);
      font-weight: 500;
      transition: all 0.3s ease;
    }
    
    .docs-link:hover {
      color: var(--color-accent-secondary);
    }
    
    .link-icon {
      transition: transform 0.3s ease;
    }
    
    .docs-link:hover .link-icon {
      transform: translate(2px, -2px);
    }
    
    /* Comparison Section */
    .comparison-section {
      padding: 3rem 0;
      margin-bottom: 2rem;
    }
    
    .section-title {
      font-size: 2rem;
      text-align: center;
      margin-bottom: 0.5rem;
    }
    
    .section-subtitle {
      text-align: center;
      color: var(--color-text-muted);
      margin-bottom: 2rem;
    }
    
    .comparison-table-wrapper {
      overflow-x: auto;
    }
    
    .comparison-table {
      width: 100%;
      max-width: 700px;
      margin: 0 auto;
      border-collapse: collapse;
      background: var(--color-bg-card);
      border-radius: var(--radius-lg);
      overflow: hidden;
    }
    
    .comparison-table th,
    .comparison-table td {
      padding: 1rem 1.5rem;
      text-align: center;
      border-bottom: var(--border-subtle);
    }
    
    .comparison-table th {
      background: rgba(129, 140, 248, 0.1);
      font-weight: 600;
      color: var(--color-text-primary);
    }
    
    .comparison-table th:first-child,
    .comparison-table td:first-child {
      text-align: left;
    }
    
    .comparison-table tr:last-child td {
      border-bottom: none;
    }
    
    .comparison-table tr:hover td {
      background: rgba(255, 255, 255, 0.02);
    }
    
    .check {
      color: var(--color-success);
      font-size: 1.2rem;
    }
    
    .cross {
      color: var(--color-text-muted);
      font-size: 1.2rem;
    }
    
    /* Ecosystem Section */
    .ecosystem-section {
      padding: 2rem 0;
    }
    
    .ecosystem-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 1.5rem;
      margin-top: 2rem;
    }
    
    .ecosystem-card {
      background: var(--color-bg-card);
      border: var(--border-subtle);
      border-radius: var(--radius-lg);
      padding: 1.5rem;
      text-align: center;
      transition: all 0.3s ease;
    }
    
    .ecosystem-card:hover {
      background: var(--color-bg-card-hover);
      transform: translateY(-4px);
      box-shadow: var(--shadow-sm);
    }
    
    .eco-icon {
      font-size: 2.5rem;
      display: block;
      margin-bottom: 1rem;
    }
    
    .ecosystem-card h3 {
      font-size: 1.1rem;
      margin-bottom: 0.5rem;
    }
    
    .ecosystem-card p {
      font-size: 0.9rem;
      color: var(--color-text-muted);
    }
    
    @media (max-width: 768px) {
      .filter-tabs {
        flex-direction: column;
        align-items: center;
      }
      
      .filter-tab {
        width: 100%;
        max-width: 280px;
        justify-content: center;
      }
      
      .feature-header {
        flex-direction: column;
        align-items: center;
        text-align: center;
      }
      
      .feature-meta {
        text-align: center;
      }
    }
  `],
})
export default class FeaturesPageComponent {
  readonly allFeatures = ANALOG_FEATURES;
  readonly filter = signal<'all' | 'new'>('all');
  readonly copiedId = signal<string | null>(null);

  filteredFeatures = () => {
    if (this.filter() === 'new') {
      return this.allFeatures.filter(f => f.isNew);
    }
    return this.allFeatures;
  };

  copyCode(code: string) {
    navigator.clipboard.writeText(code);
    const feature = this.allFeatures.find(f => f.codeExample === code);
    if (feature) {
      this.copiedId.set(feature.id);
      setTimeout(() => this.copiedId.set(null), 2000);
    }
  }
}
