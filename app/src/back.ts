import { useEffect, useRef } from 'react'

/**
 * Android back button / back gesture support.
 * Every open "layer" (another tab, a lesson, a practice round, a word popup …) adds one
 * browser history entry; pressing back closes the topmost layer instead of leaving the app.
 */
const stack: { close: () => void; level: number }[] = []
let ignorePops = 0
let pendingBack = 0

/** Several layers can close in the same render (e.g. leaving a tab with a lesson open): go back once for all. */
function dropEntry() {
  if (pendingBack++ > 0) return
  queueMicrotask(() => {
    const n = pendingBack
    pendingBack = 0
    ignorePops++ // history.go(-n) fires a single popstate
    history.go(-n)
  })
}

window.addEventListener('popstate', () => {
  if (ignorePops > 0) { ignorePops--; return } // our own history.back() after a layer closed via the UI
  // close the newest layer of the highest level (child effects run before their parent's,
  // so push order alone doesn't say which layer is on top)
  const top = Math.max(...stack.map((e) => e.level))
  const i = stack.findLastIndex((e) => e.level === top)
  if (i >= 0) stack.splice(i, 1)[0].close()
})

/** `level`: layers with a higher level close first (0 = the tab itself). */
export function useBack(active: boolean, close: () => void, level = 1) {
  const closeRef = useRef(close)
  useEffect(() => { closeRef.current = close })

  useEffect(() => {
    if (!active) return
    const entry = { close: () => closeRef.current(), level }
    stack.push(entry)
    history.pushState({ layer: stack.length }, '')
    return () => {
      const i = stack.indexOf(entry)
      if (i < 0) return // closed by the back button: its history entry is already gone
      // closed via the UI: drop its history entry too, so back doesn't need an extra press
      stack.splice(i, 1)
      dropEntry()
    }
  }, [active, level])
}
