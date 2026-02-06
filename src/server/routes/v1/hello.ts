import { defineEventHandler } from 'h3';

export default defineEventHandler(() => {
    return {
        message: 'Hello from Analog API! 👋',
        timestamp: new Date().toISOString(),
        version: '2.0.0',
        features: [
            'Content Resources',
            'File-Based Routing',
            'API Routes',
            'SSR/SSG Support'
        ]
    };
});
