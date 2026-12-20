import reactHooks from 'eslint-plugin-react-hooks';
import htmlacademy from 'eslint-config-htmlacademy/react-typescript';
import {globalIgnores} from 'eslint/config';

export default [
  globalIgnores(['dist/**', 'coverage/**']),
  ...htmlacademy,
  reactHooks.configs.flat.recommended,
  {
    files: ['src/main.tsx'],
    rules: {
      'check-file/filename-naming-convention': 'off',
    },
  },
  {
    files: ['**/*.test.tsx', '**/*.test.ts'],
    rules: {
      'check-file/filename-naming-convention': 'off',
    },
  },
  {
    files: ['src/**/*.tsx'],
    rules: {
      'check-file/filename-naming-convention': 'off',
    },
  },
  {
    files: ['**/*.test.ts', '**/*.test.tsx'],
    rules: {
      'max-nested-callbacks': 'off',
    },
  },

  {
    files: ['**/*.test.ts', '**/*.test.tsx'],
    rules: {
      'max-nested-callbacks': 'off',
      'prefer-arrow-callback': 'off',
      '@typescript-eslint/prefer-arrow-callback': 'off',
    },
  },
];
