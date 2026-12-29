/** Ogni termine dai due precedenti: i termini uno per uno, e la curva della formula chiusa che li attraversa. */
import { chiusa, ricorri } from '../../discreta.js';
import { numero } from '../../calcolo.js';
import { altezza, Piano } from '../piano.js';

export const titolo = 'Ricorrenze lineari del secondo ordine';
export const predefiniti = { p: 1, q: 1, inizio: [0, 1], quanti: 12 };

const n3 = x => numero(x, 3),
    segno = (v, lettera) =>
        (v < 0 ? '-' : '+') + (Math.abs(v) === 1 ? '' : String(Math.abs(v)).replace('.', '{,}')) + lettera;

export function apri(q) {
    const { conf } = q;
    let { p, q: b, quanti } = conf;
    const mezzi = { min: -3, max: 5, passo: 0.5, scritto: n3 },
        corsaP = q.corsa('peso del termine precedente', p, { ...mezzi, al: v => (p = v) }),
        corsaQ = q.corsa('peso di quello prima ancora', b, { ...mezzi, min: -6, al: v => (b = v) }),
        corsaN = q.corsa('termini', quanti, { min: 4, max: 24, al: v => (quanti = v) });

    function disegna() {
        const a = ricorri({ p, q: b, inizio: conf.inizio }, quanti),
            forma = chiusa({ p, q: b, inizio: conf.inizio }),
            f = x => (Number.isInteger(x) ? a[x] : NaN),
            P = new Piano(
                [-0.5, quanti - 0.5],
                altezza(k => a[Math.round(k)] ?? NaN, 0, quanti - 1, 0.1)
            ),
            rapporto = a.at(-1) / a.at(-2),
            [x, y] = forma.valori || [];
        q.conti([
            ['primi termini', a.slice(0, 8).map(n3).join('; ')],
            [
                'radici',
                forma.tipo === 'complesse'
                    ? `${n3(forma.parte)} ± ${n3(forma.immaginaria)}i`
                    : forma.tipo === 'doppia'
                      ? `${n3(x)}, doppia`
                      : `${n3(x)}; ${n3(y)}`
            ],
            ['ultimo rapporto', Number.isFinite(rapporto) ? n3(rapporto) : 'assente'],
            ['formula nell’ultimo posto', n3(forma.f(quanti - 1))]
        ]);
        // contano soltanto le radici che entrano davvero nella formula: con certi inizi una ha peso zero
        const attive = forma.valori ? forma.valori.filter((_, k) => Math.abs([forma.A, forma.B][k]) > 1e-9) : [],
            opposte = forma.tipo === 'reali' && attive.length === 2 && Math.abs(x + y) < 1e-9,
            grande = forma.tipo === 'complesse' ? forma.modulo : Math.max(0, ...attive.map(Math.abs)),
            ampiezza = grande > 1.0001 ? 'sempre più ampi' : grande < 0.9999 ? 'e si smorzano' : 'senza crescere';
        return {
            figura: [
                P.assi(),
                P.dentro(
                    ...a.map((v, k) => P.linea([k, 0], [k, v], 'gambo')),
                    // con le radici reali positive la formula ha senso anche fra un intero e l'altro
                    forma.valori?.every(r => r > 0) && P.curva(forma.f, 'curva passata', { a: 0, b: quanti - 1 }),
                    ...a.map((_, k) => P.punto(k, f(k), 'punto forte', 4.5))
                )
            ],
            bene: false,
            frase:
                forma.tipo === 'complesse'
                    ? `Radici complesse di modulo ${n3(grande)}: i termini oscillano, ${ampiezza}.`
                    : opposte
                      ? `Due radici opposte, ${n3(x)} e ${n3(y)}: il rapporto fra un termine e il precedente continua a oscillare.`
                      : grande > 1.0001
                        ? `Decide la radice più grande in valore assoluto, ${n3(grande)}: il rapporto fra un termine e il precedente tende a lei.`
                        : grande < 0.9999
                          ? 'Le radici sono più piccole di uno in valore assoluto: i termini si spengono.'
                          : 'La radice più grande in valore assoluto è uno: nessuna crescita esponenziale.'
        };
    }
    return {
        disegna,
        riparti() {
            ({ p, q: b, quanti } = conf);
            corsaP.scrivi(p);
            corsaQ.scrivi(b);
            corsaN.scrivi(quanti);
        },
        scritta: () => `a_n=${segno(p, 'a_{n-1}').replace(/^\+/, '')}${b ? segno(b, 'a_{n-2}') : ''}`,
        stato: () => ({ p, q: b, termini: ricorri({ p, q: b, inizio: conf.inizio }, quanti) })
    };
}
