import type { Linter } from 'eslint'
import {
  type Project,
  buildLayerList,
  buildProject,
  fileCode,
} from '@fibber/eslint-config-taut'

import packageJson from './package.json' with { type: 'json' }

const shownTextMessage = 'Shown text belongs in src/message.ts'

const shownTextValue =
  ':matches(BinaryExpression[operator="+"], Literal, TemplateLiteral)'

const shownTextNotice =
  'CallExpression[callee.property.name=' +
  '/^show(?:Error|Information|Warning)Message$/]'

const shownTextProgress =
  'CallExpression[callee.property.name="withProgress"] ' +
  'Property[key.name="title"]'

const shownTextHelper = 'CallExpression[callee.name="sweepWithNotice"]'

const shownTextSelectorList = [
  `${shownTextNotice} > ${shownTextValue}`,
  `${shownTextProgress} > ${shownTextValue}`,
  `${shownTextHelper} > ${shownTextValue}:not(:first-child)`,
]

const taut: Project = buildProject({
  decision: [
    {
      decided: '2026-12-25',
      files: [...fileCode],
      kind: 'policy',
      options: shownTextSelectorList.map((selector) => ({
        message: shownTextMessage,
        selector,
      })),
      reason:
        'the text a person reads stays in one module, where its wording is ' +
        'reviewed as a whole; sweepWithNotice passes it on, so its ' +
        'arguments count too (user, 2026-12-25)',
      rule: 'no-restricted-syntax',
    },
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
    {
      decided: '2026-12-25',
      entry: ['error', { checkSiblingsOnly: true }],
      files: ['CHANGELOG.md'],
      kind: 'relaxation',
      lesson:
        'a format that repeats its section names under every entry needs ' +
        'them unique within the entry, not across the file',
      reason:
        'Keep a Changelog gives every version its own Added, Changed and ' +
        'Fixed sections; checking siblings only still catches a section ' +
        'doubled within one version (user, 2026-12-25)',
      rule: 'markdown/no-duplicate-headings',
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
