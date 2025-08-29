import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  define: {
    'process.env': process.env,
    'process.env.NODE_ENV': JSON.stringify(process.env.NODE_ENV),
  },
  build: {
    outDir: './build',
  },
  resolve: {
    alias: {
      '@': '/src',
      '@/state': '/src/state',
      '@/state/*': '/src/state/*',
    },
  },
  server: {
    host: '0.0.0.0',
    port: 3000,
  },
})
