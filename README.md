# @memnrev/eslint-v9-config

Shareable ESLint v9 config.

Note: _For a sharebale ESLint v8 config use @memnrev/eslint-config._

## Installation

```bash
npm i --save-dev @memnrev/eslint-v9-config
```

## Configurations

Node.js projects written in TypeScript:

```js
// eslint.config.js

import mnrConfig from '@memnrev/eslint-v9-config';

export default [
  languageOptions: {
    parserOptions: {
      tsconfigRootDir: import.meta.dirname,
    },
  },
  ...mnrConfig.configs.node,
];
```

React projects written in TypeScript:

```js
// eslint.config.js

import mnrConfig from '@memnrev/eslint-v9-config';

export default [
  languageOptions: {
    parserOptions: {
      tsconfigRootDir: import.meta.dirname,
    },
  },
  ...mnrConfig.configs.react,
];
```

Base configuration already ignores `build` and `dist` folders.
