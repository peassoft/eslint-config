import globals from 'globals';

import base from './base.js';

export default [
  {
    name: 'mnr/globals/node',
    languageOptions: {
      globals: {
        ...globals.nodeBuiltin,
      },
    },
  },
  ...base,
];
