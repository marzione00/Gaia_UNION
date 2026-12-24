/** Regole di qualità del codice (npm run lint). Il formato lo decide Prettier (.prettierrc.json): qui si cercano errori,
 * resti e pezzi troppo grandi per essere letti. Le soglie e le eccezioni sono spiegate in docs/CONTRIBUIRE.md. */
import js from '@eslint/js';
import globals from 'globals';
import gaia from './scripts/controlli/regole.mjs';

/** Un modulo resta entro tante righe, una funzione entro tante righe proprie. */
const RIGHE_MODULO = 700,
    RIGHE_FUNZIONE = 150;

/** Cataloghi: elenchi di voci tutte uguali, che si leggono una voce alla volta e perderebbero senso divisi. */
const CATALOGHI = [
    'src/craft/catalog.js',
    'src/craft/families.js',
    'src/craft/shipclasses.js',
    'src/craft/stations/industry.js',
    'src/worlds/biomes/catalogue.js'
];

export default [
    { ignores: ['dist/', 'vendor/', 'assets/', 'content/', 'lingue/', 'sources/'] },
    js.configs.recommended,
    {
        plugins: { gaia },
        languageOptions: { ecmaVersion: 'latest', sourceType: 'module' },
        rules: {
            'no-unused-vars': [
                'error',
                {
                    args: 'after-used',
                    caughtErrors: 'none',
                    argsIgnorePattern: '^_',
                    varsIgnorePattern: '^_',
                    ignoreRestSiblings: true
                }
            ],
            'no-use-before-define': ['error', { functions: false, classes: false, variables: false }],
            'no-empty': ['error', { allowEmptyCatch: true }],
            'prefer-const': ['error', { destructuring: 'all' }],
            'no-var': 'error',
            'object-shorthand': ['error', 'properties'],
            'no-duplicate-imports': 'error',
            'no-useless-return': 'error'
        }
    },
    {
        files: ['src/**/*.js'],
        languageOptions: { globals: { ...globals.browser } },
        rules: {
            'gaia/testata': 'error',
            'gaia/righe-funzione': ['error', RIGHE_FUNZIONE],
            'max-lines': ['error', { max: RIGHE_MODULO }]
        }
    },
    { files: CATALOGHI, rules: { 'max-lines': 'off' } },
    { files: ['src/**/*worker*.js'], languageOptions: { globals: { ...globals.worker } } },
    { files: ['scripts/**', 'tests/**', 'tools/**', '*.config.js'], languageOptions: { globals: { ...globals.node } } },
    { files: ['tools/collaudo/**'], languageOptions: { globals: { ...globals.browser, GAIA: 'readonly' } } },
    {
        // I test ricalcolano i numeri scritti nelle lezioni e cercano caratteri di controllo rimasti nei testi.
        files: ['tests/**'],
        languageOptions: { globals: { self: 'writable' } },
        rules: { 'no-constant-binary-expression': 'off', 'no-control-regex': 'off' }
    }
];
