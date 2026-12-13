import { useSyncExternalStore } from 'react'

/** "Install app" support: Chrome fires beforeinstallprompt once the app is installable. */
interface InstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

let deferred: InstallPromptEvent | null = null
const listeners = new Set<() => void>()
const emit = () => listeners.forEach((l) => l())

const standalone = () =>
  window.matchMedia('(display-mode: standalone)').matches || (navigator as { standalone?: boolean }).standalone === true

// registered at startup (imported from main.tsx), before Chrome fires the event
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault() // show our own button instead of Chrome's mini-infobar
  deferred = e as InstallPromptEvent
  emit()
})
window.addEventListener('appinstalled', () => { deferred = null; emit() })

export type InstallState = 'installed' | 'available' | 'unavailable'

const snapshot = (): InstallState => (standalone() ? 'installed' : deferred ? 'available' : 'unavailable')

export function useInstall(): [InstallState, () => void] {
  const state = useSyncExternalStore((l) => { listeners.add(l); return () => listeners.delete(l) }, snapshot)
  const install = () => {
    const e = deferred
    if (!e) return
    e.prompt()
    e.userChoice.finally(() => { deferred = null; emit() })
  }
  return [state, install]
}
