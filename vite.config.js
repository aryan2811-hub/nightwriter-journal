import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Relative asset paths so the build works on GitHub Pages
  // (username.github.io/nightwriter-journal/) and on Vercel/Netlify.
  base: './',
});
