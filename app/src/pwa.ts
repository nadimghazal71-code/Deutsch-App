/// <reference types="vite-plugin-pwa/client" />
import { registerSW } from 'virtual:pwa-register'

/**
 * Offline support + automatic updates. With registerType 'autoUpdate' the page reloads by itself
 * as soon as a newly deployed version has been installed. Updates are checked when the app opens,
 * whenever it comes back to the foreground (phones keep installed apps alive for days) and hourly.
 */
export function setupPwa() {
  if (!('serviceWorker' in navigator)) return
  registerSW({
    immediate: true,
    onRegisteredSW(_url, reg) {
      if (!reg) return
      const check = () => { if (navigator.onLine) reg.update().catch(() => {}) }
      setInterval(check, 60 * 60 * 1000)
      document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') check() })
    },
  })
}
