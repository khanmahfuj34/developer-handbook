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
          if (
            normalized.includes('/src/topics/design-patterns/data/') &&
            !normalized.endsWith('/patternSeoMeta.js') &&
            !normalized.endsWith('/catalogMeta.js')
          ) {
            return 'data-patterns';
          }
          if (normalized.includes('/src/topics/nestjs-architecture/data/')) {
            return 'data-nestjs';
          }
          if (normalized.includes('/src/topics/laravel-architecture/data/')) {
            return 'data-laravel';
          }
          if (normalized.includes('/src/topics/software-architecture/data/')) {
            return 'data-architecture';
          }
          if (
            normalized.endsWith('/src/topics/oop-solid/data/docxContent.json') ||
            normalized.endsWith('/src/topics/oop-solid/data/techDetailsAndEn.js')
          ) {
            return 'data-oop-123';
          }
          if (
            normalized.endsWith('/src/topics/oop-solid/data/docxParts46.json') ||
            normalized.endsWith('/src/topics/oop-solid/data/parts46EnAndMeta.js')
          ) {
            return 'data-oop-46';
          }
          if (normalized.endsWith('/src/topics/oop-solid/data/part05Data.js')) {
            return 'data-oop-05';
          }
          return undefined;
        },
      },
    },
  },
});
