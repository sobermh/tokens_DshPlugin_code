import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const root = resolve(import.meta.dirname, '..')
const manifest = JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf8'))
const expected = {
  '.': './dist/index.js',
  './cordis.patch.yml': './cordis.patch.yml',
  './package.json': './package.json',
}

for (const [name, target] of Object.entries(expected)) {
  if (manifest.exports?.[name] !== target) throw new Error(`package export ${name} must be ${target}`)
  if (!existsSync(resolve(root, target))) throw new Error(`package export ${name} is missing ${target}`)
}
if (!Array.isArray(manifest.files) || !manifest.files.includes('dist') || !manifest.files.includes('cordis.patch.yml')) {
  throw new Error('package files must include dist and cordis.patch.yml')
}
const nodeFace = await import(new URL('../dist/index.js', import.meta.url))
if (typeof nodeFace.apply !== 'function' || nodeFace.name !== 'feishu') {
  throw new Error('dist/index.js does not expose the Feishu host plugin face')
}

process.stdout.write('test-package: runtime exports passed\n')
