import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

// `npm run build:single` -> one self-contained HTML file (font inlined)
export default defineConfig(({ mode }) => ({
  plugins: [react(), ...(mode === 'single' ? [viteSingleFile()] : [])],
  build: { assetsInlineLimit: mode === 'single' ? 100_000_000 : 4096 },
  server: {
    host: true, // or '0.0.0.0' if you also need LAN/tunnel binding
    allowedHosts: [
      'subsequent-rachel-initiatives-cancel.trycloudflare.com',
      '.trycloudflare.com', // allows any future Cloudflare quick-tunnel URL
    ],
  },
}))