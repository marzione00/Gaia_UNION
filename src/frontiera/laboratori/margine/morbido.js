/** La strada con qualche punto dentro: il prezzo di un errore e la larghezza della campana decidono quanto il confine insegue i
 * dati. */
import { KERNEL, vettoriDiSupporto } from '../../apprendimento.js';
import { numero } from '../../calcolo.js';
import { scelta } from '../comune.js';
import { nomiAssi, percento } from '../punti.js';
import { dipingi, legenda, nuvola, pianoDi, RACCOLTE } from '../zone.js';

export const titolo = 'Margine morbido: costo degli errori';
export const predefiniti = { dati: 'petali', kernel: 'lineare', C: 1, gamma: 1 };
const NOMI = [
    ['lineare', 'confine dritto'],
    ['polinomio', 'quadrato'],
    ['gauss', 'campana']
];

export function apri(q) {
    const { conf } = q;
    let { kernel, C, gamma } = conf,
        D,
        M,
        y;
    const prepara = () => {
        D = RACCOLTE[conf.dati]();
        y = D.y.map(v => (v ? 1 : -1));
        M = vettoriDiSupporto(D.X, y, { C, kernel: KERNEL[kernel]({ gamma }), tolleranza: 1e-3, giri: 40000 });
    };
    prepara();
    const potenza = (da, a) => ({
            min: 4 * da,
            max: 4 * a,
            da: k => 10 ** (k / 4),
            a: v => Math.round(4 * Math.log10(v)),
            scritto: v => numero(v, v < 0.1 ? 3 : v < 10 ? 2 : 0)
        }),
        cC = q.corsa('prezzo di un errore, C', C, {
            ...potenza(-2, 3),
            al: v => {
                C = v;
                prepara();
            }
        }),
        cg = q.corsa('γ della campana', gamma, {
            ...potenza(-2, 2),
            al: v => {
                gamma = v;
                prepara();
            }
        }),
        campo = scelta('Kernel', NOMI, kernel, v => {
            kernel = v;
            prepara();
            q.mostra();
        });
    q.comandi.append(campo);
    const errori = () => {
        const sbaglia = (X, z) => X.filter((x, i) => +(M.f(x) > 0) !== z[i]).length / X.length;
        return { visti: sbaglia(D.X, D.y), nuovi: D.nuovi ? sbaglia(D.nuovi.X, D.nuovi.y) : null };
    };
    return {
        disegna() {
            cg.nodo.hidden = kernel !== 'gauss';
            const P = pianoDi(D, { alto: 26 }),
                E = errori();
            q.conti([
                ['punti di supporto', `${M.supporto.length} su ${D.X.length}`],
                ['errori sui punti visti', percento(E.visti)],
                ...(E.nuovi === null ? [] : [['errori su punti mai visti', percento(E.nuovi)]]),
                ...(kernel === 'lineare' ? [['larghezza della strada', numero(2 * M.margine, 2)]] : [])
            ]);
            return {
                figura: [
                    // pallido dentro la strada, pieno fuori
                    ...dipingi(P, x => {
                        const f = M.f(x);
                        return [f > 0 ? 1 : 0, Math.abs(f) < 1 ? 0.25 : 1];
                    }),
                    ...P.assi(),
                    ...nuvola(P, D.X, D.y, { segna: i => (M.a[i] > 1e-6 ? 'votante' : '') }),
                    ...(D.assi ? nomiAssi(P, D.assi) : []),
                    ...legenda(D.nomi ?? ['prima classe', 'seconda classe'])
                ],
                frase:
                    kernel === 'gauss' && gamma > 9
                        ? 'La campana è strettissima: ogni punto conosce soltanto se stesso, e il confine lo circonda.'
                        : M.supporto.length > 0.6 * D.X.length
                          ? 'Gli errori costano poco: la strada è larghissima e quasi tutti i punti ci stanno dentro.'
                          : `Il confine dipende da ${M.supporto.length} punti, quelli cerchiati. Gli altri si potrebbero cancellare.`
            };
        },
        riparti() {
            ({ kernel, C, gamma } = conf);
            prepara();
            campo.querySelector('select').value = kernel;
            cC.scrivi(C);
            cg.scrivi(gamma);
        },
        stato: () => ({ kernel, C, gamma, supporto: M.supporto.length, ...errori() })
    };
}
