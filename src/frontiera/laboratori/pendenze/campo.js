/** Il campo delle pendenze di y' = f(x, y): un trattino in ogni punto, la soluzione che li segue, i passi di Eulero. */
import { eulero, inTeX, traiettoria } from '../../analisi.js';
import { numero } from '../../calcolo.js';
import { casella } from '../comune.js';
import { Piano } from '../piano.js';

export const titolo = 'Il campo delle pendenze';
/** `eulero` accende la spezzata; `esatta` è la soluzione scritta in formula, quando il testo la commenta. */
export const predefiniti = { f: 'x-y', x: [0, 5], y: [-2, 4], x0: 0, y0: 1, h: 1, eulero: false };

const COLONNE = 19,
    RIGHE = 13,
    PASSI_H = [2, 1, 0.5, 0.25, 0.1, 0.05, 0.02],
    n3 = x => numero(x, 3),
    n4 = x => numero(x, 4);

/** Un trattino centrato in (x, y) con la pendenza data, lungo uguale sullo schermo qualunque essa sia. */
function trattino(P, x, y, pendenza) {
    if (!Number.isFinite(pendenza)) return null;
    const perX = (P.destra - P.sinistra) / (P.x1 - P.x0),
        perY = (P.basso - P.alto) / (P.y1 - P.y0),
        lungo = 7.5 / Math.hypot(perX, pendenza * perY);
    return P.linea([x - lungo, y - lungo * pendenza], [x + lungo, y + lungo * pendenza], 'pendenza');
}

function campo(P, f) {
    const trattini = [];
    for (let i = 0; i < COLONNE; i++)
        for (let j = 0; j < RIGHE; j++) {
            const x = P.x0 + ((P.x1 - P.x0) * (i + 0.5)) / COLONNE,
                y = P.y0 + ((P.y1 - P.y0) * (j + 0.5)) / RIGHE;
            trattini.push(trattino(P, x, y, f(x, y)));
        }
    return trattini;
}

export function apri(q) {
    const { conf } = q;
    let { x0, y0, h } = conf,
        conEulero = conf.eulero;
    const corsaX = q.corsa('punto di partenza x₀', x0, {
            min: 0,
            max: 1,
            passo: 0.01,
            da: k => conf.x[0] + k * (conf.x[1] - conf.x[0]),
            a: x => (x - conf.x[0]) / (conf.x[1] - conf.x[0]),
            scritto: n3,
            al: v => (x0 = v)
        }),
        corsaY = q.corsa('valore di partenza y₀', y0, {
            min: 0,
            max: 1,
            passo: 0.01,
            da: k => conf.y[0] + k * (conf.y[1] - conf.y[0]),
            a: y => (y - conf.y[0]) / (conf.y[1] - conf.y[0]),
            scritto: n3,
            al: v => (y0 = v)
        }),
        corsaH = q.corsa('passo h di Eulero', h, {
            min: 0,
            max: PASSI_H.length - 1,
            da: k => PASSI_H[k],
            a: v => Math.max(0, PASSI_H.indexOf(v)),
            scritto: v => numero(v, 2),
            al: v => (h = v)
        });
    const segna = casella('Passi di Eulero', conEulero, x => {
        conEulero = x;
        corsaH.nodo.hidden = !x;
        q.mostra();
    });
    corsaH.nodo.hidden = !conEulero;
    q.comandi.append(segna);

    const sistema = (x, [y]) => [q.f(x, y)],
        verso = x1 => traiettoria(sistema, x0, [y0], x1, { passi: 600, tetto: 1e3 });

    function disegna() {
        const P = new Piano(conf.x, conf.y),
            avanti = verso(conf.x[1]),
            indietro = verso(conf.x[0]),
            [xf, yf] = avanti.at(-1),
            arriva = xf > conf.x[1] - 1e-6,
            passi = conEulero ? eulero(q.f, x0, y0, h, conf.x[1]) : [],
            stimata = passi.at(-1)?.[1];
        q.conti([
            ['pendenza nel punto di partenza', n4(q.f(x0, y0))],
            ['valore in fondo al disegno', arriva ? n4(yf) : 'assente'],
            ...(conEulero
                ? [
                      ['valore stimato da Eulero', n4(stimata)],
                      ['errore di Eulero', arriva ? n4(stimata - yf) : 'assente']
                  ]
                : [])
        ]);
        return {
            toccato: P,
            figura: [
                P.assi(),
                P.dentro(
                    ...campo(P, q.f),
                    P.spezzata(indietro, 'curva passata'),
                    P.spezzata(avanti, 'curva'),
                    conEulero && P.spezzata(passi, 'eulero'),
                    ...passi.slice(1).map(([x, y]) => P.punto(x, y, 'passo', passi.length > 30 ? 2 : 4)),
                    P.punto(x0, y0, 'punto forte')
                )
            ],
            bene: false,
            frase: arriva
                ? `Da (${n3(x0)}; ${n3(y0)}) la soluzione arriva a ${n3(yf)} in x = ${n3(conf.x[1])}.`
                : `Da (${n3(x0)}; ${n3(y0)}) la soluzione supera ogni limite prima di x = ${n3(xf + 0.005)}.`
        };
    }

    return {
        disegna,
        riparti() {
            ({ x0, y0, h } = conf);
            corsaX.scrivi(x0);
            corsaY.scrivi(y0);
            corsaH.scrivi(h);
        },
        tocca([x, y]) {
            x0 = x;
            y0 = y;
            corsaX.scrivi(x0);
            corsaY.scrivi(y0);
        },
        scritta: () => `y'=${inTeX(q.albero)}`,
        stato: () => ({ x0, y0, h, fine: verso(conf.x[1]).at(-1), eulero: conEulero })
    };
}
