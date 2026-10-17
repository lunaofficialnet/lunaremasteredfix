import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { attachPageVisitApi } from './server/pageVisitApi.js'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [
      react(),
      {
        name: 'page-visit-api',
        configureServer(server) {
          attachPageVisitApi(server, env)
        },
        configurePreviewServer(server) {
          attachPageVisitApi(server, env)
        },
      },
    ],
  }
})
