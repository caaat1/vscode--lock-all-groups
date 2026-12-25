import type { Linter } from 'eslint'
import {
  type Project,
  buildLayerList,
  buildProject,
} from '@fibber/eslint-config-taut'

import packageJson from './package.json' with { type: 'json' }

const taut: Project = buildProject({
  decision: [
    {
      decided: '2026-12-25',
      entry: [
        'error',
        {
          allowForKnownSafeCalls: [
            {
              from: 'package',
              name: 'showInformationMessage',
              package: 'vscode',
            },
          ],
          allowForKnownSafePromises: [],
          checkThenables: true,
          ignoreIIFE: false,
          ignoreVoid: false,
        },
      ],
      files: ['src/extension.ts'],
      kind: 'relaxation',
      lesson: 'a promise that ends when a person acts is not work to wait for',
      reason:
        'VS Code settles the closing notice only once it is closed; waiting ' +
        'for it would stall a shortcut that runs another command after ' +
        'Lock All (user, 2026-12-25)',
      rule: '@typescript-eslint/no-floating-promises',
    },
  ],
  layer: buildLayerList({ engines: packageJson.engines.node }),
})

const config: Linter.Config[] = [
  {
    ignores: ['out/', 'vsix/'],
  },
  ...taut.config,
  {
    name: 'project/environment/vscode',
    settings: {
      'import-x/core-modules': ['vscode'],
      node: { allowModules: ['vscode'] },
    },
  },
]

export { taut }
export default config
