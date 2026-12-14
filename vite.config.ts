import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import content from './src/content.json'

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

// Fills the %NAME% style placeholders in index.html from content.json,
// so the page title and share tags always match the site content.
function contentMeta(): Plugin {
  return {
    name: 'content-meta',
    transformIndexHtml(html) {
      return html
        .replace(/%SITE_TITLE%/g, escapeHtml(content.meta.title))
        .replace(/%SITE_DESCRIPTION%/g, escapeHtml(content.meta.description))
    },
  }
}

export default defineConfig({
  plugins: [react(), contentMeta()],
  // Relative paths keep the build deployable at /<repository>/ on GitHub Pages.
  base: './',
  server: { watch: { ignored: ['**/.vs/**'] } },
})
