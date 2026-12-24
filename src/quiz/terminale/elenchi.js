/** Gli elenchi che la console stampa: i comandi, le unità, le discipline, gli ambiti. */
import { parola } from '../../lingua.js';
import { PER_DISCIPLINE, PER_UNIT, scopesOf } from '../simulazione.js';
import { say } from './registro.js';

export function help(t) {
    say(t, '');
    say(t, 'COMANDI', 'title');
    for (const [c, d] of [
        ['SCEGLI', 'apre la scelta: una disciplina, e le sue unità una per una'],
        ['UNITA', 'come si fa la prova di una sola unità'],
        ['DISCIPLINE', 'come si fa la prova complessiva di una disciplina'],
        ['SIM <ambito> [n]', 'avvia la prova; l’ambito è un’unità, una disciplina o «tutto»'],
        ['A … E', 'registra la risposta e passa al quesito successivo'],
        ['SKIP / BACK', 'passa oltre senza rispondere, oppure torna al quesito precedente'],
        ['VAI <n>', 'porta al quesito n; la mappa della prova fa lo stesso con un tocco'],
        ['TIME', 'da quanto sei alla prova'],
        ['STOP', 'consegna la prova e mostra la valutazione'],
        ['REVIEW', 'ripercorre i quesiti sbagliati con la spiegazione'],
        ['STUDIA <n>', 'apre il modulo che spiega il concetto debole n'],
        ['PADRONANZA', 'i concetti da riprendere in tutte le prove fatte'],
        ['RECUPERO', 'una prova sui quesiti sbagliati in passato, con numeri nuovi'],
        ['CORREZIONE [n]', 'riporta ogni quesito con la soluzione, oppure il solo quesito n'],
        ['PDF', 'scarica il risultato della prova con risposte, soluzioni e spiegazioni'],
        ['MAPPA', 'apre la mappa dei quesiti, sul telefono; sullo schermo largo sta a destra'],
        ['SEED <n> [ambito]', 'ripete la prova di quel seme; un terzo numero fissa quanti quesiti'],
        ['LAST', 'ristampa l’ultima valutazione'],
        ['AVANZATI [SI|NO]', 'include o esclude gli argomenti avanzati, esclusi all’inizio'],
        ['SCOPES', 'elenca gli ambiti disponibili'],
        ['CLEAR', 'pulisce lo schermo']
    ])
        say(t, `  ${c.padEnd(18)} ${d}`);
    say(t, '');
    say(
        t,
        'Valgono anche le parole italiane: AIUTO, AMBITI, SALTA, INDIETRO, TEMPO, CONSEGNA, RIPASSA, ESITO, STAMPA.',
        'note'
    );
    say(t, 'La prova resta aperta finché vuoi; il cronometro dice quanto dura e STOP la consegna.', 'note');
    say(
        t,
        'La rotella, il trascinamento, ↑ ↓ e PagSu PagGiù scorrono il registro; Inizio e Fine vanno ai due capi.',
        'note'
    );
    return t;
}

/**
 * 2.2.0: due comandi dicono per esteso come si sceglie che cosa provare, perché la differenza fra la prova di una
 * sola unità e quella di una disciplina intera è la prima cosa che serve sapere.
 */
const ORDINE = ['matematica', 'fisica', 'chimica', 'biologia'];

/** Le discipline nell'ordine del programma, invece di quello in cui il registro le ha incontrate. */
const ordinate = elenco =>
    [...elenco].sort((a, b) => {
        const ia = ORDINE.indexOf(String(a.key).toLowerCase()),
            ib = ORDINE.indexOf(String(b.key).toLowerCase());
        return (ia < 0 ? ORDINE.length : ia) - (ib < 0 ? ORDINE.length : ib);
    });

export function unita(t, banks, catalogo) {
    const s = catalogo || scopesOf(banks);
    const peso = u => {
        const i = ORDINE.indexOf(String(u.discipline || '').toLowerCase());
        return i < 0 ? ORDINE.length : i;
    };
    const elenco = [...s.units]
        .sort((a, b) => peso(a) - peso(b))
        .slice(0, 8)
        .map(u => u.key);
    say(t, '');
    say(t, 'PROVA DI UNA SOLA UNITÀ', 'title');
    say(t, `  SIM <codice unità> · ${PER_UNIT} quesiti su quella sola unità`);
    say(t, `  per esempio: SIM ${elenco[0] || 'math-c04'}`);
    say(t, `  codici: ${elenco.join(' ')}${s.units.length > elenco.length ? ' …' : ''}`, 'note');
    say(t, '  AMBITI elenca tutti i codici; la scheda di una unità ha il suo pulsante per la prova.', 'note');
    say(t, '  DISCIPLINE spiega invece la prova complessiva di una materia.', 'note');
    return t;
}

export function discipline(t, banks, catalogo) {
    const s = catalogo || scopesOf(banks);
    say(t, '');
    say(t, 'PROVA COMPLESSIVA DI UNA DISCIPLINA', 'title');
    say(t, `  SIM <disciplina> · ${PER_DISCIPLINE} quesiti presi a turno da tutte le sue unità`);
    for (const d of ordinate(s.discipline))
        say(t, `  SIM ${parola(d.key.toLowerCase())} · ${d.unita} unità · ${d.templates} modelli`);
    say(t, `  SIM tutto · ${s.tutto.unita} unità di ogni disciplina`);
    say(t, '  UNITA spiega invece la prova di una sola unità.', 'note');
    return t;
}

export function scopes(t, banks, catalogo) {
    const s = catalogo || scopesOf(banks);
    say(t, '');
    say(t, 'AMBITI', 'title');
    say(t, `  tutto · ${s.tutto.unita} unità · ${s.tutto.templates} modelli`);
    for (const d of ordinate(s.discipline))
        say(t, `  ${parola(d.key.toLowerCase())} · ${d.unita} unità · ${d.templates} modelli`);
    say(t, '  unità: ' + s.units.map(u => u.key).join(' '), 'note');
    say(
        t,
        t.avanzati
            ? '  Gli argomenti avanzati sono inclusi: AVANZATI NO li lascia fuori.'
            : '  Elenco senza gli argomenti avanzati; AVANZATI li aggiunge.',
        'note'
    );
    return t;
}
