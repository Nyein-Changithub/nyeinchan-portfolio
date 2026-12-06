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

// Only link a portrait that actually exists. An initials mark is the fallback.
const portraitDirectory = fileURLToPath(new URL('./public/profile/', import.meta.url))
const portraitFile = [
  'portrait.webp',
  'portrait.avif',
  'portrait.jpg',
  'portrait.jpeg',
  'portrait.png',
].find((filename) => existsSync(`${portraitDirectory}/${filename}`))

export default defineConfig({
  plugins: [vue(), tailwindcss()],
  define: {
    __PROFILE_PORTRAIT_URL__: JSON.stringify(portraitFile ? `/profile/${portraitFile}` : null),
    __PUBLIC_CV_URL__: JSON.stringify(cvFile ? `/cv/${encodeURIComponent(cvFile)}` : null),
  },
})
