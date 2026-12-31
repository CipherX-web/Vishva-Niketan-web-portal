import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

function localApiMiddleware(mode: string): Plugin {
  return {
    name: 'local-api-middleware',
    configureServer(server) {
      const env = loadEnv(mode, server.config.root, '')
      for (const [key, value] of Object.entries(env)) {
        if (key.startsWith('BREVO_') && !process.env[key]) {
          process.env[key] = value
        }
      }

      server.middlewares.use(async (req, res, next) => {
        const urlPath = req.url?.split('?')[0]
        if (urlPath !== '/api/contact' && urlPath !== '/api/newsletter') {
          next()
          return
        }

        if (req.method !== 'POST') {
          res.statusCode = 405
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ error: 'Method Not Allowed' }))
          return
        }

        try {
          const chunks: Buffer[] = []
          for await (const chunk of req) {
            chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk)
          }
          const rawBody = Buffer.concat(chunks)

          const modulePath = urlPath === '/api/contact' ? '/api/contact.ts' : '/api/newsletter.ts'
          const mod = (await server.ssrLoadModule(modulePath)) as {
            POST?: (request: Request) => Promise<Response>
          }

          if (typeof mod.POST !== 'function') {
            res.statusCode = 404
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ error: 'API handler not found.' }))
            return
          }

          const contentType = req.headers['content-type']
          const headers = new Headers()
          if (typeof contentType === 'string') {
            headers.set('Content-Type', contentType)
          }

          const webRequest = new Request(`http://${req.headers.host || 'localhost'}${urlPath}`, {
            method: 'POST',
            headers,
            body: rawBody.length > 0 ? new Uint8Array(rawBody) : undefined,
          })

          const apiRes = await mod.POST(webRequest)
          res.statusCode = apiRes.status
          apiRes.headers.forEach((value, key) => {
            res.setHeader(key, value)
          })
          const text = await apiRes.text()
          res.end(text)
        } catch (err) {
          console.error(`Local API handler error for ${urlPath}:`, err)
          res.statusCode = 500
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ error: 'Local API handler failed.' }))
        }
      })
    },
  }
}

export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss(), localApiMiddleware(mode)],
}))
