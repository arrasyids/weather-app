import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite' // Tambah baris ini

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(), // Tambah baris ini
  ],
})