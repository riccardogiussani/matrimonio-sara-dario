import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // The invitation build uses a different root but shares the repository environment.
  envDir: import.meta.dirname,
  // Relative assets work on both username.github.io and username.github.io/repository/.
  base: './',
})
