// @ts-check

import tseslint from 'typescript-eslint';
import js from '@eslint/js';
import stylistic from '@stylistic/eslint-plugin';
import * as regexpPlugin from 'eslint-plugin-regexp';
import * as importPlugin from 'eslint-plugin-import';

export default tseslint.config(
  {
    name: 'mnr/base/general-settings',
    languageOptions: {
      parserOptions: {
        projectService: true,
      },
    },
  },
  {
    name: 'mnr/base/ignores',
    ignores: ['**/build/**', '**/dist/**'],
  },
  {
    name: 'eslint/js/recommended',
    ...js.configs.recommended,
  },
  {
    name: 'mnr/base/custom-js',
    rules: {
      'no-unused-vars': ['error', {
        argsIgnorePattern: '^_',
        ignoreRestSiblings: true,
      }],
      'no-duplicate-imports': 2,
      'no-promise-executor-return': 2,
      'no-self-compare': 2,
      'no-template-curly-in-string': 2,
      'no-unmodified-loop-condition': 2,
      'no-unreachable-loop': 2,
      'require-atomic-updates': 2,
      'block-scoped-var': 2,
      'camelcase': ['error', { allow: ['^UNSAFE_'] }],
      'default-case-last': 2,
      'default-param-last': 2,
      'eqeqeq': ['error', 'always', { 'null': 'ignore' }],
      'no-labels': 2,
      'no-lone-blocks': 2,
      'no-lonely-if': 2,
      'no-multi-assign': 2,
      'no-multi-str': 2,
      'no-negated-condition': 2,
      'no-nested-ternary': 2,
      'no-new': 2,
      'no-new-func': 2,
      'no-object-constructor': 2,
      'no-new-wrappers': 2,
      'no-proto': 2,
      'no-return-assign': 2,
      'no-sequences': 2,
      'no-throw-literal': 2,
      'no-unneeded-ternary': 2,
      'no-unused-expressions': 2,
      'no-useless-call': 2,
      'no-useless-computed-key': 2,
      'no-useless-constructor': 2,
      'no-useless-rename': 2,
      'no-var': 2,
      'prefer-const': ['error', { 'destructuring': 'all' }],
      'prefer-promise-reject-errors': 2,
      'prefer-rest-params': 2,
      'radix': 2,
      'require-await': 2,
    },
  },
  {
    name: 'stylistic',
    plugins: {
      '@stylistic': stylistic,
    },
    rules: {
      '@stylistic/no-confusing-arrow': 2,
      '@stylistic/no-floating-decimal': 2,
      '@stylistic/quote-props': ['error', 'as-needed'],
      '@stylistic/array-bracket-spacing': 2,
      '@stylistic/arrow-parens': ['error', 'as-needed'],
      '@stylistic/arrow-spacing': 2,
      '@stylistic/block-spacing': 2,
      '@stylistic/brace-style': 2,
      '@stylistic/comma-dangle': ['error', 'always-multiline'],
      '@stylistic/comma-spacing': 2,
      '@stylistic/comma-style': 2,
      '@stylistic/computed-property-spacing': 2,
      '@stylistic/dot-location': ['error', 'property'],
      '@stylistic/eol-last': 2,
      '@stylistic/function-call-spacing': 2,
      '@stylistic/indent': ['error', 2, { SwitchCase: 1 }],
      '@stylistic/jsx-quotes': ['error', 'prefer-single'],
      '@stylistic/key-spacing': 2,
      '@stylistic/keyword-spacing': 2,
      '@stylistic/lines-between-class-members': [
        'error',
        'always',
        { 'exceptAfterSingleLine': true },
      ],
      '@stylistic/max-len': ['error', { code: 100 }],
      '@stylistic/max-statements-per-line': ['error', { max: 1 }],
      '@stylistic/multiline-ternary': ['error', 'always-multiline'],
      '@stylistic/new-parens': 2,
      '@stylistic/no-extra-parens': ['error', 'all', { ignoreJSX: 'multi-line' }],
      '@stylistic/no-multi-spaces': 2,
      '@stylistic/no-multiple-empty-lines': 2,
      '@stylistic/no-tabs': 2,
      '@stylistic/no-trailing-spaces': 2,
      '@stylistic/no-whitespace-before-property': 2,
      '@stylistic/nonblock-statement-body-position': ['error', 'beside'],
      '@stylistic/object-curly-newline': ['error', { 'consistent': true }],
      '@stylistic/object-curly-spacing': ['error', 'always'],
      '@stylistic/operator-linebreak': ['error', 'after', {
        overrides: {
          '?': 'before',
          ':': 'before',
          '|': 'ignore',
        },
      }],
      '@stylistic/padded-blocks': ['error', 'never'],
      '@stylistic/quotes': ['error', 'single'],
      '@stylistic/rest-spread-spacing': ['error', 'never'],
      '@stylistic/semi': 2,
      '@stylistic/semi-spacing': 2,
      '@stylistic/semi-style': 2,
      '@stylistic/space-before-blocks': 2,
      '@stylistic/space-before-function-paren': ['error', {
        anonymous: 'never',
        named: 'never',
        asyncArrow: 'never',
        catch: 'always',
      }],
      '@stylistic/space-in-parens': 2,
      '@stylistic/space-infix-ops': 2,
      '@stylistic/space-unary-ops': 2,
      '@stylistic/switch-colon-spacing': 2,
      '@stylistic/template-curly-spacing': 2,
      '@stylistic/template-tag-spacing': 2,
      '@stylistic/wrap-iife': 2,
      '@stylistic/wrap-regex': 2,
      '@stylistic/yield-star-spacing': 2,
    },
  },
  ...tseslint.configs.recommendedTypeChecked,
  {
    name: 'mnr/base/custom-ts',
    rules: {
      '@typescript-eslint/consistent-indexed-object-style': ['error', 'record'],
      '@typescript-eslint/no-unused-vars': ['error', {
        varsIgnorePattern: '^_',
        argsIgnorePattern: '^_',
        ignoreRestSiblings: true,
      }],
      '@typescript-eslint/no-non-null-assertion': ['error'],
      '@typescript-eslint/no-this-alias': ['error', {
          allowedNames: ['self'], // Allow `const self = this`;
      }],
    },
  },
  {
    // disable type-aware linting on JS files
    files: ['**/*.js', '**/*.mjs', '**/*.cjs'],
    ...tseslint.configs.disableTypeChecked,
  },
  {
    name: 'regexp/recommended',
    ...regexpPlugin.configs['flat/recommended'],
  },
  {
    name: 'import/recommended',
    plugins: importPlugin.flatConfigs?.recommended.plugins,
    rules: importPlugin.flatConfigs?.recommended.rules,
  },
  {
    name: 'mnr/base/custom-import',
    rules: {
      'import/no-unresolved': 0,
    },
  },
);
