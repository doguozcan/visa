import { configApp } from '@adonisjs/eslint-config'
import { vue } from '@adonisjs/eslint-config/vue'

export default configApp(
  ...vue,
  {
    files: ['**/*.ts', '**/*.vue'],
    ignores: ['.adonisjs/**'],
    rules: {
      '@typescript-eslint/no-unused-vars': 'error',
    },
  },
  {
    files: ['inertia/**/*.ts'],
    rules: {
      'vue/component-api-style': 'off',
      '@typescript-eslint/no-shadow': 'off',
      '@unicorn/filename-case': 'off',
    },
  },
  {
    files: ['inertia/**/*.vue'],
    rules: {
      '@unicorn/filename-case': 'off',
      'vue/require-default-prop': 'off',
    },
  }
)
