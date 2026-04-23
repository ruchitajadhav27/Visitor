import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'


// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),    tailwindcss(),],
  define: {
    // This polyfills 'global' for libraries like stompjs/sockjs
    global: 'window',
  },
})
