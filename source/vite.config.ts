import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base so the same build works at the site root and in preview hosts.
export default defineConfig({
  base: './',
  plugins: [react()],
})
