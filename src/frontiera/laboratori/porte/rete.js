/** Un circuito di porte: si toccano gli ingressi, i fili accesi mostrano dove passa il segnale. */
import { livelli, propaga, RETI, righe } from '../../sistemi.js';
import { el, sv } from '../comune.js';
import { LARGO, toccato } from '../piano.js';
import { filo, nodo, simbolo, uscitaDi } from './simboli.js';

export const titolo = 'Reti combinatorie: propagazione dei segnali';
export const predefiniti = { rete: 'sommatore', valori: undefined, ritardi: false };

const ALTO = 300,
    X = x => 52 + (x / 100) * (LARGO - 128),
    Y = y => 34 + (y / 100) * (ALTO - 74),
    /** I fili che hanno un nome per esteso. */
    NOMI = { somma: 'somma', riporto: 'riporto' },
    /** Che cosa dice ogni circuito quando è acceso così. */
    FRASI = {
        scelta: f =>
            f.s
                ? 'Il segnale s è acceso: passa b, e a resta fuori.'
                : 'Il segnale s è spento: passa a, e b resta fuori.',
        mezzo: f => `${f.a} + ${f.b} fa ${f.a + f.b}: in base due ${f.riporto}${f.somma}.`,
        sommatore: f => `${f.a} + ${f.b} + ${f.c} fa ${f.a + f.b + f.c}: in base due ${f.riporto}${f.somma}.`,
        decodificatore: f => `Gli ingressi scrivono ${2 * f.a + f.b}: si accende soltanto l’uscita u${2 * f.a + f.b}.`,
        nand: f =>
            f.y ? 'Gli ingressi sono diversi: l’uscita è accesa.' : 'Gli ingressi sono uguali: l’uscita è spenta.',
        ricorda: f =>
            f.s && f.r
                ? 'Accesi insieme: le due uscite si spengono tutte e due, e la memoria perde senso.'
                : f.s
                  ? 'Il comando s accende q.'
                  : f.r
                    ? 'Il comando r spegne q.'
                    : `Nessun comando: il circuito tiene il valore di prima, q = ${f.q}.`,
        chiavistello: f =>
            f.k
                ? `Il cancello k è aperto: q segue d, e ora vale ${f.q}.`
                : `Il cancello k è chiuso: q tiene ${f.q}, qualunque cosa faccia d.`
    };

export function apri(q) {
    const { conf } = q;
    let rete = RETI[conf.rete],
        fili = {},
        valori = {};
    const testa = el('tr'),
        corpo = el('tbody'),
        tavola = el('table', { class: 'lab-righe stretta' }, el('thead', {}, testa), corpo),
        ricorda = () => conf.rete === 'ricorda' || conf.rete === 'chiavistello';
    q.aggiungi(el('div', { class: 'lab-scorre' }, tavola));

    function leggi() {
        rete = RETI[conf.rete];
        fili = {};
        valori = Object.fromEntries(rete.ingressi.map((n, k) => [n, Number(conf.valori?.[k] ?? 0)]));
        tavola.parentElement.hidden = ricorda();
        testa.replaceChildren(
            ...rete.ingressi.map(n => el('th', { scope: 'col' }, n)),
            ...rete.uscite.map(n => el('th', { scope: 'col', class: 'forte' }, NOMI[n] ?? n))
        );
        aggiorna();
    }
    function aggiorna() {
        ({ fili } = propaga(rete, valori, ricorda() ? fili : {}));
    }
    const altezza = (n, k) => 30 + ((k + 0.5) / n) * (ALTO - 66);

    /** Ogni segnale ha la sua corsia verticale, così due fili diversi non si sovrappongono. */
    function disegno() {
        const L = livelli(rete),
            porte = Object.fromEntries(rete.porte.map(g => [g.nome, g])),
            parte = nome => {
                const g = porte[nome];
                return g
                    ? [X(g.posto[0]) + uscitaDi(g.tipo), Y(g.posto[1])]
                    : [34, altezza(rete.ingressi.length, rete.ingressi.indexOf(nome))];
            },
            corsie = {},
            tratti = [],
            giunti = [];
        for (const nome of [...rete.ingressi, ...rete.porte.map(g => g.nome)]) {
            const [x1, y1] = parte(nome),
                arrivi = rete.porte.flatMap(g =>
                    g.da.flatMap((d, i) =>
                        d === nome
                            ? [
                                  [
                                      X(g.posto[0]) - (g.tipo === 'non' ? 15 : 20),
                                      Y(g.posto[1]) + (i - (g.da.length - 1) / 2) * 16
                                  ]
                              ]
                            : []
                    )
                );
            if (!arrivi.length) continue;
            const vicino = Math.min(...arrivi.map(a => a[0]));
            // un filo che torna indietro passa sotto la porta e rientra da sinistra
            const indietro = vicino < x1;
            let piega = indietro ? x1 + 10 : x1 + 14;
            while (Object.keys(corsie).some(c => Math.abs(c - piega) < 9)) piega += 10;
            corsie[piega] = nome;
            const acceso = Boolean(fili[nome]);
            for (const [x2, y2] of arrivi)
                if (x2 > piega) tratti.push(filo([x1, y1], [x2, y2], piega, acceso));
                else {
                    const meta = (y1 + y2) / 2 + (y2 > y1 ? 6 : -6) * 1.4;
                    tratti.push(
                        sv('path', {
                            d: `M${x1} ${y1}H${piega}V${meta}H${x2 - 14}V${y2}H${x2}`,
                            class: `filo ${acceso ? 'vero' : ''}`
                        })
                    );
                }
            if (arrivi.length > 1 || rete.uscite.includes(nome)) giunti.push(nodo(piega, y1, acceso));
        }
        return [
            tratti,
            giunti,
            rete.uscite.map(u => {
                const [x, y] = parte(u);
                return [
                    sv('line', { x1: x, y1: y, x2: LARGO - 42, y2: y, class: `filo ${fili[u] ? 'vero' : ''}` }),
                    sv('circle', { cx: LARGO - 34, cy: y, r: 9, class: `lampada ${fili[u] ? 'vero' : ''}` }),
                    sv('text', { x: LARGO - 34, y: y - 15, class: 'nome-filo' }, NOMI[u] ?? u)
                ];
            }),
            rete.porte.map(g => [
                simbolo(g.tipo, X(g.posto[0]), Y(g.posto[1]), Boolean(fili[g.nome])),
                conf.ritardi && sv('text', { x: X(g.posto[0]) - 3, y: Y(g.posto[1]) + 5, class: 'ritardo' }, L[g.nome])
            ]),
            rete.ingressi.map((n, k) => {
                const y = altezza(rete.ingressi.length, k);
                return sv(
                    'g',
                    { class: `leva ${valori[n] ? 'vero' : ''}` },
                    sv('circle', { cx: 20, cy: y, r: 14 }),
                    sv('text', { x: 20, y: y + 5.5 }, valori[n]),
                    sv('text', { x: 20, y: y - 20, class: 'nome-filo' }, n)
                );
            })
        ];
    }
    function disegna() {
        const R = ricorda() ? [] : righe(rete);
        corpo.replaceChildren(
            ...R.map(({ dentro, fuori }) => {
                const qui = rete.ingressi.every(n => dentro[n] === valori[n]),
                    scegli = () => {
                        valori = { ...dentro };
                        aggiorna();
                        q.mostra();
                    };
                return el(
                    'tr',
                    {
                        tabindex: '0',
                        class: qui ? 'qui' : '',
                        'aria-selected': String(qui),
                        onclick: scegli,
                        onkeydown: e => {
                            if (e.key !== 'Enter' && e.key !== ' ') return;
                            e.preventDefault();
                            scegli();
                        }
                    },
                    rete.ingressi.map(n => el('td', { class: dentro[n] ? 'v' : 'f' }, String(dentro[n]))),
                    fuori.map(v => el('td', { class: `forte ${v ? 'v' : 'f'}` }, String(v)))
                );
            })
        );
        const L = livelli(rete);
        q.conti([
            ['porte', String(rete.porte.length)],
            ...(ricorda() ? [] : [['porte in fila, al massimo', String(Math.max(...rete.uscite.map(u => L[u])))]])
        ]);
        return {
            figura: disegno(),
            bene: false,
            frase: (FRASI[conf.rete] || (() => 'Tocca un ingresso per cambiarlo.'))(fili),
            toccato: {
                valori(svg, evento) {
                    const [x, y] = toccato(svg, evento),
                        k = rete.ingressi.findIndex((_, i) => Math.abs(y - altezza(rete.ingressi.length, i)) < 26);
                    return x < 56 && k >= 0 ? rete.ingressi[k] : null;
                }
            }
        };
    }
    leggi();
    return {
        disegna,
        riparti: leggi,
        tocca(nome) {
            valori = { ...valori, [nome]: 1 - valori[nome] };
            aggiorna();
        },
        stato: () => ({ valori, fili })
    };
}
