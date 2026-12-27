/** Una o più righe attraversano le fasi di un compilatore: caratteri, pezzi, albero, nomi, codice con un'operazione per riga,
 * istruzioni per una macchina a pila. Uno sbaglio si ferma alla prima fase capace di accorgersene. */
import { compila, scriviRiga } from '../../software.js';
import { el, sv } from '../comune.js';
import { LARGO } from '../piano.js';
import { scriviPasso } from './scritto.js';

export const titolo = 'Dal testo alle istruzioni';
export const predefiniti = { codice: 'y = a * 3 + b', noti: ['a', 'b'], passo: 0 };

const FASI = [
        ['testo', 'Il testo è una fila di caratteri, spazi compresi.'],
        [
            'pezzi',
            'La fila di caratteri diventa una fila di pezzi: nomi, numeri, segni. Gli spazi hanno finito il loro lavoro.'
        ],
        ['albero', 'I pezzi si raccolgono in un albero: chi sta più in basso si calcola prima.'],
        [
            'nomi',
            'Ogni nome letto deve avere già un valore: qui si guarda il significato, che l’albero da solo non controlla.'
        ],
        ['tre', 'Ogni riga fa una sola operazione, e i risultati di passaggio ricevono un nome.'],
        ['pila', 'Le istruzioni di una macchina che tiene i valori in una pila.']
    ],
    CHI = {
        pezzi: 'Si ferma alla lettura dei pezzi',
        albero: 'Si ferma alla costruzione dell’albero',
        nomi: 'Si ferma al controllo dei nomi',
        tre: 'Si ferma alla traduzione',
        pila: 'Si ferma alla traduzione'
    };
/** Il genere di un pezzo: il colore del cartellino e come si chiama. */
const GENERI = { nome: { detto: 'nome' } },
    SEGNO = { classe: 'di-segno', detto: 'segno' },
    NUMERO = { classe: 'di-numero', detto: 'numero' },
    cartellino = (s, { classe = '', detto }) =>
        el('span', { class: classe }, el('b', {}, String(s)), el('small', {}, detto));
const quanteFoglie = n => (n.figli.length ? n.figli.reduce((s, f) => s + quanteFoglie(f), 0) : 1),
    profondo = n => 1 + Math.max(0, ...n.figli.map(profondo));

/** Gli alberi delle righe, uno accanto all'altro. */
function disegna(alberi) {
    const foglie = alberi.reduce((s, a) => s + quanteFoglie(a), 0),
        largo = Math.min(76, (LARGO - 16) / foglie),
        x0 = (LARGO - largo * foglie) / 2,
        figura = [];
    let f = 0;
    const metti = (n, livello) => {
        const y = 30 + livello * 56,
            figli = n.figli.map(c => metti(c, livello + 1)),
            x = figli.length ? (figli[0].x + figli.at(-1).x) / 2 : x0 + (f++ + 0.5) * largo;
        figli.forEach(c => figura.unshift(sv('line', { x1: x, y1: y, x2: c.x, y2: c.y, class: 'ramo-albero' })));
        const w = Math.max(32, 14 + 8.6 * n.s.length);
        figura.push(
            sv(
                'g',
                { class: `nodo-sintassi ${figli.length ? '' : 'foglia'}` },
                sv('rect', { x: x - w / 2, y: y - 15, width: w, height: 30, rx: figli.length ? 15 : 6 }),
                sv('text', { x, y: y + 5 }, n.s)
            )
        );
        return { x, y };
    };
    alberi.forEach(a => metti(a, 0));
    return { figura, alto: 60 + 56 * (Math.max(...alberi.map(profondo)) - 1) };
}

export function apri(q) {
    const { conf } = q;
    let C, ultima;
    const P = q.passi({ ritmo: 1500, nome: 'Fasi' }),
        testo = el('input', {
            type: 'text',
            class: 'lab-termine-scritto',
            spellcheck: 'false',
            autocapitalize: 'none',
            autocomplete: 'off',
            'aria-label': 'Riga da tradurre',
            oninput: () => {
                calcola(P.i);
                q.mostra();
            }
        }),
        via = q.aggiungi(el('div', { class: 'lab-fasi' }), 'sotto');
    q.comandi.append(el('label', { class: 'lab-campo riga-lunga' }, el('span', {}, 'Riga da tradurre'), testo));
    function calcola(da) {
        C = compila(testo.value.replaceAll('; ', '\n'), conf.noti);
        ultima = C.guasto ? FASI.findIndex(([f]) => f === C.guasto.fase) : FASI.length - 1;
        P.nuovi(ultima + 1, Math.min(da, ultima));
    }
    function parti() {
        testo.value = conf.codice.replaceAll('\n', '; ');
        calcola(conf.passo);
    }
    parti();
    const VISTE = {
        testo: () =>
            el(
                'p',
                { class: 'caratteri' },
                [...testo.value].map(c => el('i', {}, c === ' ' ? '␣' : c))
            ),
        pezzi: () =>
            el(
                'p',
                { class: 'pezzi' },
                C.pezzi.map(p => cartellino(p.v ?? p.tipo, GENERI[p.tipo] ?? (p.v === undefined ? SEGNO : NUMERO)))
            ),
        nomi: () =>
            el(
                'p',
                { class: 'pezzi' },
                C.nomi.map(n => cartellino(n, { detto: conf.noti.includes(n) ? 'c’era già' : 'nuovo' }))
            ),
        tre: () =>
            el(
                'ol',
                { class: 'lab-codice' },
                C.tre.map(r => el('li', {}, el('code', {}, scriviRiga(r))))
            ),
        pila: () =>
            el(
                'ol',
                { class: 'lab-codice' },
                C.pila.map(i => el('li', {}, el('code', {}, scriviPasso(i))))
            )
    };
    return {
        disegna() {
            const [fase, spiega] = FASI[P.i],
                fermo = C.guasto && P.i === ultima,
                albero = !fermo && P.i >= 2 && C.alberi ? disegna(C.alberi) : null;
            via.replaceChildren(...(!fermo && VISTE[fase] ? [VISTE[fase]()] : []));
            q.conti([
                ['fase', `${P.i + 1} di ${FASI.length}`],
                ['pezzi letti', C.pezzi ? String(C.pezzi.length) : '…'],
                ['istruzioni', C.pila ? String(C.pila.length) : '…']
            ]);
            return {
                figura: albero?.figura ?? null,
                alto: albero?.alto,
                bene: P.i === FASI.length - 1 && !C.guasto,
                frase: fermo ? `${CHI[C.guasto.fase]}: ${C.guasto.motivo}.` : spiega
            };
        },
        riparti: parti,
        stato: () => ({
            fase: FASI[P.i][0],
            guasto: C.guasto?.fase ?? null,
            tre: C.tre?.map(scriviRiga) ?? null,
            pila: C.pila?.length ?? null
        })
    };
}
