import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Relative base ensures static hosting works seamlessly on GitHub Pages subpaths or root domains
  base: './',
});
