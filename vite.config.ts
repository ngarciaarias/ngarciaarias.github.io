import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/', // correct for a user site at ngarciaarias.github.io
  build: { outDir: 'dist' },
})