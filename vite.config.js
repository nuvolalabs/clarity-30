import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'apple-touch-icon.png'],
      manifest: {
        name: 'Clarity30 — Articulation & Speech Clarity',
        short_name: 'Clarity30',
        description:
          'A 30-day, 10-minute-a-day articulation and speech-clarity plan for confident everyday communication.',
        theme_color: '#0e1420',
        background_color: '#0e1420',
        display: 'standalone',
        orientation: 'portrait',
        start_url: '/',
        scope: '/',
        categories: ['education', 'health', 'productivity'],
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
          { src: 'favicon.svg', sizes: 'any', type: 'image/svg+xml' }
        ]
      },
      workbox: {
        // Never precache index.html. A precached HTML shell from build N points at
        // build N's hashed bundle; once a new build ships, that shell requests a
        // dead filename and the app cannot boot (blank page). Hashed assets are the
        // only safe thing to precache.
        globPatterns: ['**/*.{js,css,svg,png,ico,webmanifest}'],
        cleanupOutdatedCaches: true,
        clientsClaim: true,
        skipWaiting: true,
        navigateFallback: null,
        runtimeCaching: [
          {
            // Navigations (extension-less paths only — never /assets/*.js): fresh
            // from the network when online, cached copy only when offline.
            urlPattern: /\/[^.]*$/,
            handler: 'NetworkFirst',
            options: {
              cacheName: 'clarity30-html',
              networkTimeoutSeconds: 3,
              expiration: { maxEntries: 8 }
            }
          }
        ]
      }
    })
  ]
})
