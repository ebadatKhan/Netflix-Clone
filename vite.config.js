import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// http://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,        // This forces port 5001
    open: true,        // Automatically opens browser
    strictPort: true   // Don't change port if 5001 is busy (shows error instead)
  },
  preview: {
    port: 3000
  }
})