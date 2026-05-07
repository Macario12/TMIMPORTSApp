import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: true, // Para no pelear con el host
    hmr: {
      clientPort: 443, // Fuerza a que el HMR pase por HTTPS del túnel
    },
  }
})
