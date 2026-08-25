import { spawnSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const tsc = fileURLToPath(import.meta.resolve('typescript/bin/tsc'))
const args = [
  tsc,
  '--ignoreConfig',
  '--pretty', 'false',
  '--noCheck',
  '--target', 'ES2022',
  '--module', 'NodeNext',
  '--moduleResolution', 'NodeNext',
  '--rewriteRelativeImportExtensions',
  '--rootDir', 'src',
  '--outDir', 'dist',
  'src/index.ts',
]
const result = spawnSync(process.execPath, args, { cwd: fileURLToPath(new URL('..', import.meta.url)), stdio: 'inherit' })
if (result.error !== undefined) throw result.error
if (result.status !== 0) process.exit(result.status ?? 1)
if (!existsSync(new URL('../dist/index.js', import.meta.url))) {
  throw new Error('build:node did not produce dist/index.js')
}
