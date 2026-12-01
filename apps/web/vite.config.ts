import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const apiProxy = {
  target: 'http://localhost:3001',
  changeOrigin: true,
};

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: true,
    port: 5180,
    strictPort: true,
    proxy: { '/api': apiProxy },
  },
  preview: {
    host: true,
    port: 4180,
    strictPort: true,
    proxy: { '/api': apiProxy },
  },
});
