/** Lo stesso reticolo con due basi diverse. Si tocca un punto qualunque e si arrotondano le sue coordinate: con una base corta si
 * cade sul punto più vicino, con una lunga e storta si finisce lontano. I passi riducono la base. */
import { numero } from '../../calcolo.js';
import { arrotonda, lunghezzaDi, riduci, storta, vicino } from '../../quantistica.js';
import { freccia, sv } from '../comune.js';
import { Piano } from '../piano.js';

export const titolo = 'Basi di un reticolo e punto più vicino';
export const predefiniti = { u: [4, 1], v: [1, 3], bersaglio: [6.4, 3.2], passo: 0 };
const P = new Piano([-14, 14], [-9, 9], { alto: 10, basso: 282, sinistra: 18, destra: 442 });

export function apri(q) {
    const { conf } = q;
    let bersaglio = conf.bersaglio,
        passi;
    const T = q.passi({ nome: 'Riduzione', ritmo: 1400 }),
        conta = () => {
            passi = riduci(conf.u, conf.v).filter((p, k) => !k || p.m);
            T.nuovi(passi.length, conf.passo);
        };
    conta();
    /** Tutti i punti nella finestra, cercati con la base corta: pochi multipli bastano. */
    const punti = () => {
        const { u, v } = passi.at(-1),
            trovati = [];
        for (let i = -22; i <= 22; i++)
            for (let j = -22; j <= 22; j++) {
                const p = [i * u[0] + j * v[0], i * u[1] + j * v[1]];
                if (Math.abs(p[0]) <= 14 && Math.abs(p[1]) <= 9) trovati.push(p);
            }
        return trovati;
    };
    return {
        disegna() {
            const { u, v } = passi[T.i],
                A = arrotonda(u, v, bersaglio),
                N = vicino(u, v, bersaglio),
                lontano = p => Math.hypot(p[0] - bersaglio[0], p[1] - bersaglio[1]),
                giusto = lontano(A.p) < lontano(N) + 1e-9,
                [ox, oy] = [P.X(0), P.Y(0)],
                vettore = (w, classe) => freccia(ox, oy, P.X(w[0]), P.Y(w[1]), { classe: `freccia-q ${classe}` }),
                croce = ([x, y]) => `M${P.X(x) - 7} ${P.Y(y) - 7}l14 14m0 -14l-14 14`,
                vertici = [[0, 0], u, [u[0] + v[0], u[1] + v[1]], v];
            q.conti([
                ['lunghezze dei due vettori', `${numero(lunghezzaDi(u), 2)} e ${numero(lunghezzaDi(v), 2)}`],
                ['quanto la base è storta', numero(storta(u, v), 2)],
                ['distanza del punto trovato', numero(lontano(A.p), 2)],
                ['distanza del punto più vicino', numero(lontano(N), 2)]
            ]);
            return {
                figura: P.dentro(
                    P.spezzata(vertici, 'ellisse-q', { chiusa: true }),
                    ...punti().map(([x, y]) => P.punto(x, y, 'dato uno', 3)),
                    vettore(u, ''),
                    vettore(v, 'totale'),
                    P.linea(bersaglio, A.p, 'asse-misura'),
                    P.punto(...N, 'anello-s', 9),
                    P.punto(...A.p, `dato ${giusto ? 'tre' : 'due'}`, 6),
                    sv('path', { d: croce(bersaglio), class: 'errore-e' })
                ),
                alto: 292,
                toccato: P,
                bene: giusto && T.i === passi.length - 1,
                frase: !giusto
                    ? Math.abs(A.p[0]) > 14 || Math.abs(A.p[1]) > 9
                        ? 'L’arrotondamento è finito fuori dal disegno: con questa base un errore piccolo diventa enorme.'
                        : 'L’arrotondamento ha sbagliato punto: la base è troppo storta. Riducila con i comandi in fondo.'
                    : storta(u, v) < 1.2
                      ? 'I vettori sono corti e quasi perpendicolari: arrotondare porta al punto più vicino.'
                      : 'Qui va bene anche questa base. Tocca altri punti: con una base storta prima o poi sbaglia.'
            };
        },
        tocca(p) {
            bersaglio = p.map(x => +x.toFixed(2));
        },
        riparti() {
            ({ bersaglio } = conf);
            conta();
        },
        stato() {
            const { u, v } = passi[T.i];
            return {
                u,
                v,
                passi: passi.length,
                bersaglio,
                trovato: arrotonda(u, v, bersaglio).p,
                vicino: vicino(u, v, bersaglio),
                storta: storta(u, v)
            };
        }
    };
}
