import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const nextConfigPath = require.resolve('eslint-config-next');
const fromNext = name => require(require.resolve(name, { paths: [nextConfigPath] }));
const parser = fromNext('@typescript-eslint/parser');
const typescript = fromNext('@typescript-eslint/eslint-plugin');
const next = fromNext('@next/eslint-plugin-next');
const hooks = fromNext('eslint-plugin-react-hooks');
const accessibility = fromNext('eslint-plugin-jsx-a11y');

export default [
  { ignores: ['.next/**', 'out/**', 'reports/**', 'node_modules/**'] },
  {
    files: ['**/*.{ts,tsx,js,jsx,mjs}'],
    languageOptions: {
      parser,
      parserOptions: { ecmaVersion: 'latest', sourceType: 'module', ecmaFeatures: { jsx: true } },
    },
    plugins: {
      '@typescript-eslint': typescript,
      '@next/next': next,
      'react-hooks': hooks,
      'jsx-a11y': accessibility,
    },
    rules: {
      ...next.configs.recommended.rules,
      ...hooks.configs.recommended.rules,
      ...accessibility.configs.recommended.rules,
      'no-undef': 'off',
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
    },
  },
];
