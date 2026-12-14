import js from '@eslint/js';
import { defineConfig } from 'eslint/config';
import tseslint from 'typescript-eslint';
import prettier from 'eslint-config-prettier';
import globals from 'globals';
import perfectionist from 'eslint-plugin-perfectionist';
import localRules from './tools/eslint/index.js';

export default defineConfig(
  {
    ignores: ['**/dist/**', '**/node_modules/**', 'eslint.config.js'],
  },

  js.configs.recommended,

  {
    files: ['packages/*/src/**/*.ts'],
    extends: [...tseslint.configs.recommendedTypeChecked],
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
      globals: globals.node,
    },
  },

  {
    files: ['packages/*/src/**/*.ts'],
    ignores: ['packages/*/src/**/*.test.ts'],
    rules: {
      'no-restricted-syntax': [
        'error',
        {
          selector: "MemberExpression[object.name='process'][property.name='env']",
          message: '不要裸读 process.env。这个包不读 env，由调用方传入。',
        },
        {
          selector: "MemberExpression[object.name='process'][computed=true][property.value='env']",
          message: '不要裸读 process.env。这个包不读 env，由调用方传入。',
        },
      ],
    },
  },

  {
    files: ['**/*.config.{ts,js}', 'vitest.*.ts', 'packages/*/vitest.*.ts'],
    extends: [...tseslint.configs.recommended, tseslint.configs.disableTypeChecked],
    languageOptions: {
      globals: globals.node,
    },
  },

  {
    files: ['.codex/hooks/**/*.mjs'],
    languageOptions: {
      globals: globals.node,
    },
  },

  {
    files: ['**/*.{ts,tsx}'],
    plugins: { '@typescript-eslint': tseslint.plugin },
    rules: {
      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
          ignoreRestSiblings: true,
        },
      ],
    },
  },

  // 先补文件头空行，再排 import。贴着的文件头会被下一条 import 带走。
  {
    files: ['**/*.{ts,tsx,js,mjs,cjs}'],
    plugins: { local: localRules },
    rules: { 'local/file-header-blank-line': 'error' },
  },

  // 副作用 import 的先后会改变运行结果，单独成组且不排序。
  {
    files: ['**/*.{ts,tsx,js,mjs,cjs}'],
    plugins: { perfectionist },
    rules: {
      'perfectionist/sort-imports': [
        'error',
        {
          type: 'natural',
          order: 'asc',
          sortBy: 'path',
          newlinesBetween: 1,
          internalPattern: ['^~/.+', '^@/.+', '^#.+', '^@libraries/.+'],
          groups: [
            { group: 'side-effect', type: 'unsorted' },
            ['type-builtin', 'value-builtin'],
            ['type-external', 'value-external'],
            ['type-internal', 'value-internal'],
            [
              'type-parent',
              'value-parent',
              'type-sibling',
              'value-sibling',
              'type-index',
              'value-index',
            ],
            'unknown',
          ],
        },
      ],
    },
  },

  prettier,
);
