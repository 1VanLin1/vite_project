import { defineConfig } from 'vite'
import Inspect from 'vite-plugin-inspect'

export default defineConfig({
  base: '/vite_project/',
  plugins: [Inspect()],
  devtools: {
    apply: 'serve',
  },
})