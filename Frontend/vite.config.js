import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
   allowedHosts: [
      'localhost',
      'unindurative-rolando-heliotropically.ngrok-free.dev',
      '.ngrok-free.dev' // This allows all ngrok domains
    ],
  },
})