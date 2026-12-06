import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Dev only: serve standalone pages in public/<folder>/index.html (e.g. /omaxe/) the way
// Cloudflare does in production, instead of falling back to the React app.
const publicFolderPages = () => ({
  name: 'public-folder-pages',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      const [path, query = ''] = req.url.split('?')
      const dir = path.replace(/\/+$/, '')
      if (!dir || dir.includes('.') || !existsSync(join(server.config.publicDir, dir, 'index.html'))) return next()
      if (!path.endsWith('/')) {
        res.writeHead(307, { Location: `${dir}/${query ? `?${query}` : ''}` })
        return res.end()
      }
      req.url = `${dir}/index.html${query ? `?${query}` : ''}`
      next()
    })
  },
})

export default defineConfig({
  plugins: [publicFolderPages(), react()],
  base: '/',
})
