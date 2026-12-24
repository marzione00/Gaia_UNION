/** Regole di qualità del codice (npm run lint). Il formato lo decide Prettier (.prettierrc.json): qui si cercano errori,
 * resti e pezzi troppo grandi per essere letti. */
import js from '@eslint/js';
import globals from 'globals';

export default [
    { ignores: ['dist/', 'vendor/', 'assets/', 'content/', 'qa-*/'] },
    js.configs.recommended,
    {
        languageOptions: { ecmaVersion: 'latest', sourceType: 'module' },
        rules: {
            'no-unused-vars': ['error', { args: 'after-used', caughtErrors: 'none', argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
            'no-empty': ['error', { allowEmptyCatch: true }],
            'prefer-const': ['error', { destructuring: 'all' }],
            'no-var': 'error',
            'object-shorthand': ['error', 'properties'],
            'no-duplicate-imports': 'error',
            'no-useless-return': 'error'
        }
    },
    { files: ['src/**/*.js'], languageOptions: { globals: { ...globals.browser } } },
    { files: ['src/**/*worker*.js'], languageOptions: { globals: { ...globals.worker } } },
    { files: ['scripts/**', 'tests/**', 'tools/**', '*.config.js'], languageOptions: { globals: { ...globals.node } } }
];
