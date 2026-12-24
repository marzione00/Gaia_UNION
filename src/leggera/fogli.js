/** La pagina della versione leggera: dove si scrive, come si compongono le formule, il diario. */
import { loadMathJax } from '../book/reader.js';
import { store as bankStore } from '../quiz/banche.js';
import { moduloPer, registraNomi } from '../quiz/padronanza.js';
import { openStore } from '../store.js';

export const main = document.querySelector('#contenuto'),
    annuncio = document.querySelector('#annuncio');

export const json = async p => {
    const r = await fetch(p);
    if (!r.ok) throw Error('Risorsa mancante: ' + p);
    return r.json();
};

export const testo = async p => {
    const r = await fetch(p);
    if (!r.ok) throw Error('Risorsa mancante: ' + p);
    return r.text();
};

export const diario = openStore(),
    banche = bankStore(json),
    oggi = () => new Date().toISOString().slice(0, 10);

export const DISCIPLINE = [
    ['math-', 'Matematica'],
    ['physics-', 'Fisica'],
    ['chemistry-', 'Chimica'],
    ['biology-', 'Biologia']
];

export const num = v => String(v).replace('.', ',').replace('-', '−'),
    aCaso = () => Math.floor(Math.random() * 1e6);

export const base = location.href.replace(/[?#].*$/, '').replace(/leggera(\.html)?$/, '');

/** Ciò che la versione leggera carica una volta sola, e la funzione che apre la pagina scritta nell'indirizzo. */
export const sito = { catalogo: null, capitoli: null, lettore: null, scaffale: null, frontiera: null, vai: null };

export let indiceModuli = null,
    composizione = Promise.resolve();

export const di = s => {
    annuncio.textContent = '';
    setTimeout(() => {
        annuncio.textContent = s;
    }, 60);
};

export const titoloDi = u => sito.catalogo.modules.find(m => m.id === u)?.title || u;

export const viaModulo = (indice, u, c) => {
    const m = moduloPer(indice, u, c);
    return m ? { titolo: m.titolo, href: `#/moduli?unit=${m.key.replace('/', '&m=')}` } : null;
};

/** Una formula più larga della sua riga, sul telefono, scorre da sola di lato invece di uscire dallo schermo. */
function formuleLarghe(nodo) {
    for (const c of nodo.querySelectorAll('mjx-container')) {
        const riga = c.closest('p,span,li,td') || nodo;
        if (
            (c.getBoundingClientRect().width > riga.clientWidth && riga.clientWidth) ||
            c.getBoundingClientRect().right > innerWidth
        )
            c.classList.add('larga');
    }
}

/** Compone le formule di un nodo, un nodo alla volta; senza il compositore il testo resta leggibile in TeX. */
export function componi(nodo) {
    if (!/\$[^$]+\$/.test(nodo.textContent)) return Promise.resolve();
    return (composizione = composizione
        .then(async () => {
            const compositore = await loadMathJax();
            // Mentre il compositore arrivava la pagina può essere cambiata: un nodo già tolto non ha più misure.
            if (!nodo.isConnected) return;
            await compositore.typesetPromise([nodo]);
            formuleLarghe(nodo);
        })
        .catch(err => console.warn('GAIA leggera:', err.message)));
}

/** Scrive una pagina. Le formule si compongono dopo, così i pulsanti rispondono subito. */
export function mostra(titolo, contenuto) {
    document.title = titolo + ' · GAIA';
    main.innerHTML = contenuto;
    main.focus({ preventScroll: true });
    scrollTo(0, 0);
    const corpo = document.createElement('div');
    corpo.append(...main.childNodes);
    main.append(corpo);
    componi(corpo);
}

export const segnaLetto = k => {
    if (!diario.data.read.includes(k)) {
        diario.data.read.push(k);
        diario.save();
    }
};

export const alto = () => document.querySelector('.testa').offsetHeight;

export async function moduli() {
    return (indiceModuli ||= registraNomi(await json('content/moduli/index.json')));
}

/** Le banche di un ambito, tutte: con una di meno lo stesso seme darebbe altri quesiti. */
export async function carica(ambito, avanzati) {
    const l = await banche.need(ambito, avanzati),
        n = banche.manca(ambito, avanzati).length;
    if (n)
        throw Error(
            n === 1
                ? 'Una banca dei quesiti è irraggiungibile: controlla la connessione.'
                : `${n} banche dei quesiti sono irraggiungibili: controlla la connessione.`
        );
    return l;
}
