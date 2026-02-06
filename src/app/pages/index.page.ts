import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ANALOG_FEATURES } from '../models/feature';

@Component({
  selector: 'home-page',
  standalone: true,
  imports: [RouterLink],
  template: `
    <!-- Hero Section -->
    <section class="hero">
      <div class="hero-badge animate-fade-in">
        <span class="badge-icon">🎉</span>
        <span>Version 2.0 Released!</span>
      </div>
      
      <h1 class="hero-title animate-fade-in delay-1">
        The <span class="gradient-text">Meta-Framework</span><br />
        for Angular
      </h1>
      
      <p class="hero-description animate-fade-in delay-2">
        Build faster, ship smarter with AnalogJS 2.0.<br />
        Powered by <strong>Vite</strong> and <strong>Nitro</strong> for the ultimate Angular experience.
      </p>
      
      <div class="hero-actions animate-fade-in delay-3">
        <a routerLink="/features" class="btn btn-primary">
          <span>Explore Features</span>
          <span class="btn-icon">→</span>
        </a>
        <a href="https://analogjs.org/docs" target="_blank" class="btn btn-secondary">
          <span>Documentation</span>
          <span class="btn-icon">↗</span>
        </a>
      </div>
      
      <div class="hero-stats animate-fade-in delay-4">
        <div class="stat">
          <span class="stat-value">3K+</span>
          <span class="stat-label">GitHub Stars</span>
        </div>
        <div class="stat-divider"></div>
        <div class="stat">
          <span class="stat-value">150+</span>
          <span class="stat-label">Contributors</span>
        </div>
        <div class="stat-divider"></div>
        <div class="stat">
          <span class="stat-value">1K+</span>
          <span class="stat-label">Discord Members</span>
        </div>
      </div>
    </section>
    
    <!-- What's New Section -->
    <section class="whats-new">
      <h2 class="section-title">
        <span class="gradient-text">What's New</span> in 2.0
      </h2>
      
      <div class="new-features-grid">
        @for (feature of newFeatures; track feature.id) {
          <div class="new-feature-card">
            <div class="feature-icon-wrapper">
              <span class="feature-icon">{{ feature.icon }}</span>
            </div>
            <h3>{{ feature.title }}</h3>
            <p>{{ feature.description }}</p>
            @if (feature.docsUrl) {
              <a [href]="feature.docsUrl" target="_blank" class="feature-link">
                Learn more →
              </a>
            }
          </div>
        }
      </div>
    </section>
    
    <!-- Code Demo Section -->
    <section class="code-demo">
      <h2 class="section-title">
        <span class="gradient-text">Content Resources</span> in Action
      </h2>
      <p class="section-subtitle">
        The new signal-based API for loading and displaying content
      </p>
      
      <div class="code-tabs">
        <button 
          class="code-tab" 
          [class.active]="activeTab() === 'list'"
          (click)="activeTab.set('list')"
        >
          contentFilesResource
        </button>
        <button 
          class="code-tab" 
          [class.active]="activeTab() === 'single'"
          (click)="activeTab.set('single')"
        >
          contentFileResource
        </button>
      </div>
      
      <div class="code-container">
        @if (activeTab() === 'list') {
          <pre><code>{{ contentFilesExample }}</code></pre>
        } @else {
          <pre><code>{{ contentFileExample }}</code></pre>
        }
      </div>
    </section>
    
    <!-- Features Grid Preview -->
    <section class="features-preview">
      <h2 class="section-title">
        Built for <span class="gradient-text">Modern Angular</span>
      </h2>
      
      <div class="features-grid">
        @for (feature of allFeatures.slice(0, 4); track feature.id) {
          <div class="feature-preview-card">
            <span class="preview-icon">{{ feature.icon }}</span>
            <h3>{{ feature.title }}</h3>
            <p>{{ feature.description }}</p>
          </div>
        }
      </div>
      
      <a routerLink="/features" class="btn btn-secondary see-all-btn">
        See All Features →
      </a>
    </section>
    
    <!-- CTA Section -->
    <section class="cta">
      <div class="cta-content">
        <h2>Ready to build with Analog?</h2>
        <p>Get started in seconds with our CLI tool</p>
        <div class="cta-code">
          <code>npx create-analog&#64;latest</code>
          <button class="copy-btn" (click)="copyCommand()">
            {{ copied() ? '✓' : '📋' }}
          </button>
        </div>
      </div>
    </section>
  `,
  styles: [`
    /* Hero Section */
    .hero {
      text-align: center;
      padding: 4rem 0 6rem;
    }
    
    .hero-badge {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.5rem 1rem;
      background: linear-gradient(135deg, rgba(129, 140, 248, 0.15), rgba(244, 114, 182, 0.15));
      border: 1px solid rgba(129, 140, 248, 0.3);
      border-radius: 50px;
      font-size: 0.9rem;
      font-weight: 500;
      color: var(--color-accent-primary);
      margin-bottom: 2rem;
    }
    
    .badge-icon {
      animation: bounce 1s infinite;
    }
    
    @keyframes bounce {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-4px); }
    }
    
    .hero-title {
      font-size: clamp(3rem, 8vw, 5rem);
      font-weight: 800;
      line-height: 1.1;
      margin-bottom: 1.5rem;
      letter-spacing: -0.03em;
    }
    
    .hero-description {
      font-size: 1.25rem;
      color: var(--color-text-secondary);
      max-width: 600px;
      margin: 0 auto 2.5rem;
      line-height: 1.7;
    }
    
    .hero-actions {
      display: flex;
      gap: 1rem;
      justify-content: center;
      flex-wrap: wrap;
      margin-bottom: 3rem;
    }
    
    .btn-icon {
      transition: transform 0.3s ease;
    }
    
    .btn:hover .btn-icon {
      transform: translateX(4px);
    }
    
    .hero-stats {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 2rem;
      flex-wrap: wrap;
    }
    
    .stat {
      text-align: center;
    }
    
    .stat-value {
      display: block;
      font-size: 2rem;
      font-weight: 700;
      background: var(--color-accent-gradient);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
    
    .stat-label {
      font-size: 0.9rem;
      color: var(--color-text-muted);
    }
    
    .stat-divider {
      width: 1px;
      height: 40px;
      background: rgba(255, 255, 255, 0.1);
    }
    
    /* What's New Section */
    .whats-new {
      padding: 4rem 0;
    }
    
    .section-title {
      font-size: 2.5rem;
      text-align: center;
      margin-bottom: 1rem;
    }
    
    .section-subtitle {
      text-align: center;
      color: var(--color-text-muted);
      margin-bottom: 3rem;
    }
    
    .new-features-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 1.5rem;
      margin-top: 3rem;
    }
    
    .new-feature-card {
      background: var(--color-bg-card);
      border: var(--border-subtle);
      border-radius: var(--radius-lg);
      padding: 2rem;
      transition: all 0.3s ease;
      position: relative;
      overflow: hidden;
    }
    
    .new-feature-card::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 3px;
      background: var(--color-accent-gradient);
      opacity: 0;
      transition: opacity 0.3s ease;
    }
    
    .new-feature-card:hover {
      transform: translateY(-4px);
      border-color: rgba(129, 140, 248, 0.3);
      box-shadow: 0 10px 40px rgba(129, 140, 248, 0.1);
    }
    
    .new-feature-card:hover::before {
      opacity: 1;
    }
    
    .feature-icon-wrapper {
      width: 50px;
      height: 50px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, rgba(129, 140, 248, 0.2), rgba(244, 114, 182, 0.2));
      border-radius: 12px;
      margin-bottom: 1rem;
    }
    
    .feature-icon {
      font-size: 1.5rem;
    }
    
    .new-feature-card h3 {
      font-size: 1.25rem;
      margin-bottom: 0.75rem;
    }
    
    .new-feature-card p {
      font-size: 0.95rem;
      color: var(--color-text-secondary);
      line-height: 1.6;
      margin-bottom: 1rem;
    }
    
    .feature-link {
      font-size: 0.9rem;
      font-weight: 500;
      color: var(--color-accent-primary);
      transition: color 0.3s ease;
    }
    
    .feature-link:hover {
      color: var(--color-accent-secondary);
    }
    
    /* Code Demo Section */
    .code-demo {
      padding: 4rem 0;
    }
    
    .code-tabs {
      display: flex;
      gap: 0.5rem;
      justify-content: center;
      margin-bottom: 1.5rem;
    }
    
    .code-tab {
      padding: 0.75rem 1.5rem;
      background: transparent;
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 8px;
      color: var(--color-text-secondary);
      font-family: 'JetBrains Mono', monospace;
      font-size: 0.9rem;
      cursor: pointer;
      transition: all 0.3s ease;
    }
    
    .code-tab:hover {
      border-color: rgba(129, 140, 248, 0.3);
      color: var(--color-text-primary);
    }
    
    .code-tab.active {
      background: rgba(129, 140, 248, 0.15);
      border-color: var(--color-accent-primary);
      color: var(--color-accent-primary);
    }
    
    .code-container {
      background: rgba(0, 0, 0, 0.4);
      border: var(--border-subtle);
      border-radius: var(--radius-lg);
      padding: 1.5rem;
      overflow-x: auto;
    }
    
    .code-container pre {
      margin: 0;
      background: none;
      border: none;
      padding: 0;
    }
    
    .code-container code {
      font-size: 0.9rem;
      line-height: 1.6;
      color: var(--color-text-secondary);
    }
    
    /* Features Preview */
    .features-preview {
      padding: 4rem 0;
    }
    
    .features-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
      gap: 1.5rem;
      margin: 3rem 0;
    }
    
    .feature-preview-card {
      background: var(--color-bg-card);
      border: var(--border-subtle);
      border-radius: var(--radius-lg);
      padding: 1.5rem;
      transition: all 0.3s ease;
    }
    
    .feature-preview-card:hover {
      background: var(--color-bg-card-hover);
      transform: translateY(-2px);
    }
    
    .preview-icon {
      font-size: 2rem;
      display: block;
      margin-bottom: 1rem;
    }
    
    .feature-preview-card h3 {
      font-size: 1.1rem;
      margin-bottom: 0.5rem;
    }
    
    .feature-preview-card p {
      font-size: 0.9rem;
      color: var(--color-text-muted);
      line-height: 1.5;
    }
    
    .see-all-btn {
      display: block;
      width: fit-content;
      margin: 0 auto;
    }
    
    /* CTA Section */
    .cta {
      padding: 4rem 0;
    }
    
    .cta-content {
      text-align: center;
      background: linear-gradient(135deg, rgba(129, 140, 248, 0.1), rgba(244, 114, 182, 0.1));
      border: 1px solid rgba(129, 140, 248, 0.2);
      border-radius: var(--radius-xl);
      padding: 3rem;
    }
    
    .cta h2 {
      font-size: 2rem;
      margin-bottom: 0.5rem;
    }
    
    .cta p {
      color: var(--color-text-secondary);
      margin-bottom: 1.5rem;
    }
    
    .cta-code {
      display: inline-flex;
      align-items: center;
      gap: 1rem;
      background: rgba(0, 0, 0, 0.4);
      border: var(--border-subtle);
      border-radius: 8px;
      padding: 0.75rem 1rem;
    }
    
    .cta-code code {
      font-family: 'JetBrains Mono', monospace;
      font-size: 1rem;
      color: var(--color-accent-primary);
      background: none;
      padding: 0;
    }
    
    .copy-btn {
      background: none;
      border: none;
      font-size: 1rem;
      cursor: pointer;
      padding: 0.25rem;
      transition: transform 0.2s ease;
    }
    
    .copy-btn:hover {
      transform: scale(1.1);
    }
    
    @media (max-width: 768px) {
      .hero {
        padding: 2rem 0 4rem;
      }
      
      .hero-title {
        font-size: 2.5rem;
      }
      
      .hero-description {
        font-size: 1.1rem;
      }
      
      .hero-stats {
        gap: 1rem;
      }
      
      .stat-divider {
        display: none;
      }
      
      .code-tabs {
        flex-direction: column;
        align-items: center;
      }
      
      .code-tab {
        width: 100%;
        max-width: 280px;
      }
    }
  `],
})
export default class HomePageComponent {
  readonly allFeatures = ANALOG_FEATURES;
  readonly newFeatures = ANALOG_FEATURES.filter(f => f.isNew);
  readonly activeTab = signal<'list' | 'single'>('list');
  readonly copied = signal(false);

  readonly contentFilesExample = `import { Component } from '@angular/core';
import { contentFilesResource } from '@analogjs/content/resources';
import { PostsComponent } from '../../components/posts';
import { Post } from '../../models/post';

@Component({
  selector: 'blog-posts',
  imports: [PostsComponent],
  template: \`
    @defer(hydrate on hover) {
      <posts [posts]="postsResource.value()"></posts>
    }
  \`
})
export default class Blog {
  readonly postsResource = contentFilesResource<Post>();
}`;

  readonly contentFileExample = `import { Component } from '@angular/core';
import { MarkdownComponent } from '@analogjs/content';
import { contentFileResource } from '@analogjs/content/resources';
import { Post } from '../../models/post';

@Component({
  selector: 'post',
  imports: [MarkdownComponent],
  template: \`
    @let post = postResource.value();
    @if (post) {
      <h2>{{ post.attributes.title }}</h2>
      <analog-markdown [content]="post.content">
      </analog-markdown>
    }
  \`
})
export default class BlogPost {
  readonly postResource = contentFileResource<Post>();
}`;

  copyCommand() {
    navigator.clipboard.writeText('npx create-analog@latest');
    this.copied.set(true);
    setTimeout(() => this.copied.set(false), 2000);
  }
}
