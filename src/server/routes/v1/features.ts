import { defineEventHandler } from 'h3';

export default defineEventHandler(() => {
    return {
        features: [
            {
                id: 'content-resources',
                name: 'Content Resources',
                description: 'Signal-based content loading with contentFilesResource and contentFileResource',
                isNew: true
            },
            {
                id: 'file-routing',
                name: 'File-Based Routing',
                description: 'Define routes using the filesystem structure'
            },
            {
                id: 'api-routes',
                name: 'API/Server Routes',
                description: 'Create backend endpoints with file-based routing'
            },
            {
                id: 'ssr-ssg',
                name: 'Hybrid SSR/SSG',
                description: 'Server-Side Rendering and Static Site Generation support'
            },
            {
                id: 'vitest',
                name: 'Vitest Integration',
                description: 'Full testing support with Vitest 3.x and 4.x',
                isNew: true
            },
            {
                id: 'vite',
                name: 'Vite 6/7 Support',
                description: 'Latest Vite ecosystem including Rolldown-Vite',
                isNew: true
            }
        ],
        totalCount: 6,
        timestamp: new Date().toISOString()
    };
});
