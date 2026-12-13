import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig(({ mode }) => ({
  base: './',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: false, // registered from src/pwa.ts (with update checks + auto reload)
      includeAssets: ['favicon.svg', 'apple-touch-icon.png'],
      // the site sits behind Cloudflare Access: without the login cookie the manifest request is redirected
      // to the login page and Android can only add a browser shortcut instead of installing the app
      useCredentials: true,
      manifest: {
        id: mode === 'demo' ? './?demo' : './',
        name: mode === 'demo' ? 'Deutsch lernen (Demo)' : 'Deutsch lernen',
        short_name: mode === 'demo' ? 'Deutsch Demo' : 'Deutsch',
        description: 'Tägliche Wörter und Grammatik (B1)',
        lang: 'de',
        start_url: './',
        scope: './',
        display: 'standalone',
        orientation: 'portrait',
        background_color: '#f5f3fc',
        theme_color: '#6d4aff',
        categories: ['education'],
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
          { src: 'icon-maskable-192.png', sizes: '192x192', type: 'image/png', purpose: 'maskable' },
          { src: 'icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        // word data is precached so the app works fully offline
        globPatterns: ['**/*.{js,css,html,svg,png,json}', '**/nunito-latin*.woff2'],
        navigateFallbackDenylist: [/^\/api\//], // the sync API must always hit the network
        maximumFileSizeToCacheInBytes: 12 * 1024 * 1024,
        runtimeCaching: [
          {
            // pronunciation recordings from Wikimedia Commons: cache each one once it has been played
            urlPattern: /^https:\/\/upload\.wikimedia\.org\/.*\.(mp3|ogg)$/,
            handler: 'CacheFirst',
            options: {
              cacheName: 'audio',
              expiration: { maxEntries: 6000, maxAgeSeconds: 60 * 60 * 24 * 365 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
        ],
      },
    }),
  ],
}))
