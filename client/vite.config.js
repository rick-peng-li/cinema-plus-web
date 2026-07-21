import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
      '/movies': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
      '/cinemas': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
      '/showtimes': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
      '/reservations': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
      '/users': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
      '/invitations': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
    },
  },
})
