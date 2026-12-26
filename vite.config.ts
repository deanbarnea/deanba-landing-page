import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  // GitHub Pages serves the site from a subfolder. Use '/' with a custom domain.
  base: '/deanba-landing-page/',
  plugins: [react(), tailwindcss()],
})
