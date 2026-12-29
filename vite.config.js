import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // three.js is large, but it loads separately after the page text is visible.
  build: { chunkSizeWarningLimit: 1000 },
})
