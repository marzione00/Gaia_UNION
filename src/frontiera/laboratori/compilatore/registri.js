/** I nomi di un tratto di codice e i registri: a sinistra quando ciascun nome è vivo, a destra il grafo di chi è vivo insieme,
 * colorato con tanti colori quanti sono i registri. */
import { leggiProgramma } from '../../algoritmi.js';
import { interferenze, registri, scriviRiga, treIndirizzi } from '../../software.js';
import { sv } from '../comune.js';
import { LARGO } from '../piano.js';
import { scritto } from './scritto.js';

export const titolo = 'Assegnazione dei registri: colorazione del grafo';
export const predefiniti = {
    codice: ['c = a + b', 'd = c * a', 'e = d - b', 'f = e + c', 'g = f * d'],
    escono: ['g'],
    registri: 3,
    passo: 0
};
const RIGA = 27;

export function apri(q) {
    const { conf } = q;
    let T, I, R, k;
    const cursore = q.corsa('Registri', conf.registri, {
            min: 1,
            max: 6,
            al: v => {
                k = v;
                colora(1e3);
            }
        }),
        P = q.passi({ ritmo: 900, nome: 'Passi della colorazione' }),
        mio = scritto('Righe da sistemare', testo => {
            prepara(testo.split('\n'));
            colora(0);
            q.mostra();
        });
    q.aggiungi(mio.nodo, 'sotto');
    function colora(da) {
        R = registri(I, k);
        P.nuovi(R.passi.length + 1, Math.min(da, R.passi.length));
    }
    function prepara(righe) {
        const nuove = treIndirizzi(leggiProgramma(righe.join('\n'))),
            grafo = interferenze(nuove, conf.escono);
        if (grafo.nomi.length > 12) throw new Error('troppi nomi per il disegno');
        [T, I] = [nuove, grafo];
    }
    function parti() {
        k = conf.registri;
        cursore.scrivi(k);
        mio.metti(conf.codice.join('\n'));
        prepara(conf.codice);
        colora(conf.passo);
    }
    parti();
    return {
        disegna() {
            const fatti = R.passi.slice(0, P.i),
                tolti = new Set(fatti.filter(p => p.fa === 'togli').map(p => p.n)),
                dati = Object.fromEntries(fatti.filter(p => p.fa === 'colora').map(p => [p.n, p.c])),
                ora = fatti.at(-1),
                fine = P.i === R.passi.length,
                n = I.nomi.length,
                sotto = 46 + (T.length + 1) * RIGA,
                largoVita = Math.min(22, 158 / n),
                x0 = 132,
                [cx, cy] = [LARGO - 80, Math.max(98, sotto / 2)],
                nodo = i => {
                    const a = (2 * Math.PI * i) / n - Math.PI / 2;
                    return [cx + 60 * Math.cos(a), cy + 74 * Math.sin(a)];
                },
                tinta = m =>
                    m in dati ? (dati[m] === null ? 'memoria' : `tinta-${dati[m]}`) : tolti.has(m) ? 'tolto' : '';
            q.conti([
                ['nomi', String(n)],
                ['vivi insieme al massimo', String(Math.max(...I.vivi.map(v => v.size)))],
                ['coppie in conflitto', String(I.archi.length)],
                ['in memoria', fine ? R.inMemoria.join(', ') || 'nessuno' : '…']
            ]);
            return {
                figura: [
                    T.map((riga, j) =>
                        sv('text', { x: 8, y: 46 + (j + 1) * RIGA - 9, class: 'riga-asse' }, scriviRiga(riga))
                    ),
                    I.nomi.map((m, i) => {
                        const x = x0 + i * largoVita;
                        return [
                            sv('text', { x: x + largoVita / 2, y: 24, class: 'testata' }, m),
                            // il tratto fra due righe, da prima della prima a dopo l'ultima
                            I.vivi.map(
                                (v, j) =>
                                    v.has(m) &&
                                    sv('rect', {
                                        x: x + 4,
                                        y: 34 + j * RIGA,
                                        width: largoVita - 8,
                                        height: RIGA + 0.5,
                                        class: `vita ${tinta(m)}`
                                    })
                            )
                        ];
                    }),
                    I.archi.map(([a, b]) => {
                        const [[xa, ya], [xb, yb]] = [a, b].map(m => nodo(I.nomi.indexOf(m))),
                            via = tolti.has(a) && !(a in dati) ? true : tolti.has(b) && !(b in dati);
                        return sv('line', { x1: xa, y1: ya, x2: xb, y2: yb, class: `arco-vita ${via ? 'via' : ''}` });
                    }),
                    I.nomi.map((m, i) => {
                        const [x, y] = nodo(i);
                        return sv(
                            'g',
                            { class: `nodo-vita ${tinta(m)} ${ora?.n === m && !fine ? 'qui' : ''}` },
                            sv('circle', { cx: x, cy: y, r: 14 }),
                            sv('text', { x, y: y + 5 }, m)
                        );
                    })
                ],
                alto: Math.max(sotto + 8, cy + 98),
                bene: fine && !R.inMemoria.length,
                frase: !ora
                    ? 'Una barra dice quando un nome serve ancora; due nomi vivi nello stesso momento sono uniti da un filo e vogliono registri diversi.'
                    : fine
                      ? R.inMemoria.length
                          ? `Con ${k} ${k === 1 ? 'registro' : 'registri'} qualcuno resta fuori: ${R.inMemoria.join(', ')} va in memoria.`
                          : `Bastano ${k} ${k === 1 ? 'registro' : 'registri'} per ${n} nomi: nomi legati da un filo hanno colori diversi.`
                      : ora.fa === 'togli'
                        ? ora.sperando
                            ? `Tutti hanno almeno ${k} vicini: si mette da parte ${ora.n}, sperando che alla fine un colore resti.`
                            : `${ora.n} ha ${ora.grado} vicini, meno di ${k}: un colore per lui ci sarà di sicuro, e si mette da parte.`
                        : ora.c === null
                          ? `Per ${ora.n} i colori sono finiti: andrà in memoria.`
                          : `${ora.n} torna e prende un colore che i suoi vicini non hanno.`
            };
        },
        riparti: parti,
        stato: () => ({ registri: k, passo: P.i, passi: R.passi.length, inMemoria: R.inMemoria, archi: I.archi.length })
    };
}
