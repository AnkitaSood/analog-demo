import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface BlogPost {
    slug: string;
    title: string;
    description: string;
    publishedDate: string;
    author: string;
    tags: string[];
    readTime: string;
}

@Component({
    selector: 'blog-page',
    standalone: true,
    imports: [RouterLink],
    template: `
    <section class="blog-page">
      <header class="page-header">
        <h1 class="page-title animate-fade-in">
          <span class="gradient-text">Blog</span>
        </h1>
        <p class="page-subtitle animate-fade-in delay-1">
          Built with AnalogJS 2.0 Content Resources - showcasing markdown support and file-based content
        </p>
        
        <div class="content-resource-demo animate-fade-in delay-2">
          <div class="demo-badge">
            <span>📜</span> Content Resources Demo
          </div>
          <p class="demo-text">
            This blog demonstrates the new <code>contentFilesResource</code> and <code>contentFileResource</code> 
            APIs from AnalogJS 2.0, providing signal-based content loading.
          </p>
        </div>
      </header>
      
      <!-- Blog Posts Grid -->
      <div class="posts-grid">
        @for (post of posts; track post.slug; let i = $index) {
          <article class="post-card animate-fade-in" [style.animation-delay]="(i * 100) + 'ms'">
            <div class="post-meta">
              <time class="post-date">{{ post.publishedDate }}</time>
              <span class="post-read-time">{{ post.readTime }}</span>
            </div>
            
            <h2 class="post-title">
              <a [routerLink]="['/blog', post.slug]">{{ post.title }}</a>
            </h2>
            
            <p class="post-description">{{ post.description }}</p>
            
            <div class="post-tags">
              @for (tag of post.tags; track tag) {
                <span class="tag">{{ tag }}</span>
              }
            </div>
            
            <div class="post-footer">
              <span class="post-author">By {{ post.author }}</span>
              <a [routerLink]="['/blog', post.slug]" class="read-more">
                Read more →
              </a>
            </div>
          </article>
        }
      </div>
      
      <!-- Content Resources Code Example -->
      <section class="code-example-section">
        <h2 class="section-title">
          How It's <span class="gradient-text">Built</span>
        </h2>
        
        <div class="code-tabs">
          <div class="code-tab-header">
            <span class="file-icon">📄</span>
            <span>blog.page.ts</span>
          </div>
          <pre class="code-block"><code>{{ blogPageCode }}</code></pre>
        </div>
        
        <div class="code-tabs">
          <div class="code-tab-header">
            <span class="file-icon">📝</span>
            <span>content/posts/example.md</span>
          </div>
          <pre class="code-block"><code>{{ markdownExample }}</code></pre>
        </div>
      </section>
    </section>
  `,
    styles: [`
    .blog-page {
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
      font-size: 1.1rem;
      color: var(--color-text-secondary);
      max-width: 700px;
      margin: 0 auto 2rem;
    }
    
    .content-resource-demo {
      max-width: 600px;
      margin: 0 auto;
      padding: 1.5rem;
      background: linear-gradient(135deg, rgba(129, 140, 248, 0.1), rgba(244, 114, 182, 0.1));
      border: 1px solid rgba(129, 140, 248, 0.2);
      border-radius: var(--radius-lg);
    }
    
    .demo-badge {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.4rem 1rem;
      background: rgba(129, 140, 248, 0.2);
      border-radius: var(--radius-full);
      font-size: 0.9rem;
      font-weight: 600;
      color: var(--color-accent-primary);
      margin-bottom: 1rem;
    }
    
    .demo-text {
      font-size: 0.95rem;
      color: var(--color-text-secondary);
      line-height: 1.6;
      margin: 0;
    }
    
    .demo-text code {
      background: rgba(129, 140, 248, 0.1);
      padding: 0.2em 0.4em;
      border-radius: 4px;
      font-size: 0.85em;
    }
    
    /* Posts Grid */
    .posts-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(340px, 1fr));
      gap: 2rem;
      margin-bottom: 4rem;
    }
    
    .post-card {
      background: var(--color-bg-card);
      border: var(--border-subtle);
      border-radius: var(--radius-xl);
      padding: 2rem;
      transition: all 0.3s ease;
      display: flex;
      flex-direction: column;
    }
    
    .post-card:hover {
      background: var(--color-bg-card-hover);
      border-color: rgba(129, 140, 248, 0.2);
      transform: translateY(-4px);
      box-shadow: var(--shadow-glow);
    }
    
    .post-meta {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1rem;
    }
    
    .post-date {
      font-size: 0.9rem;
      color: var(--color-text-muted);
    }
    
    .post-read-time {
      font-size: 0.85rem;
      color: var(--color-accent-primary);
      background: rgba(129, 140, 248, 0.1);
      padding: 0.25rem 0.75rem;
      border-radius: var(--radius-full);
    }
    
    .post-title {
      font-size: 1.5rem;
      margin-bottom: 1rem;
      line-height: 1.3;
    }
    
    .post-title a {
      color: var(--color-text-primary);
      text-decoration: none;
      transition: color 0.3s ease;
    }
    
    .post-title a:hover {
      color: var(--color-accent-primary);
    }
    
    .post-description {
      font-size: 1rem;
      color: var(--color-text-secondary);
      line-height: 1.6;
      margin-bottom: 1.5rem;
      flex: 1;
    }
    
    .post-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      margin-bottom: 1.5rem;
    }
    
    .post-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-top: 1rem;
      border-top: var(--border-subtle);
    }
    
    .post-author {
      font-size: 0.9rem;
      color: var(--color-text-muted);
    }
    
    .read-more {
      font-weight: 500;
      color: var(--color-accent-primary);
      transition: color 0.3s ease;
    }
    
    .read-more:hover {
      color: var(--color-accent-secondary);
    }
    
    /* Code Example Section */
    .code-example-section {
      padding: 3rem 0;
    }
    
    .section-title {
      font-size: 2rem;
      text-align: center;
      margin-bottom: 2rem;
    }
    
    .code-tabs {
      margin-bottom: 1.5rem;
    }
    
    .code-tab-header {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.75rem 1rem;
      background: rgba(129, 140, 248, 0.1);
      border: 1px solid rgba(129, 140, 248, 0.2);
      border-bottom: none;
      border-radius: var(--radius-md) var(--radius-md) 0 0;
      font-size: 0.9rem;
      font-family: 'JetBrains Mono', monospace;
      color: var(--color-text-secondary);
    }
    
    .file-icon {
      font-size: 1rem;
    }
    
    .code-block {
      background: rgba(0, 0, 0, 0.4);
      border: var(--border-subtle);
      border-radius: 0 0 var(--radius-md) var(--radius-md);
      padding: 1.5rem;
      overflow-x: auto;
      margin: 0;
    }
    
    .code-block code {
      font-size: 0.85rem;
      line-height: 1.6;
      color: var(--color-text-secondary);
    }
    
    @media (max-width: 768px) {
      .posts-grid {
        grid-template-columns: 1fr;
      }
      
      .post-footer {
        flex-direction: column;
        gap: 1rem;
        align-items: flex-start;
      }
    }
  `],
})
export default class BlogPageComponent {
    readonly posts: BlogPost[] = [
        {
            slug: 'announcing-analogjs-2',
            title: 'Announcing AnalogJS 2.0 ⚡️',
            description: 'We\'re excited to announce the 2.0 release of AnalogJS! This release includes many features that help developers ship websites and applications faster with Angular.',
            publishedDate: 'January 15, 2025',
            author: 'Brandon Roberts',
            tags: ['Release', 'Angular', 'Vite'],
            readTime: '5 min read'
        },
        {
            slug: 'content-resources-guide',
            title: 'Guide to Content Resources',
            description: 'Learn how to use the new signal-based contentFilesResource and contentFileResource APIs for loading and displaying markdown content.',
            publishedDate: 'January 12, 2025',
            author: 'Analog Team',
            tags: ['Tutorial', 'Content', 'Signals'],
            readTime: '8 min read'
        },
        {
            slug: 'vitest-angular-testing',
            title: 'Angular Testing with Vitest',
            description: 'Discover how AnalogJS brings comprehensive Vitest support to Angular projects with browser mode, component testing, and Storybook integration.',
            publishedDate: 'January 8, 2025',
            author: 'Robin Goetz',
            tags: ['Testing', 'Vitest', 'Tutorial'],
            readTime: '10 min read'
        },
        {
            slug: 'file-based-routing-deep-dive',
            title: 'File-Based Routing Deep Dive',
            description: 'Everything you need to know about file-based routing in AnalogJS - from basic routes to dynamic parameters and layouts.',
            publishedDate: 'January 5, 2025',
            author: 'Luis Castro',
            tags: ['Routing', 'Tutorial', 'Angular'],
            readTime: '7 min read'
        }
    ];

    readonly blogPageCode = `import { Component } from '@angular/core';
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
export default class BlogPage {
  // Signal-based content resource
  readonly postsResource = contentFilesResource<Post>();
}`;

    readonly markdownExample = `---
title: My Amazing Blog Post
slug: my-amazing-post
description: A fascinating article about AnalogJS
publishedDate: 2025-01-15
author: Your Name
tags:
  - Angular
  - AnalogJS
  - Tutorial
---

# Welcome to My Blog Post

This is **markdown** content that gets automatically
parsed and rendered by AnalogJS.

## Features
- Syntax highlighting with Prism
- Frontmatter support
- Signal-based loading

\`\`\`typescript
const greeting = 'Hello, Analog!';
console.log(greeting);
\`\`\``;
}
