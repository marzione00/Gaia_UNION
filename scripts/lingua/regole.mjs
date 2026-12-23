/** Le regole che valgono per tutto il codice dell'edizione inglese (3.0.0): i numeri con il punto decimale, le virgolette
 * e la lingua dichiarata al browser. Ogni regola dice quante volte almeno deve trovare qualcosa, così un cambiamento dei
 * sorgenti che la renda inutile si vede alla costruzione. */
export const REGOLE = [
    { cerca: /\.replace\('\.',\s*','\)/g, metti: '', almeno: 40 },
    { cerca: /'it-IT'/g, metti: "'en-GB'", almeno: 20 },
    { cerca: /toLocaleLowerCase\('it'\)/g, metti: "toLocaleLowerCase('en')", almeno: 3 },
    { cerca: /\[\\d,\]/g, metti: '[\\d.]', almeno: 3 },
    { cerca: /\/\^-\(0,0\*\)\$\//g, metti: '/^-(0\\.0*)$/', almeno: 1 },
];
/** Le virgolette basse di un testo senza parole, come «'«' + titolo + '»'», diventano quelle inglesi. */
export const virgolette = t => t.replace(/«/g, '“').replace(/»/g, '”');
