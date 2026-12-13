// Copy the pipeline output (../data, or ../data-demo with the argument "demo") into public/data
// so Vite serves and bundles it.
import { copyFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const src = join(here, '..', '..', process.argv[2] === 'demo' ? 'data-demo' : 'data')
const dst = join(here, '..', 'public', 'data')

if (!existsSync(src)) {
  console.error(`sync-data: ${src} not found - run "python pipeline/run_all.py" first`)
  process.exit(1)
}
mkdirSync(dst, { recursive: true })
for (const f of readdirSync(src).filter((f) => f.endsWith('.json'))) {
  copyFileSync(join(src, f), join(dst, f))
}
console.log(`sync-data: copied ${src} -> ${dst}`)
