import { useState } from 'react'

const COLORS = ['#6d4aff', '#ff5fa2', '#17b377', '#ff9f2e', '#3d8bff', '#ffd166']

/** A short burst of falling confetti (pure CSS; skipped when the user prefers reduced motion). */
export default function Confetti({ count = 40 }: { count?: number }) {
  const [pieces] = useState(() => Array.from({ length: count }, (_, i) => ({
    left: Math.random() * 100,
    dx: (Math.random() - 0.5) * 30,
    rot: 360 + Math.random() * 540,
    t: 2.2 + Math.random() * 1.6,
    d: Math.random() * 0.6,
    color: COLORS[i % COLORS.length],
  })))
  return (
    <div className="confetti" aria-hidden="true">
      {pieces.map((p, i) => (
        <i key={i} style={{
          left: `${p.left}%`, background: p.color,
          ['--dx' as string]: `${p.dx}vw`, ['--rot' as string]: `${p.rot}deg`,
          ['--t' as string]: `${p.t}s`, ['--d' as string]: `${p.d}s`,
        }} />
      ))}
    </div>
  )
}
