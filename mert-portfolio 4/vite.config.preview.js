// One-off config used only to generate a single self-contained HTML file
// for previewing the site by double-clicking it (no server needed).
// Not used for normal dev/build — see vite.config.js for that.
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), viteSingleFile()],
  build: {
    outDir: 'preview-build',
    cssCodeSplit: false,
    assetsInlineLimit: 100000000,
  },
})
