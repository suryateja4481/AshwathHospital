import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/',
  server: {
    // 5173 is taken by another Vite project on this machine, which binds
    // IPv6 loopback only - `localhost` resolves there first and serves the
    // wrong app. Pin our own port instead.
    port: 5188,
    strictPort: true,
  },
})
