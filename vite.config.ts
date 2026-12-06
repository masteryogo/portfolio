import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const isGhPages =
  (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env
    ?.GITHUB_PAGES === 'true';

export default defineConfig({
  base: isGhPages ? '/portfolio/' : '/',
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          math: ['katex'],
        },
      },
    },
  },
});

