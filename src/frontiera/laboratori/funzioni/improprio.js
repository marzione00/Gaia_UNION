/** L'area sotto una curva che continua per sempre: cresce senza fine oppure si ferma a un valore. */
import { inTeX, integrale } from '../../analisi.js';
import { numero, numeroTeX } from '../../calcolo.js';
import { PER_POTENZE } from '../comune.js';
import { Piano } from '../piano.js';

export const titolo = 'Integrale improprio: convergenza e divergenza';
/** `limite` è il valore a cui l'area si avvicina, oppure null se cresce senza fine. */
export const predefiniti = { f: '1/x^2', a: 1, b: 4, fino: 1000, limite: 1 };

/** L'integrale fra a e b, con tratti che si allungano allontanandosi dall'origine. */
function areaFra(f, a, b) {
    let s = 0;
    for (let da = a, a2; da < b - 1e-12; da = a2) {
        a2 = Math.min(b, da * 1.5 + 0.5);
        s += integrale(f, da, a2, 24);
    }
    return s;
}

export function apri(q) {
    const { conf } = q;
    let b = conf.b;
    const fine = q.corsa('fine b', b, {
            min: Math.log10(conf.a + 0.1),
            max: Math.log10(conf.fino),
            passo: 0.01,
            ...PER_POTENZE,
            scritto: x => numero(x, 1),
            al: v => (b = v)
        }),
        area = () => areaFra(q.f, conf.a, b);

    function disegna() {
        const piano = new Piano([0, Math.max(6, b * 1.08)], conf.y || [0, q.f(conf.a) * 1.1]),
            trovata = area(),
            finita = conf.limite !== null,
            manca = conf.limite - trovata,
            fino = `Fino a b = ${numero(b, 1)} l’area vale ${numero(trovata, 4)}`,
            bordo = Array.from({ length: 481 }, (_, k) => {
                const x = conf.a + ((b - conf.a) * k) / 480;
                return [x, q.f(x)];
            });
        q.conti([
            ['area fra a e b', numero(trovata, 4)],
            ['altezza in b', numero(q.f(b), 6)],
            ...(finita
                ? [
                      ['valore limite', numero(conf.limite, 4)],
                      ['quanto manca', numero(manca, 5)]
                  ]
                : [])
        ]);
        return {
            figura: [
                piano.assi(),
                piano.dentro(
                    piano.spezzata([[conf.a, 0], ...bordo, [b, 0]], 'sotto', { chiusa: true }),
                    piano.curva(q.f, 'curva', { a: conf.a * 0.5, passi: 900 }),
                    piano.verticale(b, 'guida')
                )
            ],
            bene: finita && Math.abs(manca) < 0.01,
            frase: finita
                ? `${fino}: mancano ${numero(manca, 4)} al valore ${numero(conf.limite, 4)}.`
                : `${fino}, e continua a crescere: spostando b cresce oltre ogni valore.`
        };
    }

    return {
        disegna,
        riparti() {
            b = conf.b;
            fine.scrivi(b);
        },
        scritta: () =>
            `\\int_{${numeroTeX(conf.a, 3)}}^{${numeroTeX(b, 1)}}${inTeX(q.albero)}\\,dx=${numeroTeX(area(), 4)}`,
        stato: () => ({ b, area: area() })
    };
}
