/// <reference types="vitest" />
import { defineConfig } from 'vite';
import analog from '@analogjs/platform';

export default defineConfig({
    plugins: [
        analog({
            ssr: false, // Disable SSR for simpler demo
            content: {
                highlighter: 'prism',
            },
        }),
    ],
    test: {
        globals: true,
        environment: 'jsdom',
        setupFiles: ['src/test-setup.ts'],
        include: ['**/*.spec.ts'],
        reporters: ['default'],
    },
    define: {
        'import.meta.vitest': 'undefined',
    },
});
