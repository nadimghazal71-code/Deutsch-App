let current: HTMLAudioElement | null = null

// voices load asynchronously (especially on Android): keep the list fresh
let voices: SpeechSynthesisVoice[] = []
if ('speechSynthesis' in window) {
  const load = () => { voices = speechSynthesis.getVoices() }
  load()
  speechSynthesis.addEventListener?.('voiceschanged', load)
}

function voiceFor(lang: 'de' | 'en'): SpeechSynthesisVoice | undefined {
  const prefs = lang === 'de' ? ['de-DE', 'de-CH', 'de-AT', 'de'] : ['en-GB', 'en-US', 'en']
  for (const p of prefs) {
    const v = voices.find((x) => x.lang.replace('_', '-').startsWith(p))
    if (v) return v
  }
  return undefined
}

function speak(text: string) {
  if (!('speechSynthesis' in window)) return
  speechSynthesis.cancel()
  const u = new SpeechSynthesisUtterance(text)
  u.lang = 'de-DE'
  const voice = voiceFor('de')
  if (voice) u.voice = voice
  u.rate = 0.95
  speechSynthesis.speak(u)
}

/** Play the Wiktionary/Commons recording if there is one, otherwise the browser's German voice. */
export function play(text: string, url?: string) {
  current?.pause()
  if (!url) return speak(text)
  current = new Audio(url)
  current.play().catch(() => speak(text))
}

export function speakSentence(text: string) {
  current?.pause()
  speak(text)
}

// ---- awaitable versions, for the listening mode ----

/** Speak and resolve when done (also on error/cancel; with a timeout in case the engine never reports back). */
export function say(text: string, lang: 'de' | 'en', rate = 1): Promise<void> {
  return new Promise((resolve) => {
    if (!('speechSynthesis' in window) || !text.trim()) return resolve()
    const u = new SpeechSynthesisUtterance(text)
    u.lang = lang === 'de' ? 'de-DE' : 'en-GB'
    const v = voiceFor(lang)
    if (v) u.voice = v
    u.rate = rate
    const timer = setTimeout(done, 4000 + (text.length * 160) / rate)
    function done() { clearTimeout(timer); resolve() }
    u.onend = done
    u.onerror = done
    speechSynthesis.speak(u)
  })
}

/** Play a recording and resolve when it ends; resolves false if it can't be played. */
export function playUrl(url: string): Promise<boolean> {
  return new Promise((resolve) => {
    current?.pause()
    const a = new Audio(url)
    current = a
    // a stalled download (bad connection) must not freeze the listening loop
    const timer = setTimeout(() => { a.pause(); resolve(false) }, 8000)
    const done = (ok: boolean) => { clearTimeout(timer); resolve(ok) }
    a.onended = () => done(true)
    a.onerror = () => done(false)
    a.play().catch(() => done(false))
  })
}

export function stopAll() {
  current?.pause()
  if ('speechSynthesis' in window) speechSynthesis.cancel()
}
