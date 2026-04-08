const js = require('@eslint/js');
//const google = require('eslint-config-google');

/* @type {import('eslint').Linter.Config[]} */
module.exports = [
  {
    ignores: [
      'dist/*',
      'node_modules/*',
    ],
  },
  js.configs.recommended,
  //google,
  {
    languageOptions: {
      ecmaVersion: 2021,
      sourceType: 'module',
      globals: {
        console: 'readonly', // 👈 ДОБАВЬ вот это!
      },
    },
    rules: {
      'require-jsdoc': 'off',
      'max-len': ['warn', { code: 100 }],
      'no-console': 'off',
    },
  },
];