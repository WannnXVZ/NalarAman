import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true, // Memungkinkan akses dari device lain dalam satu jaringan (Android, iOS, dll)
    port: 5173,
  },
})
