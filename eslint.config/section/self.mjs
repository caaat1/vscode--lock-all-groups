// @ts-check
import js from '@eslint/js'
import globals from 'globals'

// ===== SELF-LINTING CONFIG =====
/** @type {import('eslint').Linter.Config} */
export const eslintSelfConfig = {
  files: ['eslint.config.mjs', 'eslint.config/**/*.mjs'],
  languageOptions: {
    globals: {
      ...globals.node,
      ...globals.es2022,
    },
    parserOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
    },
  },
  rules: {
    ...js.configs.recommended.rules,
    curly: ['error', 'all'],
    'import/no-absolute-path': 'off',
    'import/no-unresolved': 'off',
    'no-undef': 'error',
    'no-unused-vars': [
      'error',
      {
        argsIgnorePattern: '^_',
        varsIgnorePattern: '^_',
      },
    ],
  },
}
