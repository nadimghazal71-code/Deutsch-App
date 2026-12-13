// Generates the app icons (run once: node scripts/icons.mjs)
import sharp from 'sharp'
import { writeFileSync } from 'node:fs'

// content = a speech bubble with the German flag, drawn in a 512 box; `pad` shrinks it into the maskable safe zone
const art = (scale) => `
  <g transform="translate(256 256) scale(${scale}) translate(-256 -256)">
    <path d="M136 120h240a40 40 0 0 1 40 40v152a40 40 0 0 1-40 40H236l-72 56v-56h-28a40 40 0 0 1-40-40V160a40 40 0 0 1 40-40z" fill="#fff"/>
    <rect x="156" y="170" width="200" height="38" rx="12" fill="#1d1d2b"/>
    <rect x="156" y="217" width="200" height="38" rx="12" fill="#e5484d"/>
    <rect x="156" y="264" width="200" height="38" rx="12" fill="#ffc53d"/>
  </g>`
const svg = (rounded, scale) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#6d4aff"/><stop offset="1" stop-color="#ff5fa2"/>
  </linearGradient></defs>
  <rect width="512" height="512" rx="${rounded ? 112 : 0}" fill="url(#g)"/>${art(scale)}
</svg>`

const any = svg(true, 1.05)
const maskable = svg(false, 0.82) // Android masks to a circle/squircle: keep the art inside the inner 80%
writeFileSync('public/favicon.svg', any)
await sharp(Buffer.from(any)).resize(192).png().toFile('public/icon-192.png')
await sharp(Buffer.from(any)).resize(512).png().toFile('public/icon-512.png')
await sharp(Buffer.from(maskable)).resize(512).png().toFile('public/icon-maskable-512.png')
await sharp(Buffer.from(maskable)).resize(192).png().toFile('public/icon-maskable-192.png')
await sharp(Buffer.from(svg(false, 1))).resize(180).png().toFile('public/apple-touch-icon.png')
console.log('icons written')
