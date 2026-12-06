import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import { existsSync, readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const cvDirectory = fileURLToPath(new URL('./public/cv/', import.meta.url))
const pdfs = existsSync(cvDirectory)
  ? readdirSync(cvDirectory, { withFileTypes: true })
      .filter((entry) => entry.isFile() && entry.name.toLowerCase().endsWith('.pdf'))
      .map((entry) => entry.name)
  : []
const cvFile = pdfs.includes('nyein-chan-aung-cv.pdf')
  ? 'nyein-chan-aung-cv.pdf'
  : pdfs.length === 1
    ? pdfs[0]
    : null

export default defineConfig({
  plugins: [vue(), tailwindcss()],
  define: {
    __PUBLIC_CV_URL__: JSON.stringify(cvFile ? `/cv/${encodeURIComponent(cvFile)}` : null),
  },
})
