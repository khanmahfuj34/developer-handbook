import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: process.env.GITHUB_ACTIONS ? '/developer-handbook/' : '/',
  plugins: [react()],
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          const normalized = id.replace(/\\/g, '/');
          if (normalized.includes('/node_modules/')) {
            return 'vendor';
          }
          if (normalized.includes('/src/topics/design-patterns/data/')) {
            return 'data-patterns';
          }
          if (normalized.includes('/src/topics/nestjs-architecture/data/')) {
            return 'data-nestjs';
          }
          if (normalized.includes('/src/topics/laravel-architecture/data/')) {
            return 'data-laravel';
          }
          if (
            normalized.includes('/src/topics/oop-solid/data/') ||
            normalized.includes('/src/topics/software-architecture/data/')
          ) {
            return 'data-core-docs';
          }
          return undefined;
        },
      },
    },
  },
});
