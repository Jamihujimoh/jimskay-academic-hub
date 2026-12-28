import firebaseRulesPlugin from '@firebase/eslint-plugin-security-rules';

export default [
  {
    ignores: ['dist/**/*', 'node_modules/**/*', 'public/uploads/**/*'],
  },
  firebaseRulesPlugin.configs['flat/recommended'],
];
