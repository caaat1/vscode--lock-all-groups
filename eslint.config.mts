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
    {
      decided: '2026-12-25',
      entry: [
        'error',
        {
          bundledDependencies: false,
          devDependencies: true,
          includeInternal: true,
          includeTypes: true,
          optionalDependencies: false,
          peerDependencies: true,
        },
      ],
      files: ['tool/icon/write/script.mts', 'tool/vsix/write/script.mts'],
      kind: 'relaxation',
      lesson:
        'a dependency rule asks who runs the file; ' +
        'for a build script, that is the developer',
      reason:
        'the icon and VSIX writers run only where the extension is ' +
        'developed, so its devDependencies are installed, and the files ' +
        'list keeps both out of the VSIX (user, 2026-12-25)',
      rule: 'import-x/no-extraneous-dependencies',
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
