import { execFileSync } from 'node:child_process'
import { existsSync, mkdtempSync, rmSync } from 'node:fs'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import path from 'node:path'

const require = createRequire(import.meta.url)
const cnaBin = require.resolve('create-next-app/dist/index.js')
const workDir = mkdtempSync(path.join(tmpdir(), 'cna-negated-flag-'))

try {
  const output = execFileSync(
    process.execPath,
    [cnaBin, '--ts', '--tailwind', '--no-linter', 'my-app-1', '--skip-install'],
    { cwd: workDir, input: '\n', encoding: 'utf8' }
  )
  console.log(output)
  console.log('my-app-1 exists:', existsSync(path.join(workDir, 'my-app-1')))
  console.log('my-app exists:', existsSync(path.join(workDir, 'my-app')))
} finally {
  rmSync(workDir, { recursive: true, force: true })
}
