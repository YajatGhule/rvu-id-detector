import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// The built page goes into ../web/react so the normal site (FastAPI, Node server
// and GitHub Pages) can serve it as plain files. base './' keeps every link relative.
export default defineConfig({
  base: './',
  cacheDir: '.vite-cache',
  plugins: [react()],
  build: { outDir: '../web/react', emptyOutDir: true },
})
