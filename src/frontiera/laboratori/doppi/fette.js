/** Lo stesso integrale affettato in due direzioni: in alto la regione con una fetta, in basso l'area della sezione che
 * varia con la posizione. L'area sotto quella curva è l'integrale doppio, qualunque sia l'ordine. */
import { doppio, funzione, inTeX, sezione } from '../../analisi.js';
import { numero } from '../../calcolo.js';
import { fraEstremi, scelta } from '../comune.js';
import { altezza, Piano } from '../piano.js';
import { mappa, pianoUguale } from '../livelli/mappa.js';

export const titolo = 'Regioni semplici: integrazione per fette';
/** La regione detta due volte: fra due curve in funzione di x, e in `altra` fra due curve in funzione di y. */
export const predefiniti = {
    f: 'x*y',
    x: [0, 1],
    sotto: 'x^2',
    sopra: 'x',
    altra: { y: [0, 1], sinistra: 'y', destra: 'sqrt(y)' },
    finestra: [-0.35, 1.35],
    cy: 0.5,
    da: 0.5
};

const n3 = x => numero(x, 3),
    n4 = x => numero(x, 4),
    PUNTI = 160;

export function apri(q) {
    const { conf } = q;
    let ordine = 'y',
        parte = conf.da,
        P = null,
        terreno = [],
        modi = {};
    /** Per ciascun ordine: i limiti della posizione, le due curve che chiudono la fetta, l'area della sezione. */
    const prepara = () => {
        P = pianoUguale(conf.finestra, conf.cy, { basso: 288 });
        terreno = mappa(P, q.f, { quante: 8 });
        const modo = (limiti, da, a, f, nome) => {
            const [inizio, fine] = [da, a].map(c => funzione(c, nome));
            return { limiti, inizio, fine, tex: [da, a], area: sezione(f, inizio, fine), f };
        };
        modi = {
            y: modo(conf.x, conf.sotto, conf.sopra, q.f, 'x'),
            x: modo(conf.altra.y, conf.altra.sinistra, conf.altra.destra, (y, x) => q.f(x, y), 'y')
        };
        for (const m of Object.values(modi)) m.totale = doppio(m.f, m.limiti, m.inizio, m.fine);
    };
    prepara();
    const posto = () => {
        const [a, b] = modi[ordine].limiti;
        return a + (b - a) * parte;
    };
    const corsaPosto = q.corsa('posizione della fetta', parte, {
        ...fraEstremi(() => [0, 1]),
        scritto: () => n3(posto()),
        al: v => (parte = v)
    });
    q.comandi.append(
        scelta(
            'Prima si integra in',
            [
                ['y', 'y'],
                ['x', 'x']
            ],
            ordine,
            v => {
                ordine = v;
                corsaPosto.scrivi(parte);
                q.mostra();
            }
        )
    );

    /** Il contorno della regione, percorso lungo le due curve di `y`. */
    function regione() {
        const { limiti, inizio, fine } = modi.y,
            ascisse = Array.from({ length: PUNTI + 1 }, (_, k) => limiti[0] + ((limiti[1] - limiti[0]) * k) / PUNTI);
        return [...ascisse.map(x => [x, inizio(x)]), ...ascisse.reverse().map(x => [x, fine(x)])];
    }

    function disegna() {
        const m = modi[ordine],
            [a, b] = m.limiti,
            s = posto(),
            capi = [m.inizio(s), m.fine(s)].map(z => (ordine === 'y' ? [s, z] : [z, s])),
            finora = doppio(m.f, [a, s], m.inizio, m.fine, 40),
            S = new Piano([a, b], altezza(m.area, a, b, 0.16), { alto: 330, basso: 440 }),
            riempi = [
                [a, 0],
                ...Array.from({ length: 81 }, (_, k) => a + ((s - a) * k) / 80).map(z => [z, m.area(z)]),
                [s, 0]
            ];
        q.conti([
            ['la fetta va da', n3(m.inizio(s))],
            ['fino a', n3(m.fine(s))],
            ['area della sezione', n4(m.area(s))],
            ['volume fin qui', n4(finora)],
            ['integrale doppio', n4(m.totale)]
        ]);
        return {
            figura: [
                P.dentro(
                    ...terreno,
                    P.spezzata(regione(), 'regione', { chiusa: true }),
                    P.linea(...capi, 'fetta'),
                    ...capi.map(([x, y]) => P.punto(x, y, 'punto forte'))
                ),
                P.assi().filter(e => e.tagName === 'text'),
                S.assi({ ny: 3 }),
                S.dentro(
                    S.spezzata(riempi, 'sotto', { chiusa: true }),
                    S.curva(m.area, 'curva'),
                    S.punto(s, m.area(s), 'punto forte')
                )
            ],
            bene: parte > 0.999,
            frase:
                parte > 0.999
                    ? `Passate tutte le fette il volume è ${n4(m.totale)}, lo stesso nei due ordini.`
                    : ordine === 'y'
                      ? `In x = ${n3(s)} la fetta verticale ha area ${n4(m.area(s))}; quelle già passate sommano ${n4(finora)}.`
                      : `In y = ${n3(s)} la fetta orizzontale ha area ${n4(m.area(s))}; quelle già passate sommano ${n4(finora)}.`
        };
    }

    return {
        disegna,
        riparti() {
            parte = conf.da;
            prepara();
            corsaPosto.scrivi(parte);
        },
        scritta() {
            const m = modi[ordine],
                [da, a] = m.tex.map(inTeX),
                [c, d] = m.limiti.map(v => inTeX(String(v)));
            return `\\int_{${c}}^{${d}}\\int_{${da}}^{${a}}${inTeX(q.albero)}\\,d${ordine}\\,d${ordine === 'y' ? 'x' : 'y'}`;
        },
        stato: () => ({ ordine, posto: posto(), totali: { y: modi.y.totale, x: modi.x.totale } })
    };
}
