import { spawn } from 'node:child_process'

import packageJson from '../../../../package.json' with { type: 'json' }

const { description, repository } = packageJson

spawn('gh', ['repo', 'edit', repository.url, '--description', description], {
  stdio: 'inherit',
}).once('close', (code) => {
  process.exitCode = code ?? 1
})
