import globals from 'globals';
import reactPlugin from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import jsxA11y from 'eslint-plugin-jsx-a11y';

import base from './base.js';

export default [
  {
    name: 'mnr/react',
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.serviceworker,
        ...globals.jest,
      },
    },
    settings: {
      react: {
        version: 'detect',
      },
    },
  },
  ...base,
  {
    name: 'react/recommended',
    ...reactPlugin.configs.flat.recommended,
  },
  {
    name: 'react/jsx-runtime',
    ...reactPlugin.configs.flat['jsx-runtime'],
  },
  {
    name: 'rev/react/custom-react',
    rules: {
      'react/button-has-type': ['error', {
        'submit': false,
        'reset': false,
      }],
      'react/default-props-match-prop-types': 2,
      'react/no-access-state-in-setstate': 2,
      'react/no-array-index-key': 2,
      'react/no-did-mount-set-state': ['error', 'disallow-in-func'],
      'react/no-did-update-set-state': ['error', 'disallow-in-func'],
      'react/no-redundant-should-component-update': 2,
      'react/no-this-in-sfc': 2,
      'react/no-typos': 2,
      'react/no-will-update-set-state': ['error', 'disallow-in-func'],
      'react/self-closing-comp': ['error', {
        'component': true,
        'html': false,
      }],
      'react/jsx-boolean-value': ['error', 'never'],
      'react/jsx-child-element-spacing': 2,
      'react/jsx-closing-bracket-location': ['error', 'tag-aligned'],
      'react/jsx-closing-tag-location': 2,
      'react/jsx-curly-brace-presence': ['error', 'never'],
      'react/jsx-curly-newline': 2,
      'react/jsx-curly-spacing': ['error', { when: 'never' }],
      'react/jsx-equals-spacing': ['error', 'never'],
      'react/jsx-handler-names': 2,
      'react/jsx-indent': ['error', 2, {
        'checkAttributes': true,
        'indentLogicalExpressions': true,
      }],
      'react/jsx-no-useless-fragment': 2,
      'react/jsx-pascal-case': 2,
      'react/jsx-props-no-multi-spaces': 2,
      'react/jsx-tag-spacing': ['error', {
        'closingSlash': 'never',
        'beforeSelfClosing': 'always',
        'afterOpening': 'never',
        'beforeClosing': 'never',
      }],
      'react/require-default-props': 0,
    },
  },
  {
    name: 'react-hooks',
    plugins: {
      'react-hooks': reactHooks,
    },
    rules: {
      ...reactHooks.configs['recommended-latest'].rules,
      'react-hooks/rules-of-hooks': 2,
      'react-hooks/exhaustive-deps': 2,
      'react-hooks/unsupported-syntax': 2,
      'react-hooks/incompatible-library': 2,
    },
  },
  jsxA11y.flatConfigs.recommended,
  {
    name: 'mnr/react/custom-jsx-a11y',
    rules: {
      'jsx-a11y/no-noninteractive-tabindex': 0,
      'jsx-a11y/no-onchange': 0,
    },
  },
];
