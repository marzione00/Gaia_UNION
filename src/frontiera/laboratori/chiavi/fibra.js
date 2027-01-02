/** La resa di una linea vera, con impulsi deboli di laser: la fibra che perde, i rivelatori che scattano al buio, gli impulsi con
 * due fotoni che regalano copie a Eva, e gli stati esca che tolgono il regalo. */
import { numero } from '../../calcolo.js';
import { limitePlob, migliorMu, passaFibra, resaFibra } from '../../quantistica.js';
import { sv } from '../comune.js';
import { aDieci, durata, quanto } from '../periodo/misure.js';
import { Piano } from '../piano.js';
import { assi, pallino, percento, quote } from '../punti.js';

export const titolo = 'Resa di una linea in fibra';
export const predefiniti = { km: 50, buio: 1e-6 };
const lg = Math.log10,
    PASSO = 10,
    /** Un miliardo di impulsi al secondo. */
    IMPULSI = 1e9;

export function apri(q) {
    const { conf } = q;
    let { km, buio } = conf,
        curve;
    const ck = q.corsa('lunghezza della fibra', km, {
            min: 0,
            max: 300,
            passo: 5,
            scritto: v => `${numero(v, 0)} km`,
            al: v => (km = v)
        }),
        /** Le curve costano un centinaio di ricerche: si rifanno soltanto quando cambiano i rivelatori. */
        conta = () => {
            const xs = Array.from({ length: 300 / PASSO + 1 }, (_, k) => PASSO * k),
                di = esca => xs.map(x => [x, migliorMu({ km: x, esca, buio }).resa]).filter(([, r]) => r > 1e-11);
            curve = { esca: di(true), sola: di(false) };
        };
    conta();
    return {
        disegna() {
            const P = new Piano([0, 300], [-10, 0], { alto: 34, basso: 232, sinistra: 54, destra: 440 }),
                M = migliorMu({ km, buio }),
                N = migliorMu({ km, esca: false, buio }),
                linea = (punti, c) =>
                    P.spezzata(
                        punti.map(([x, r]) => [x, lg(r)]),
                        `spezzata ${c}`
                    ),
                E = M.resa ? resaFibra({ km, mu: M.mu, buio }).E : null,
                ritmo = M.resa * IMPULSI;
            q.conti([
                ['fotoni che superano la fibra', percento(passaFibra(km), km > 100 ? 4 : 1)],
                ['fotoni per impulso, in media', M.resa ? numero(M.mu, 2) : 'nessuno va bene'],
                ['errori fra le posizioni tenute', E === null ? 'troppi' : percento(E)],
                ['cifre segrete al secondo', ritmo ? quanto(ritmo) : '0'],
                ['per una chiave di 256 cifre', ritmo ? durata(256 / ritmo) : 'mai']
            ]);
            return {
                figura: [
                    sv('text', { x: 14, y: 20, class: 'tacca sinistra' }, 'cifre segrete per impulso'),
                    ...quote(P, [-10, -8, -6, -4, -2, 0], v => (v ? aDieci(v) : '1')),
                    ...P.dentro(
                        P.curva(x => lg(limitePlob(Math.max(x, 0.5))), 'spezzata grigia'),
                        linea(curve.esca, 'uno'),
                        curve.sola.length > 1 ? linea(curve.sola, 'due') : null,
                        P.verticale(km, 'asse-misura')
                    ),
                    M.resa ? pallino({ x: P.X(km), y: P.Y(lg(M.resa)), r: 6 }, 'uno') : null,
                    N.resa ? pallino({ x: P.X(km), y: P.Y(lg(N.resa)), r: 6 }, 'due') : null,
                    ...assi(P, { segni: [0, 50, 100, 150, 200, 250, 300] }),
                    sv('text', { x: 440, y: 266, class: 'tacca destra' }, 'chilometri'),
                    sv('text', { x: 54, y: 266, class: 'tacca sinistra' }, 'grigia: il massimo senza ripetitori'),
                    sv('text', { x: 54, y: 284, class: 'tacca sinistra nome-uno' }, 'con gli stati esca'),
                    sv('text', { x: 440, y: 284, class: 'tacca destra nome-due' }, 'senza')
                ],
                alto: 294,
                bene: M.resa > 0 && km >= 100,
                frase: !M.resa
                    ? 'A questa distanza i rivelatori scattano al buio più spesso che per un fotone: nessuna chiave.'
                    : N.resa
                      ? `Con gli stati esca la resa è ${quanto(M.resa / N.resa)} volte più alta: si sa quanti impulsi portavano un fotone solo.`
                      : 'Senza stati esca la linea è già muta: bisogna supporre che ogni impulso arrivato avesse due fotoni.'
            };
        },
        riparti() {
            ({ km, buio } = conf);
            ck.scrivi(km);
            conta();
        },
        stato: () => ({
            km,
            buio,
            esca: migliorMu({ km, buio }),
            sola: migliorMu({ km, esca: false, buio }),
            limite: limitePlob(km || 0.5)
        })
    };
}
