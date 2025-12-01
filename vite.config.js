import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: true
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          // Separate vendor chunks for better caching
          vendor: ['react', 'react-dom'],
        }
      }
    },
    // Optimize for mobile
    target: 'es2015',
    cssCodeSplit: true,
    sourcemap: false,
    minify: 'esbuild' // Use esbuild instead of terser
  }
});
