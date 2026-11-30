import js from '@eslint/js';
import { defineConfig } from 'eslint/config';
import eslintConfigPrettier from 'eslint-config-prettier';
import globals from 'globals';

// Plain JavaScript, no TypeScript (so no type-aware presets): ESLint's recommended rules. The add-on runs in
// Thunderbird (browser and WebExtension globals, `messenger`); the unit tests, the e2e harness and the scripts run in
// Node.
export default defineConfig(
  { ignores: ['web-ext-artifacts/'] },
  js.configs.recommended,
  {
    files: ['background.js', 'modules/**/*.mjs', 'options/**/*.mjs'],
    languageOptions: { globals: { ...globals.browser, ...globals.webextensions, messenger: 'readonly' } },
  },
  { files: ['eslint.config.mjs', 'scripts/**/*.mjs', 'tests/**/*.mjs'], languageOptions: { globals: globals.node } },
  // Formatting is Prettier's (npm run format): no rule here may fight it.
  eslintConfigPrettier,
);
