/** Controlla come i moduli di src/ sono collegati (npm run lint):
 *
 * - ogni importazione porta a un file che esiste;
 * - nessun giro di importazioni, cioè nessun modulo che finisce per importare sé stesso;
 * - nessun modulo dimenticato: tutti si raggiungono dalle pagine del sito o dai lavori in sottofondo;
 * - due confini: i modelli scientifici non dipendono dal sito, e l'applicazione la usa soltanto il suo ingresso. */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const radice = path.resolve(import.meta.dirname, '../..');

/** Da dove il sito comincia: le due pagine, il primo disegno e i lavori che girano fuori dal filo principale. */
export const INGRESSI = [
    'src/app.js',
    'src/avvio.js',
    'src/licenza.js',
    'src/leggera.js',
    'src/scene/star-worker.js',
    'src/craft/craft-worker.js',
    'src/worlds/zone-worker.js'
];

/** Per ogni cartella, da dove si può importare (`da`) oppure chi la può importare (`chi`). */
const CONFINI = [
    { cartella: 'src/models/', da: /^src\/(models\/|lingua\.js$)/ },
    { cartella: 'src/app/', chi: /^src\/app(\/|\.js$)/ }
];

const STATICA = /^(?:import|export)\b[^'"`;]*?\bfrom\s*['"]([^'"]+)['"]|^import\s*['"]([^'"]+)['"]/gm,
    DINAMICA = /\bimport\(\s*['"]([^'"]+)['"]\s*\)/g;

/** I moduli di una cartella con le loro importazioni: subito (`statiche`) oppure quando servono (`tutte`). */
export function leggiModuli(cartella = 'src') {
    const moduli = new Map(),
        file = fs
            .readdirSync(path.join(radice, cartella), { recursive: true })
            .map(f => path.posix.join(cartella, f.split(path.sep).join('/')))
            .filter(f => f.endsWith('.js'))
            .sort();
    for (const f of file) {
        const testo = fs.readFileSync(path.join(radice, f), 'utf8'),
            verso = p => path.posix.join(path.posix.dirname(f), p),
            statiche = [...testo.matchAll(STATICA)].map(m => verso(m[1] ?? m[2])),
            dinamiche = [...testo.matchAll(DINAMICA)].map(m => verso(m[1]));
        moduli.set(f, { statiche, tutte: [...statiche, ...dinamiche] });
    }
    return moduli;
}

/** Il primo giro di importazioni che si trova, come elenco di moduli; null se non ce ne sono. */
export function giro(moduli) {
    const stato = new Map(),
        via = [];
    const visita = f => {
        if (stato.get(f) === 'chiuso') return null;
        if (stato.get(f) === 'aperto') return [...via.slice(via.indexOf(f)), f];
        stato.set(f, 'aperto');
        via.push(f);
        for (const g of moduli.get(f)?.statiche || []) {
            const trovato = visita(g);
            if (trovato) return trovato;
        }
        via.pop();
        stato.set(f, 'chiuso');
        return null;
    };
    for (const f of moduli.keys()) {
        const trovato = visita(f);
        if (trovato) return trovato;
    }
    return null;
}

/** Tutto ciò che non va, una riga per problema. */
export function problemi(moduli = leggiModuli(), ingressi = INGRESSI) {
    const esito = [];
    for (const [f, { tutte }] of moduli)
        for (const g of tutte)
            if (g.startsWith('src/') && !moduli.has(g)) esito.push(`${f} importa ${g}, che non esiste`);
    for (const { cartella, da, chi } of CONFINI)
        for (const [f, { tutte }] of moduli)
            for (const g of tutte)
                if ((da && f.startsWith(cartella) && !da.test(g)) || (chi && g.startsWith(cartella) && !chi.test(f)))
                    esito.push(`${f} importa ${g}: fuori dai confini di ${cartella}`);
    const cerchio = giro(moduli);
    if (cerchio) esito.push('giro di importazioni: ' + cerchio.join(' → '));
    const raggiunti = new Set(),
        coda = [...ingressi];
    while (coda.length) {
        const f = coda.pop();
        if (raggiunti.has(f)) continue;
        raggiunti.add(f);
        coda.push(...(moduli.get(f)?.tutte || []));
    }
    for (const f of moduli.keys()) if (!raggiunti.has(f)) esito.push(`${f} non è usato da nessuna pagina`);
    return esito;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
    const moduli = leggiModuli(),
        trovati = problemi(moduli);
    trovati.forEach(p => console.error('✖ ' + p));
    console.log(trovati.length ? `${trovati.length} problemi` : `${moduli.size} moduli collegati bene`);
    process.exitCode = trovati.length ? 1 : 0;
}
