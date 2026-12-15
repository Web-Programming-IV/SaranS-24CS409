import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import devtools from 'vite-plugin-devtools'

export default defineConfig({
  plugins: [
    react(),
    devtools({
      vconsole: false,
    }),
  ],
})