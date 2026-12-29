/** Una frase in cui ogni parola interroga le altre: la domanda di chi chiede, le chiavi di chi risponde, i pesi che ne escono.
 * Le descrizioni delle parole sono scritte a mano, con quattro numeri dal significato dichiarato. */
import { numero } from '../../calcolo.js';
import { attenzione, per } from '../../neurali.js';
import { casella, sv } from '../comune.js';
import { toccato } from '../piano.js';
import { percento } from '../punti.js';

export const titolo = 'Meccanismo di attenzione: domande, chiavi, pesi';
export const predefiniti = { testa: 'oggetto', chi: 'rimando', forza: 1, cieca: false };
export const FRASE = 'la gatta vide una mela e la mangiò';
/** Che parte fa ogni parola della frase, nello stesso ordine. */
export const PARTI = 'altro animale azione altro cosa altro rimando azione';
export const VOCI = ['è un animale', 'è una cosa', 'è un’azione', 'rimanda ad altro'];
/** Quattro numeri per parola: quanto è animale, cosa, azione, rimando. */
const DESCRIZIONI = {
    animale: [1, 0.2, 0, 0],
    cosa: [0, 1, 0, 0],
    azione: [0, 0, 1, 0],
    rimando: [0.1, 0.3, 0, 1],
    altro: [0, 0, 0, 0.1]
};
/** Le due teste: come una descrizione diventa domanda e come diventa chiave. Le righe seguono le quattro voci. */
export const TESTE = {
    /** chi compie l'azione: un'azione cerca un animale */
    soggetto: {
        Q: [
            [0, 0],
            [0, 0],
            [4, 0],
            [0, 0]
        ],
        K: [
            [1, 0],
            [0, 0],
            [0, 0],
            [0, 1]
        ]
    },
    /** a che cosa ci si riferisce: un rimando cerca una cosa */
    oggetto: {
        Q: [
            [0, 0],
            [0, 0],
            [0, 0],
            [0, 4]
        ],
        K: [
            [0, 0],
            [0, 1],
            [0, 0],
            [0, 0]
        ]
    }
};
/** Tutti i conti di una testa sulla frase. */
export function testa(quale, { forza = 1, cieca = false } = {}) {
    const X = PARTI.split(' ').map(p => DESCRIZIONI[p] ?? DESCRIZIONI.altro),
        { Q, K } = TESTE[quale],
        domande = per(X, Q).map(r => r.map(v => v * forza)),
        chiavi = per(X, K);
    return { X, domande, chiavi, ...attenzione(domande, chiavi, X, { cieca }) };
}

export function apri(q) {
    const { conf } = q,
        parola = FRASE.split(' '),
        n = parola.length,
        /** La configurazione nomina la parte, perché nelle due lingue le parole stanno in posti diversi. */
        posto = () => PARTI.split(' ').lastIndexOf(conf.chi),
        LATO = 25,
        [X0, Y0] = [70, 84];
    let { forza, cieca } = conf,
        chi = posto();
    const cf = q.corsa('forza delle domande', forza, {
            min: 0,
            max: 3,
            passo: 0.1,
            scritto: v => numero(v, 1),
            al: v => (forza = v)
        }),
        cc = q.corsa('chi chiede', chi, { min: 0, max: n - 1, scritto: v => parola[v], al: v => (chi = v) }),
        spunta = casella('Guardare soltanto indietro', cieca, v => {
            cieca = v;
            q.mostra();
        });
    q.aggiungi(spunta);
    const conti = () => testa(conf.testa, { forza, cieca });
    return {
        disegna() {
            const { X, pesi, domande, chiavi, confronti, esce } = conti(),
                p = pesi[chi],
                capo = p.indexOf(Math.max(...p)),
                pari = Math.max(...p) - Math.min(...p.filter((_, j) => !cieca || j <= chi)) < 0.01,
                scritto = v => `(${v.map(x => numero(x, 1)).join('; ')})`;
            q.conti([
                [`domanda di «${parola[chi]}»`, scritto(domande[chi])],
                [`chiave di «${parola[capo]}»`, scritto(chiavi[capo])],
                ['confronto fra le due', numero(confronti[chi][capo], 2)],
                ['peso che ne esce', percento(p[capo])],
                ...VOCI.map((v, k) => [`dopo, «${parola[chi]}» ${v}`, numero(X[chi][k] + esce[chi][k], 2)])
            ]);
            return {
                figura: [
                    ...parola.flatMap((w, k) => [
                        sv(
                            'text',
                            {
                                x: X0 + k * LATO + 15,
                                y: Y0 - 8,
                                class: 'tacca sinistra',
                                transform: `rotate(-50 ${X0 + k * LATO + 15} ${Y0 - 8})`
                            },
                            w
                        ),
                        sv(
                            'text',
                            {
                                x: X0 - 8,
                                y: Y0 + k * LATO + 17,
                                class: `tacca destra ${k === chi ? 'nome-tappa' : ''}`
                            },
                            w
                        )
                    ]),
                    ...pesi.flatMap((r, i) =>
                        r.map((v, j) =>
                            sv('rect', {
                                x: X0 + j * LATO,
                                y: Y0 + i * LATO,
                                width: LATO - 1.5,
                                height: LATO - 1.5,
                                class: `peso-attenzione ${cieca && j > i ? 'chiuso' : ''}`,
                                style: `--quanto:${v.toFixed(3)}`
                            })
                        )
                    ),
                    sv('rect', {
                        x: X0 - 1.5,
                        y: Y0 + chi * LATO - 1.5,
                        width: n * LATO + 1.5,
                        height: LATO + 1.5,
                        class: 'finestra-filtro'
                    }),
                    ...p.flatMap((v, j) => [
                        sv('text', { x: 338, y: Y0 + j * LATO + 17, class: 'tacca destra' }, parola[j]),
                        sv('rect', {
                            x: 344,
                            y: Y0 + j * LATO + 5,
                            width: Math.max(0.5, 66 * v).toFixed(1),
                            height: 14,
                            class: `quota ${j === capo && !pari ? 'tre' : 'spento'}`
                        }),
                        sv(
                            'text',
                            { x: 350 + 66 * v, y: Y0 + j * LATO + 17, class: 'tacca sinistra' },
                            v > 0.005 ? percento(v, 0) : ''
                        )
                    ]),
                    sv('text', { x: X0, y: 306, class: 'tacca sinistra' }, 'riga: chi chiede; colonna: chi risponde')
                ],
                alto: 316,
                toccato: { valori: rigaSotto },
                bene: !pari && p[capo] > 0.5,
                frase: pari
                    ? `«${parola[chi]}» in questa testa non chiede nulla di preciso: i pesi sono tutti uguali.`
                    : `«${parola[chi]}» raccoglie soprattutto da «${parola[capo]}», con peso ${percento(p[capo], 0)}.`
            };
        },
        tocca: ([riga]) => cc.scrivi((chi = riga)),
        riparti() {
            ({ forza, cieca } = conf);
            chi = posto();
            cf.scrivi(forza);
            cc.scrivi(chi);
            spunta.querySelector('input').checked = cieca;
        },
        stato: () => {
            const { pesi } = conti(),
                p = pesi[chi];
            return { testa: conf.testa, chi, forza, cieca, capo: p.indexOf(Math.max(...p)), peso: Math.max(...p) };
        }
    };
    function rigaSotto(disegno, evento) {
        const [, y] = toccato(disegno, evento),
            k = Math.floor((y - Y0) / LATO);
        return k >= 0 && k < n ? [k] : null;
    }
}
