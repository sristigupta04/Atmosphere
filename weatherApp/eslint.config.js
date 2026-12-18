import js from '@eslint/js';
import globals from 'globals';

/**
 * TypeScript sources are checked by `tsc --noEmit` (see `npm run typecheck`).
 * The project uses TypeScript 7, which typescript-eslint does not support yet,
 * so ESLint lints the JavaScript config files only.
 */
export default [
  { ignores: ['dist', 'node_modules', 'server', 'src.zip', 'src/**'] },
  {
    ...js.configs.recommended,
    files: ['**/*.js'],
    languageOptions: {
      ecmaVersion: 2022,
      globals: { ...globals.node, ...globals.browser },
    },
  },
];
