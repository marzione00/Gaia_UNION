/** I polinomi di Taylor: quanto si allarga la zona in cui il polinomio imita la funzione, grado dopo grado. */
import { inTeX, polinomio, taylor } from '../../analisi.js';
import { numero, numeroTeX } from '../../calcolo.js';
import { altezza, Piano } from '../piano.js';

export const titolo = 'Polinomi di Taylor: grado ed errore';
export const predefiniti = { f: 'sin(x)', x: [-7, 7], y: [-2.5, 2.5], c: 0, grado: 1, punto: 1.5 };

/** Scarto sotto il quale funzione e polinomio, nel disegno, si confondono. */
const VICINI = 0.05,
    NULLO = 1e-12,
    /** Oltre tanti termini la formula si abbrevia con i puntini. */
    TERMINI = 5;

const n4 = x => numero(x, 4),
    conSegno = x => (x < 0 ? '' : '+') + numeroTeX(x, 4);

/** Un termine a·(x−c)^j con il suo segno davanti; un coefficiente uno si sottintende. */
function termineTeX(a, j, base) {
    if (Math.abs(a) < NULLO) return '';
    if (j === 0) return conSegno(a);
    const unitario = Math.abs(Math.abs(a) - 1) < NULLO;
    return `${unitario ? (a < 0 ? '-' : '+') : conSegno(a) + '\\,'}${base}${j > 1 ? `^{${j}}` : ''}`;
}

function polinomioTeX(coefficienti, c) {
    const base = c === 0 ? 'x' : `(x${conSegno(-c)})`,
        scritti = coefficienti.map((a, j) => termineTeX(a, j, base)).filter(Boolean),
        corti = scritti.length > TERMINI ? [...scritti.slice(0, TERMINI - 1), '+\\dots', scritti.at(-1)] : scritti;
    return corti.join('').replace(/^\+/, '') || '0';
}

/** Uno scarto anche piccolissimo, con la potenza di dieci quando serve. */
function scrittoScarto(e) {
    if (e === 0 || Math.abs(e) < 1e-15) return '0';
    if (Math.abs(e) >= 5e-5) return n4(e);
    const [cifre, esponente] = e.toExponential(1).split('e');
    return `${numero(Number(cifre), 1)} · 10^${Number(esponente)}`.replaceAll('-', '−');
}

export function apri(q) {
    const { conf } = q;
    let grado = conf.grado,
        x = conf.punto;
    const gradi = q.corsa('grado del polinomio', grado, {
            min: 0,
            max: conf.massimo || 12,
            al: v => (grado = v)
        }),
        punto = q.corsa('punto x', x, {
            min: conf.x[0],
            max: conf.x[1],
            passo: (conf.x[1] - conf.x[0]) / 200,
            scritto: v => numero(v, 3),
            al: v => (x = v)
        });
    const coefficienti = () => taylor(q.albero, conf.c, grado);

    /** Fin dove, a sinistra e a destra di c, funzione e polinomio restano vicini. */
    function zonaVicina(p) {
        const verso = segno => {
            const massimo = segno < 0 ? conf.c - conf.x[0] : conf.x[1] - conf.c;
            let d = 0;
            while (d < massimo && Math.abs(q.f(conf.c + segno * d) - p(conf.c + segno * d)) < VICINI)
                d += massimo / 400;
            return conf.c + segno * Math.min(d, massimo);
        };
        return [verso(-1), verso(1)];
    }

    function disegna() {
        const piano = new Piano(conf.x, conf.y || altezza(q.f, ...conf.x)),
            p = polinomio(coefficienti(), conf.c),
            y = q.f(x),
            z = p(x),
            scarto = y - z,
            zona = zonaVicina(p),
            fine = { passi: 700 };
        q.conti([
            ['valore della funzione', n4(y)],
            ['valore del polinomio', n4(z)],
            ['scarto in x', scrittoScarto(scarto)],
            ['zona con scarto sotto 0,05', zona.map(v => numero(v)).join(' … ')]
        ]);
        return {
            figura: [
                piano.assi(),
                piano.dentro(
                    piano.rettangolo(...zona, piano.y0, piano.y1, 'fascia-x'),
                    piano.curva(q.f, 'curva', fine),
                    piano.curva(p, 'secante spessa', fine),
                    piano.linea([x, y], [x, z], 'scarto'),
                    piano.punto(x, z, 'punto'),
                    piano.punto(x, y, 'punto forte'),
                    piano.punto(conf.c, q.f(conf.c), 'buco')
                )
            ],
            bene: Math.abs(scarto) < 0.001,
            frase: `In x = ${numero(x, 3)} il polinomio di grado ${grado} dà ${n4(z)}, la funzione ${n4(y)}: lo scarto è ${Math.abs(scarto) < 5e-5 ? 'minore di un decimillesimo' : n4(Math.abs(scarto))}.`
        };
    }

    return {
        disegna,
        riparti() {
            x = conf.punto;
            grado = conf.grado;
            punto.scrivi(x);
            gradi.scrivi(grado);
        },
        scritta: () => `f(x)=${inTeX(q.albero)},\\quad P_{${grado}}(x)=${polinomioTeX(coefficienti(), conf.c)}`,
        stato: () => ({ grado, x, scarto: q.f(x) - polinomio(coefficienti(), conf.c)(x) })
    };
}
