import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// Supports both Vercel (root '/') and GitHub Pages (set VITE_BASE_PATH='/<repo-name>/' in CI)
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  const base = env.VITE_BASE_PATH || '/';

  return {
    base,
    plugins: [react()],
    build: {
      target: 'es2020',
      sourcemap: false,
      rollupOptions: {
        output: {
          manualChunks: {
            'react-vendor': ['react', 'react-dom', 'react-router-dom'],
            'motion-vendor': ['framer-motion', 'gsap'],
            'three-vendor': ['three'],
          },
        },
      },
    },
  };
});
