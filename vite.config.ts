import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react-swc'
import path from 'node:path'
import { copyFileSync, mkdirSync, writeFileSync } from 'node:fs'

// GitHub Pages serves files, not an SPA server. Create an HTML entry for
// each public route so direct navigation and refreshes work without hashes.
const routes = ['about', 'services', 'case-studies', 'contact', 'privacy-policy', 'terms-of-service']

function staticRouteEntries(): Plugin {
  let outputDir: string
  return {
    name: 'static-route-entries',
    apply: 'build',
    configResolved(config) {
      outputDir = path.resolve(config.root, config.build.outDir)
    },
    closeBundle() {
      const entry = path.join(outputDir, 'index.html')
      for (const route of routes) {
        const directory = path.join(outputDir, route)
        mkdirSync(directory, { recursive: true })
        copyFileSync(entry, path.join(directory, 'index.html'))
      }
      copyFileSync(entry, path.join(outputDir, '404.html'))
      writeFileSync(path.join(outputDir, '.nojekyll'), '')
    },
  }
}

// Pages provides its base path dynamically: /injury-attorney-agency/ for
// the project URL, / for a custom domain. Local/other hosting defaults to /.
const basePath = (process.env.PAGES_BASE_PATH ?? '').replace(/^\/+|\/+$/g, '')
export default defineConfig({
  server: {
    host: '::',
    port: 8080,
    watch: { usePolling: true },
  },
  plugins: [react(), staticRouteEntries()],
  base: basePath ? `/${basePath}/` : '/',
  resolve: {
    alias: { '@': path.resolve(__dirname, './src') },
  },
})
