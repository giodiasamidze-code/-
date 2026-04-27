import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// GitHub Pages: https://giodiasamidze-code.github.io/geografia-guria/
const githubPagesBase = '/geografia-guria/'
// Netlify (e.g. https://guriagg.netlify.app/) serves from root — NETLIFY=true during Netlify builds
const isNetlify = process.env.NETLIFY === 'true'

export default defineConfig(({ command }) => ({
  base:
    command === 'build' ? (isNetlify ? '/' : githubPagesBase) : '/',
  plugins: [react(), tailwindcss()],
}))
