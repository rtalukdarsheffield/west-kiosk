import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { createRequire } from 'node:module'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const require = createRequire(import.meta.url)

// Prefer building from the checked-in JSON if present after migration;
// this script is for one-off regenerations from a TS module path if restored.
async function main() {
  const out = join(root, 'public/content/kiosk.json')
  mkdirSync(dirname(out), { recursive: true })

  try {
    const mod = await import(pathToFileURL(join(root, 'src/content/site-data.ts')).href)
    writeFileSync(out, JSON.stringify(mod.site, null, 2) + '\n')
    console.log('Exported from site-data.ts →', out)
  } catch {
    console.log('No site-data.ts — leaving existing public/content/kiosk.json as source of truth.')
  }
}

main()
