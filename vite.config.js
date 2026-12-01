import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' asegura que funcione igual de bien en Vercel, Netlify o GitHub Pages
export default defineConfig({
  base: './',
  plugins: [react()],
  server: {
    port: 5173,
    open: false,
  },
});
