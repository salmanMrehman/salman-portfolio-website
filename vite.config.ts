import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // If you deploy under a subpath (e.g. GitHub Pages: username.github.io/repo-name/), set:
  // base: '/repo-name/',
})
