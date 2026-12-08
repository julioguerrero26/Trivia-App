import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
import path from 'node:path';

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico', 'apple-touch-icon.png'],
      staticSearchMatch: [/\.(png|jpe?g|ico|svg|webmanifest)$/],
      manifest: {
        name: 'Trivia Cultural Educativa',
        short_name: 'TriviaCultural',
        description: 'Plataforma web educativa para el aprendizaje de cultura general mexicana',
        theme_color: '#4f46e5',
        icons: [
          {
            src: 'pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png'
          }
        ]
      }
    })
  ],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true
      }
    }
  },
  resolve: {
    alias: {
      // three >= r171 eliminó los aliases *BufferGeometry (ej. CylinderBufferGeometry)
      // que troika-three-utils (arrastrado por @react-three/drei) aún intenta importar.
      'troika-three-utils': path.resolve(__dirname, './src/shims/troika-three-utils.ts'),
    },
  },
  build: {
    rollupOptions: {
      external: ['troika-three-text'],
    },
  },
});
