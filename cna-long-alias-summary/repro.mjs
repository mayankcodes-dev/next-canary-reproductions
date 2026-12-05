import { execFileSync } from 'node:child_process'
import { existsSync, mkdtempSync, rmSync } from 'node:fs'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import path from 'node:path'

const require = createRequire(import.meta.url)
const cnaBin = require.resolve('create-next-app/dist/index.js')
const workDir = mkdtempSync(path.join(tmpdir(), 'cna-long-alias-'))

try {
  const output = execFileSync(
    process.execPath,
    [cnaBin, 'my-app-2', '--javascript', '--tailwind', '--no-linter', '--skip-install'],
    { cwd: workDir, input: '\n', encoding: 'utf8' }
  )
  console.log(output)
  console.log('jsconfig.json exists:', existsSync(path.join(workDir, 'my-app-2', 'jsconfig.json')))
  console.log('tsconfig.json exists:', existsSync(path.join(workDir, 'my-app-2', 'tsconfig.json')))
} finally {
  rmSync(workDir, { recursive: true, force: true })
}
