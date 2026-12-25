import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

/** Runs the /api/concept function inside `npm run dev`, with the key from .env.local. */
const conceptApi = (mode) => ({
  name: 'concept-api',
  configureServer(server) {
    const env = loadEnv(mode, process.cwd(), '')
    for (const k of ['ANTHROPIC_API_KEY', 'CLAUDE_MODEL']) if (env[k]) process.env[k] = env[k]
    server.middlewares.use('/api/concept', async (req, res) => {
      const chunks = []
      for await (const c of req) chunks.push(c)
      const { handleConcept } = await import('./server/concept.js')
      const reply = await handleConcept(
        new Request(`http://${req.headers.host}/api/concept`, {
          method: req.method,
          headers: req.headers,
          body: chunks.length ? Buffer.concat(chunks) : undefined,
        }),
      )
      res.writeHead(reply.status, Object.fromEntries(reply.headers))
      res.end(await reply.text())
    })
  },
})

export default defineConfig(({ mode }) => ({
  plugins: [react(), conceptApi(mode)],
  server: { port: 5173, open: true },
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        // Libraries change rarely: in their own files they stay cached between deploys.
        manualChunks: {
          react: ['react', 'react-dom', 'react-router-dom'],
          motion: ['framer-motion', 'lenis'],
        },
      },
    },
  },
}))
