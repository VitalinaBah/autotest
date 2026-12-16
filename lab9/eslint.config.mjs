import js from '@eslint/js';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['**/*.ts'],
    rules: {
      '@typescript-eslint/no-unused-vars': 'error',
      // Порожній патерн {} – стандартний запис фікстури без залежностей
      'no-empty-pattern': 'off',
    },
  },
  {
    ignores: ['node_modules/', 'playwright-report/', 'test-results/', 'allure-*/', 'blob-report/', 'stand/'],
  },
);
