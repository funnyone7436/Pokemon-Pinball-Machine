import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base: '/Pokemon-Pinball-Machine/',
  plugins: [react()],
  server: {
    host: true,
    port: 42703,
  },
})
