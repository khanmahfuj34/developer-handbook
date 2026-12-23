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
          if (normalized.includes('/src/data/patterns/')) {
            return 'data-patterns';
          }
          if (normalized.includes('/src/data/nestjs/')) {
            return 'data-nestjs';
          }
          if (
            normalized.includes('/src/data/docxContent.json') ||
            normalized.includes('/src/data/docxParts46.json') ||
            normalized.includes('/src/data/part08ArchitectureData.js') ||
            normalized.includes('/src/data/part05Data.js')
          ) {
            return 'data-core-docs';
          }
          return undefined;
        },
      },
    },
  },
});
