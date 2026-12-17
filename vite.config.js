import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' lets the built site work under any GitHub Pages path
export default defineConfig({
  plugins: [react()],
  base: './',
})
