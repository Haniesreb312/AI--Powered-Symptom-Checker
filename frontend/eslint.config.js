import tseslint from '@typescript-eslint/eslint-plugin';
import tsparser from '@typescript-eslint/parser';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import prettier from 'eslint-plugin-prettier';
import importPlugin from 'eslint-plugin-import';
import globals from 'globals';

export default [
   {
      ignores: ['dist/**'],
   },
   {
      files: ['**/*.{ts,tsx,js,jsx}'],
      languageOptions: {
         parser: tsparser,
         parserOptions: {
            ecmaVersion: 'latest',
            sourceType: 'module',
            ecmaFeatures: { jsx: true },
            project: './tsconfig.json',
         },
         globals: globals.browser,
      },
      plugins: {
         '@typescript-eslint': tseslint,
         react,
         'react-hooks': reactHooks,
         'react-refresh': reactRefresh,
         prettier,
         import: importPlugin,
      },
      rules: {
         'prettier/prettier': 'error',
         'react/jsx-curly-spacing': 'off',
         'react-hooks/rules-of-hooks': 'error',
         'react-hooks/exhaustive-deps': 'warn',
         '@typescript-eslint/no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z_]' }],
         '@typescript-eslint/explicit-function-return-type': 'off',
         '@typescript-eslint/explicit-module-boundary-types': 'off',
         '@typescript-eslint/no-explicit-any': 'off',
         'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
         'import/order': 'off',
      },
      settings: {
         'import/resolver': {
            typescript: { project: './tsconfig.json' },
         },
      },
   },
];
