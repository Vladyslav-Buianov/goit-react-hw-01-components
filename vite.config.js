import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  cacheDir: 'C:/vite-cache/goit-react-hw-01-components',
  base: "/goit-react-hw-01-components/",
})