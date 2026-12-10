import { copyFileSync, existsSync } from 'node:fs'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'spa-github-pages-fallback',
      closeBundle() {
        if (existsSync('dist/index.html')) {
          copyFileSync('dist/index.html', 'dist/404.html')
        }
      },
    },
  ],
  // GitHub Pages lives under /Favourite-Student-List/; local Vite uses /.
  base: process.env.BASE_PATH || '/',
})
