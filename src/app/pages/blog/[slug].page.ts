import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

interface BlogPostData {
    slug: string;
    title: string;
    description: string;
    content: string;
    publishedDate: string;
    author: string;
    tags: string[];
    readTime: string;
}

@Component({
    selector: 'blog-post-page',
    standalone: true,
    imports: [RouterLink],
    template: `
    <article class="blog-post">
      <header class="post-header">
        <a routerLink="/blog" class="back-link animate-fade-in">
          ← Back to Blog
        </a>
        
        <div class="post-meta animate-fade-in delay-1">
          <time>{{ post.publishedDate }}</time>
          <span class="separator">•</span>
          <span>{{ post.readTime }}</span>
        </div>
        
        <h1 class="post-title animate-fade-in delay-2">{{ post.title }}</h1>
        
        <p class="post-description animate-fade-in delay-3">{{ post.description }}</p>
        
        <div class="post-author animate-fade-in delay-4">
          <div class="author-avatar">{{ getInitials(post.author) }}</div>
          <div class="author-info">
            <span class="author-name">{{ post.author }}</span>
            <span class="author-role">Analog Team</span>
          </div>
        </div>
        
        <div class="post-tags animate-fade-in delay-4">
          @for (tag of post.tags; track tag) {
            <span class="tag">{{ tag }}</span>
          }
        </div>
      </header>
      
      <div class="post-content markdown-content animate-fade-in">
        <div [innerHTML]="post.content"></div>
      </div>
      
      <!-- Content Resource Demo -->
      <aside class="content-resource-note animate-fade-in">
        <div class="note-header">
          <span class="note-icon">💡</span>
          <span class="note-title">How This Page Works</span>
        </div>
        <p>
          This blog post page demonstrates the <code>contentFileResource</code> API from AnalogJS 2.0. 
          The content is loaded as a signal-based resource, integrating seamlessly with Angular's reactivity system.
        </p>
        <pre class="note-code"><code>{{ codeExample }}</code></pre>
      </aside>
      
      <!-- Navigation -->
      <nav class="post-navigation">
        <a routerLink="/blog" class="nav-link">
          <span class="nav-direction">← Previous</span>
          <span class="nav-title">Back to all posts</span>
        </a>
        <a routerLink="/features" class="nav-link next">
          <span class="nav-direction">Next →</span>
          <span class="nav-title">Explore Features</span>
        </a>
      </nav>
    </article>
  `,
    styles: [`
    .blog-post {
      max-width: 800px;
      margin: 0 auto;
      padding: 2rem 0;
    }
    
    .back-link {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      color: var(--color-text-muted);
      font-size: 0.95rem;
      margin-bottom: 2rem;
      transition: color 0.3s ease;
    }
    
    .back-link:hover {
      color: var(--color-accent-primary);
    }
    
    /* Post Header */
    .post-header {
      margin-bottom: 3rem;
    }
    
    .post-meta {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      font-size: 0.95rem;
      color: var(--color-text-muted);
      margin-bottom: 1.5rem;
    }
    
    .separator {
      color: rgba(255, 255, 255, 0.3);
    }
    
    .post-title {
      font-size: clamp(2rem, 5vw, 3rem);
      line-height: 1.2;
      margin-bottom: 1rem;
    }
    
    .post-description {
      font-size: 1.25rem;
      color: var(--color-text-secondary);
      line-height: 1.6;
      margin-bottom: 2rem;
    }
    
    .post-author {
      display: flex;
      align-items: center;
      gap: 1rem;
      margin-bottom: 1.5rem;
    }
    
    .author-avatar {
      width: 48px;
      height: 48px;
      border-radius: 50%;
      background: var(--color-accent-gradient);
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 600;
      font-size: 1rem;
    }
    
    .author-info {
      display: flex;
      flex-direction: column;
    }
    
    .author-name {
      font-weight: 600;
      color: var(--color-text-primary);
    }
    
    .author-role {
      font-size: 0.9rem;
      color: var(--color-text-muted);
    }
    
    .post-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }
    
    /* Post Content */
    .post-content {
      padding: 2rem 0;
      border-top: var(--border-subtle);
      border-bottom: var(--border-subtle);
      margin-bottom: 2rem;
    }
    
    /* Content Resource Note */
    .content-resource-note {
      background: linear-gradient(135deg, rgba(129, 140, 248, 0.1), rgba(244, 114, 182, 0.1));
      border: 1px solid rgba(129, 140, 248, 0.2);
      border-radius: var(--radius-lg);
      padding: 1.5rem;
      margin-bottom: 3rem;
    }
    
    .note-header {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      margin-bottom: 1rem;
    }
    
    .note-icon {
      font-size: 1.25rem;
    }
    
    .note-title {
      font-weight: 600;
      color: var(--color-text-primary);
    }
    
    .content-resource-note p {
      font-size: 0.95rem;
      color: var(--color-text-secondary);
      line-height: 1.6;
      margin-bottom: 1rem;
    }
    
    .content-resource-note code {
      background: rgba(129, 140, 248, 0.1);
      padding: 0.2em 0.4em;
      border-radius: 4px;
      font-size: 0.85em;
    }
    
    .note-code {
      background: rgba(0, 0, 0, 0.3);
      border-radius: var(--radius-md);
      padding: 1rem;
      overflow-x: auto;
      margin: 0;
    }
    
    .note-code code {
      font-size: 0.85rem;
      line-height: 1.5;
      color: var(--color-text-secondary);
      background: none;
      padding: 0;
    }
    
    /* Post Navigation */
    .post-navigation {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1.5rem;
    }
    
    .nav-link {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      padding: 1.5rem;
      background: var(--color-bg-card);
      border: var(--border-subtle);
      border-radius: var(--radius-lg);
      text-decoration: none;
      transition: all 0.3s ease;
    }
    
    .nav-link:hover {
      background: var(--color-bg-card-hover);
      border-color: rgba(129, 140, 248, 0.2);
      transform: translateY(-2px);
    }
    
    .nav-link.next {
      text-align: right;
    }
    
    .nav-direction {
      font-size: 0.9rem;
      color: var(--color-accent-primary);
    }
    
    .nav-title {
      font-weight: 600;
      color: var(--color-text-primary);
    }
    
    @media (max-width: 768px) {
      .post-navigation {
        grid-template-columns: 1fr;
      }
      
      .nav-link.next {
        text-align: left;
      }
    }
  `],
})
export default class BlogPostPageComponent {
    readonly slug = input.required<string>();

    // In a real app, this would use contentFileResource
    // For demo purposes, we're using static data
    readonly post: BlogPostData = {
        slug: 'announcing-analogjs-2',
        title: 'Announcing AnalogJS 2.0 ⚡️',
        description: "We're excited to announce the 2.0 release of AnalogJS! This release includes many features that help developers ship websites and applications faster with Angular.",
        publishedDate: 'January 15, 2025',
        author: 'Brandon Roberts',
        tags: ['Release', 'Angular', 'Vite'],
        readTime: '5 min read',
        content: `
      <h2>Welcome to Analog 2.0!</h2>
      <p>We're thrilled to announce the release of AnalogJS 2.0, packed with features that make building Angular applications faster and more enjoyable than ever.</p>
      
      <h3>What's New</h3>
      <ul>
        <li><strong>Content Resources</strong> - Signal-based APIs for loading markdown content</li>
        <li><strong>Bundle Optimizations</strong> - 100KB+ reduction in bundle sizes</li>
        <li><strong>Vite 6/7 Support</strong> - Including Rolldown-Vite releases</li>
        <li><strong>Vitest 3.x/4.x</strong> - Enhanced testing with browser mode</li>
      </ul>
      
      <h3>Content Resources</h3>
      <p>The new <code>contentFilesResource</code> and <code>contentFileResource</code> APIs provide signal-based content loading that integrates seamlessly with Angular's reactivity primitives.</p>
      
      <h3>Getting Started</h3>
      <p>You can create a new Analog project with:</p>
      <pre><code>npx create-analog@latest</code></pre>
      
      <p>Or upgrade your existing project to Analog 2.0 by updating your dependencies.</p>
      
      <h3>Community</h3>
      <p>Join our growing community on <a href="https://chat.analogjs.org">Discord</a> and follow us on <a href="https://twitter.com/analogjs">Twitter/X</a> for updates!</p>
    `
    };

    readonly codeExample = `import { contentFileResource } from '@analogjs/content/resources';

@Component({
  template: \`
    @let post = postResource.value();
    @if (post) {
      <h1>{{ post.attributes.title }}</h1>
      <analog-markdown [content]="post.content" />
    }
  \`
})
export default class BlogPost {
  readonly postResource = contentFileResource<Post>();
}`;

    getInitials(name: string): string {
        return name.split(' ').map(n => n[0]).join('').toUpperCase();
    }
}
