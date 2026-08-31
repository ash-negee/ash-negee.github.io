import js from '@eslint/js';
import { defineConfig, globalIgnores } from 'eslint/config';
import globals from 'globals';

export default defineConfig([
  globalIgnores(['dist/**', '.wrangler/**']),
  {
    files: ['**/*.{js,jsx}'],
    extends: [js.configs.recommended],
    languageOptions: {
      ecmaVersion: 'latest',
      globals: globals.browser,
      parserOptions: {
        ecmaFeatures: { jsx: true },
        sourceType: 'module',
      },
    },
  },
  {
    files: ['src/worker.js'],
    languageOptions: {
      globals: globals.worker,
    },
  },
  {
    files: ['eslint.config.js', 'vite.config.js'],
    languageOptions: {
      globals: globals.node,
    },
  },
]);
