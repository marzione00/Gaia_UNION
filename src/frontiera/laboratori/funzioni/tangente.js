/** La derivata come pendenza: la secante per due punti che si avvicinano. */
import { derivata } from '../../analisi.js';
import { numero } from '../../calcolo.js';
import { casella } from '../comune.js';
import { altezza, Piano } from '../piano.js';

export const titolo = 'Derivata: la secante che si avvicina';
export const predefiniti = { f: 'x^2', x: [-3, 3], c: 1, h: 1.5 };

const n4 = x => numero(x, 4),
    n3 = x => numero(x, 3);

export function apri(q) {
    const { conf } = q,
        largo = conf.x[1] - conf.x[0];
    let c = conf.c,
        h = conf.h,
        conTangente = !!conf.tangente;
    const punto = q.corsa('punto x', c, {
            min: conf.x[0],
            max: conf.x[1],
            passo: largo / 120,
            scritto: n3,
            al: v => (c = v)
        }),
        passo = q.corsa('distanza h', h, {
            min: -3,
            max: Math.log10(largo / 2),
            passo: 0.02,
            da: x => 10 ** x,
            a: x => Math.log10(Math.abs(x)),
            scritto: n3,
            al: v => (h = v)
        });
    q.comandi.append(
        casella('Retta tangente', conTangente, x => {
            conTangente = x;
            q.mostra();
        })
    );

    function disegna() {
        const piano = new Piano(conf.x, conf.y || altezza(q.f, ...conf.x)),
            y = q.f(c),
            z = q.f(c + h),
            secante = (z - y) / h,
            d = derivata(q.albero, c),
            esiste = Number.isFinite(d),
            retta = (pendenza, classe) => {
                const alta = x => y + pendenza * (x - c);
                return piano.linea([piano.x0, alta(piano.x0)], [piano.x1, alta(piano.x1)], classe);
            };
        q.conti([
            ['pendenza della secante', n4(secante)],
            ['derivata nel punto', esiste ? n4(d) : 'assente'],
            ['differenza fra le due', esiste ? n4(secante - d) : 'assente']
        ]);
        return {
            figura: [
                piano.assi(),
                piano.dentro(
                    piano.curva(q.f, 'curva'),
                    Number.isFinite(secante) && retta(secante, 'secante'),
                    conTangente && esiste && retta(d, 'migliore'),
                    piano.linea([c, y], [c + h, y], 'cateto'),
                    piano.linea([c + h, y], [c + h, z], 'cateto'),
                    piano.punto(c + h, z, 'punto'),
                    piano.punto(c, y, 'punto forte')
                )
            ],
            bene: esiste && Math.abs(secante - d) < 0.005 * Math.max(1, Math.abs(d)),
            frase:
                `Fra x = ${n3(c)} e x = ${n3(c + h)} la funzione cambia di ${n4(z - y)}: la secante ha pendenza ${n4(secante)}.` +
                (esiste ? ` La derivata vale ${n4(d)}.` : ' In questo punto la derivata manca.')
        };
    }

    return {
        disegna,
        riparti() {
            c = conf.c;
            h = conf.h;
            punto.scrivi(c);
            passo.scrivi(h);
        },
        stato: () => ({ c, h, secante: (q.f(c + h) - q.f(c)) / h, derivata: derivata(q.albero, c) })
    };
}
