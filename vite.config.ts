import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rolldownOptions: {
      // Multi-página: cada HTML genera su propia ruta en dist/
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        catalogos: fileURLToPath(new URL('./catalogos/index.html', import.meta.url)),
        mayorista: fileURLToPath(new URL('./mayorista/index.html', import.meta.url)),
      },
    },
  },
})
