import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        home: 'index.html',
        publications: 'publications.html',
        news: 'news.html',
      },
    },
  },
})
