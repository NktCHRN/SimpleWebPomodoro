// @ts-check
const js = require('@eslint/js');
const globals = require('globals');

module.exports = [
  {
    ignores: [
      '**/node_modules/',
      'tests/test-results/',
      'tests/playwright-report/',
      'tests/blob-report/'
    ]
  },
  js.configs.recommended,
  {
    rules: {
      // `catch (e) {}` is used on purpose to ignore unsupported browser APIs.
      'no-unused-vars': ['error', { caughtErrors: 'none' }]
    }
  },
  {
    // App code: a classic <script> in the browser.
    files: ['src/public/**/*.js'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'script',
      globals: { ...globals.browser }
    }
  },
  {
    files: ['src/public/sw.js'],
    languageOptions: {
      globals: { ...globals.serviceworker }
    }
  },
  {
    // Tooling and Playwright tests run in Node (CommonJS).
    files: ['eslint.config.js', 'tests/**/*.js'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'commonjs',
      globals: { ...globals.node }
    }
  },
  {
    // Specs pass callbacks to page.evaluate(), which run in the browser.
    // Playwright fixtures use `async ({}, testInfo) => …` when none are needed.
    files: ['tests/specs/**/*.js'],
    languageOptions: {
      globals: { ...globals.browser }
    },
    rules: {
      'no-empty-pattern': 'off'
    }
  }
];
