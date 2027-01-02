/** Un cambio di variabili: a sinistra una griglia regolare nei parametri, a destra le sue celle portate nel piano. Il
 * rapporto fra le due aree è il determinante delle derivate. */
import { area, contorno, funzione, jacobiano } from '../../analisi.js';
import { numero } from '../../calcolo.js';
import { fraEstremi } from '../comune.js';
import { LARGO, Piano } from '../piano.js';

export const titolo = 'Cambio di variabili: determinante e aree';
/** `mappa` dà x e y in funzione di u e v; `nomi` sono le lettere con cui il testo le chiama. */
export const predefiniti = {
    mappa: ['u*cos(v)', 'u*sin(v)'],
    nomi: ['r', 'θ'],
    u: [0, 2],
    v: [0, 6.283185307],
    x: [-2.2, 2.2],
    cy: 0,
    nu: 5,
    nv: 12,
    cella: [3, 1],
    tex: 'x=r\\cos\\theta,\\quad y=r\\sin\\theta,\\quad |\\det J|=r'
};

const n4 = x => numero(x, 4),
    MEZZO = 190,
    ALTO = 34,
    BASSO = 224;

export function apri(q) {
    const { conf } = q;
    let i = conf.cella[0],
        j = conf.cella[1],
        fine = 1,
        mappa = null;
    const prepara = () => {
        mappa = conf.mappa.map(c => funzione(c, 'u', 'v'));
    };
    prepara();
    const porta = ([u, v]) => mappa.map(f => f(u, v)),
        passi = () => [(conf.u[1] - conf.u[0]) / conf.nu / fine, (conf.v[1] - conf.v[0]) / conf.nv / fine],
        corsaU = q.corsa('cella in orizzontale', i, {
            ...fraEstremi(() => [0, conf.nu - 1]),
            scritto: v => numero(Math.round(v) + 1, 0),
            al: v => (i = Math.round(v))
        }),
        corsaV = q.corsa('cella in verticale', j, {
            ...fraEstremi(() => [0, conf.nv - 1]),
            scritto: v => numero(Math.round(v) + 1, 0),
            al: v => (j = Math.round(v))
        }),
        corsaFine = q.corsa('rimpicciolisci la cella', 1, {
            min: 0,
            max: 5,
            da: k => 2 ** k,
            a: v => Math.log2(v),
            scritto: v => (v === 1 ? '1' : `1/${v}`),
            al: v => (fine = v)
        });

    /** La cella scelta: comincia nel suo angolo in basso a sinistra anche quando si rimpicciolisce. */
    function cella() {
        const [du, dv] = passi(),
            u0 = conf.u[0] + (i * (conf.u[1] - conf.u[0])) / conf.nu,
            v0 = conf.v[0] + (j * (conf.v[1] - conf.v[0])) / conf.nv;
        return { u: [u0, u0 + du], v: [v0, v0 + dv], du, dv };
    }
    /** Le linee della griglia, ciascuna come elenco di punti nei parametri. */
    function griglia() {
        const { u, v, nu, nv } = conf,
            fra = ([a, b], t) => a + (b - a) * t,
            tratto = punto => Array.from({ length: 61 }, (_, k) => punto(k / 60));
        return [
            ...Array.from({ length: nu + 1 }, (_, k) => tratto(t => [fra(u, k / nu), fra(v, t)])),
            ...Array.from({ length: nv + 1 }, (_, k) => tratto(t => [fra(u, t), fra(v, k / nv)]))
        ];
    }

    function disegna() {
        const A = new Piano(conf.u, conf.v, { alto: ALTO, basso: BASSO, sinistra: 34, destra: 34 + MEZZO - 30 }),
            mezza = (conf.x[1] - conf.x[0]) / 2,
            B = new Piano(conf.x, [conf.cy - mezza, conf.cy + mezza], {
                alto: ALTO,
                basso: BASSO,
                sinistra: LARGO - 12 - (BASSO - ALTO),
                destra: LARGO - 12
            }),
            { u, v, du, dv } = cella(),
            bordo = contorno(u, v, 48),
            linee = griglia(),
            prima = du * dv,
            dopo = Math.abs(area(bordo.map(porta))),
            det = Math.abs(jacobiano(conf.mappa, { u: (u[0] + u[1]) / 2, v: (v[0] + v[1]) / 2 })),
            vicino = Math.abs(dopo / prima - det) <= 0.002 * Math.max(det, 0.01);
        q.conti([
            ['area della cella a sinistra', n4(prima)],
            ['area della sua immagine', n4(dopo)],
            ['rapporto fra le aree', n4(dopo / prima)],
            ['|det J| al centro della cella', n4(det)]
        ]);
        return {
            figura: [
                ...linee.map(l => A.spezzata(l, 'maglia')),
                A.spezzata(bordo, 'cella', { chiusa: true }),
                A.assi({ nx: 4, ny: 5 }).filter(e => e.tagName === 'text'),
                A.scritta((A.sinistra + A.destra) / 2, 22, `${conf.nomi[0]}, ${conf.nomi[1]}`, 'nome-asse'),
                B.dentro(
                    B.verticale(0, 'asse'),
                    B.orizzontale(0, 'asse'),
                    ...linee.map(l => B.spezzata(l.map(porta), 'maglia')),
                    B.spezzata(bordo.map(porta), 'cella', { chiusa: true })
                ),
                B.assi({ nx: 5, ny: 5 }).filter(e => e.tagName === 'text'),
                B.scritta((B.sinistra + B.destra) / 2, 22, 'x, y', 'nome-asse')
            ],
            bene: vicino,
            frase: vicino
                ? `L’immagine è ${n4(dopo / prima)} volte la cella: il determinante al centro dice lo stesso numero.`
                : `L’immagine è ${n4(dopo / prima)} volte la cella, il determinante al centro vale ${n4(det)}.`
        };
    }

    return {
        disegna,
        riparti() {
            [i, j] = conf.cella;
            fine = 1;
            prepara();
            corsaU.scrivi(i);
            corsaV.scrivi(j);
            corsaFine.scrivi(1);
        },
        scritta: () => conf.tex,
        stato: () => ({ i, j, fine, ...cella() })
    };
}
