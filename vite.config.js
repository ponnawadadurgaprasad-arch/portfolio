import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Relative base ensures assets and resume.pdf resolve cleanly on GitHub Pages, Vercel, and Netlify.
  base: './',
  plugins: [react(), tailwindcss()],
});
