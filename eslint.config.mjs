// @ts-check
import { defineConfig } from 'eslint/config'

import { baseConfig } from './eslint.config/section/base.mjs'
import { browserScriptConfig } from './eslint.config/section/browserScript.mjs'
import { ignorePatterns } from './eslint.config/section/ignorePatterns.mjs'
import { javascriptConfig } from './eslint.config/section/javascript.mjs'
import { scriptConfig } from './eslint.config/section/script.mjs'
import { eslintSelfConfig } from './eslint.config/section/self.mjs'
import { srcConfig } from './eslint.config/section/src.mjs'
import { typescriptConfig } from './eslint.config/section/typescript.mjs'

/**
 * Flat ESLint config, composed from the per-concern modules in
 * `eslint.config/section/`. Ported from the backend house style; project-specific
 * knobs live in `eslint.config/profile.mjs`.
 */
export default defineConfig([
  ignorePatterns,
  baseConfig,
  srcConfig,
  browserScriptConfig,
  scriptConfig,
  javascriptConfig,
  typescriptConfig,
  eslintSelfConfig,
])
