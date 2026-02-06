/**
 * Feature interface for showcasing AnalogJS 2.0 features
 */
export interface Feature {
    id: string;
    title: string;
    description: string;
    icon: string;
    codeExample?: string;
    isNew?: boolean;
    docsUrl?: string;
}

export const ANALOG_FEATURES: Feature[] = [
    {
        id: 'content-resources',
        title: 'Content Resources',
        description: 'New in v2.0! Signal-based content resources (contentFilesResource and contentFileResource) that integrate with Angular\'s latest reactivity primitives for displaying markdown content.',
        icon: '📜',
        isNew: true,
        docsUrl: 'https://analogjs.org/docs/features/routing/content',
        codeExample: `import { contentFilesResource } from '@analogjs/content/resources';

@Component({
  template: \`
    @defer(hydrate on hover) {
      <posts [posts]="postsResource.value()"></posts>
    }
  \`
})
export default class Blog {
  readonly postsResource = contentFilesResource<Post>();
}`
    },
    {
        id: 'file-routing',
        title: 'File-Based Routing',
        description: 'Define routes using the filesystem. Simply create files in your pages directory and they automatically become routes - no manual configuration needed.',
        icon: '📁',
        docsUrl: 'https://analogjs.org/docs/features/routing/overview',
        codeExample: `// File: src/app/pages/blog/[slug].page.ts
// Route: /blog/:slug

export default class BlogPost {
  // Dynamic route parameter 'slug' is automatically available
}`
    },
    {
        id: 'markdown-support',
        title: 'Markdown Pages & Blogs',
        description: 'Write content in markdown with frontmatter support. Perfect for documentation, blogs, and content-heavy sites with syntax highlighting.',
        icon: '📝',
        docsUrl: 'https://analogjs.org/docs/features/routing/content',
        codeExample: `---
title: My Blog Post
publishedDate: 2024-01-15
---

# Welcome to my blog!

This is **markdown** content with syntax highlighting.`
    },
    {
        id: 'api-routes',
        title: 'API/Server Routes',
        description: 'Create backend API endpoints with file-based routing. Build full-stack applications with a unified codebase.',
        icon: '🔌',
        docsUrl: 'https://analogjs.org/docs/features/api/overview',
        codeExample: `// File: src/server/routes/v1/hello.ts

import { defineEventHandler } from 'h3';

export default defineEventHandler(() => {
  return { message: 'Hello from Analog API!' };
});`
    },
    {
        id: 'ssr-ssg',
        title: 'Hybrid SSR/SSG',
        description: 'Choose between Server-Side Rendering and Static Site Generation per route. Includes sitemap and RSS feed support out of the box.',
        icon: '🌐',
        docsUrl: 'https://analogjs.org/docs/features/server/server-side-rendering',
        codeExample: `// vite.config.ts
analog({
  prerender: {
    routes: async () => [
      '/',
      '/blog',
      '/about',
    ],
  },
})`
    },
    {
        id: 'bundle-optimization',
        title: 'Bundle Optimizations',
        description: 'New in v2.0! Smaller install footprint, ESM-only builders, and 100KB+ reduction in bundle size for full-stack projects.',
        icon: '📦',
        isNew: true,
    },
    {
        id: 'vite-ecosystem',
        title: 'Vite 6/7 Ecosystem',
        description: 'Updated in v2.0! Full support for Vite 6.x and 7.x including Rolldown-Vite releases. First-class integration with the Vite ecosystem.',
        icon: '⚡',
        isNew: true,
        docsUrl: 'https://vitejs.dev',
    },
    {
        id: 'vitest-support',
        title: 'Vitest 3.x/4.x Support',
        description: 'Updated in v2.0! Enhanced testing with Vitest including VSCode extension support, browser mode, and component testing.',
        icon: '🧪',
        isNew: true,
        docsUrl: 'https://analogjs.org/docs/features/testing/vitest',
        codeExample: `// Component test with Vitest
import { render, screen } from '@testing-library/angular';

test('renders greeting', async () => {
  await render(HelloComponent);
  expect(screen.getByText('Hello')).toBeTruthy();
});`
    },
];
