// Dall'edizione inglese un collegamento alle Artes porta alla pagina inglese: qui torna l'indirizzo italiano, per il
// confronto fra le due lingue.
const CAMPI = { language: 'linguaggio', module: 'modulo', lesson: 'lezione' };
export const inItaliano = indirizzo =>
    indirizzo.startsWith('https://marzione00.github.io/')
        ? indirizzo
              .replace('/en/', '/')
              .replace(/([?&])(language|module|lesson)=/g, (_, segno, campo) => `${segno}${CAMPI[campo]}=`)
        : indirizzo;
