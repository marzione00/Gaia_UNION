/** Due chiavi quasi uguali diventano una chiave sola. Si confrontano le parità dei blocchi, si cerca a metà a metà il bit
 * sbagliato, e alla fine si accorcia tutto di quanto è stato detto in pubblico e di quanto Eva può sapere. */
import { numero } from '../../calcolo.js';
import { dueChiavi, entropiaBinaria, resaBB84, riconcilia, sogliaBB84 } from '../../quantistica.js';
import { scelta, sv } from '../comune.js';
import { Piano } from '../piano.js';
import { assi, pallino, percento, quote } from '../punti.js';

export const titolo = 'Correzione degli errori e amplificazione della riservatezza';
export const predefiniti = { Q: 0.04, blocco: 16, seme: 3, passo: 0 };
const QUANTI = 256,
    COLONNE = 32,
    L = 13,
    X = k => 22 + L * (k % COLONNE),
    Y = k => 22 + L * Math.floor(k / COLONNE);

export function apri(q) {
    const { conf } = q;
    let { Q, blocco, seme } = conf,
        K,
        R;
    const cQ = q.corsa('errori fra le due chiavi', Q, {
            min: 0,
            max: 0.12,
            passo: 0.005,
            scritto: v => percento(v),
            al: v => {
                Q = v;
                conta();
            }
        }),
        P = q.passi({ nome: 'Blocchi', ritmo: 500 }),
        conta = (da = 0) => {
            K = dueChiavi(QUANTI, Q, seme);
            R = riconcilia(K, blocco);
            P.nuovi(R.passi.length + 1, da);
        },
        campo = scelta(
            'Blocchi',
            [8, 16, 32].map(v => [v, `di ${v} cifre`]),
            blocco,
            v => {
                blocco = Number(v);
                conta();
                q.mostra();
            }
        );
    q.comandi.append(campo);
    conta(conf.passo);
    return {
        disegna() {
            const fatti = R.passi.slice(0, P.i),
                ora = fatti.at(-1),
                corretti = new Set(fatti.map(p => p.corretto).filter(k => k !== null)),
                dentro = new Set(ora?.blocco),
                diversi = K.ada.map((a, k) => a !== K.bruno[k]),
                errori = ora ? ora.errori : diversi.filter(Boolean).length,
                dette = ora?.dette ?? 0,
                spia = QUANTI * entropiaBinaria(Q),
                restano = Math.max(0, Math.floor(QUANTI - dette - spia)),
                fine = P.i === R.passi.length,
                C = new Piano([0, 0.12], [0, 1], { alto: 162, basso: 252, sinistra: 52, destra: 440 });
            q.conti([
                ['cifre ancora diverse', String(errori)],
                ['parità dette in pubblico', String(dette)],
                ['il minimo per correggere', numero(spia, 0)],
                ['cifre che Eva può conoscere, al più', numero(spia, 0)],
                ['cifre segrete alla fine', fine ? String(restano) : 'ancora presto']
            ]);
            return {
                figura: [
                    ...K.bruno.map((_, k) => {
                        const aperto = diversi[k] && !corretti.has(k);
                        return sv('rect', {
                            x: X(k) - L / 2 + 1,
                            y: Y(k) - L / 2 + 1,
                            width: L - 2,
                            height: L - 2,
                            rx: 2,
                            class: aperto
                                ? 'zona-s due'
                                : corretti.has(k)
                                  ? 'cella-q trovata'
                                  : dentro.has(k)
                                    ? 'scelto-q'
                                    : 'cella-q'
                        });
                    }),
                    ...[...dentro].map(k =>
                        sv('rect', { x: X(k) - L / 2, y: Y(k) - L / 2, width: L, height: L, rx: 2, class: 'filo-c' })
                    ),
                    sv('text', { x: 16, y: 148, class: 'tacca sinistra' }, 'parte della chiave che resta segreta'),
                    ...quote(C, [0, 0.5, 1], v => percento(v, 0)),
                    C.curva(x => resaBB84(x), 'spezzata uno'),
                    C.verticale(sogliaBB84(), 'asse-misura'),
                    pallino({ x: C.X(Q), y: C.Y(resaBB84(Q)), r: 6 }, 'uno'),
                    fine ? pallino({ x: C.X(Q), y: C.Y(restano / QUANTI), r: 6 }, 'due') : null,
                    ...assi(C, { segni: [0, 0.04, 0.08, 0.11], scrivi: v => percento(v, 0) }),
                    sv('text', { x: 52, y: 288, class: 'tacca sinistra nome-uno' }, 'limite teorico'),
                    sv('text', { x: 440, y: 288, class: 'tacca destra' }, 'errori fra le chiavi')
                ],
                alto: 298,
                bene: fine && errori === 0 && restano > 0,
                frase: !ora
                    ? 'Arancio: le cifre diverse. Ada e Bruno ignorano dove siano, e cominciano a confrontare parità.'
                    : fine
                      ? errori
                          ? 'Qualche errore è rimasto, nascosto a coppie dentro lo stesso blocco: serve un altro giro.'
                          : restano
                            ? `Chiavi uguali. Tolte le parità dette e ciò che Eva può sapere, restano ${restano} cifre segrete.`
                            : 'Chiavi uguali, e nulla di segreto: gli errori erano troppi.'
                      : ora.diverso
                        ? 'La parità di questo blocco è diversa: si dimezza finché resta una cifra sola, e Bruno la rovescia.'
                        : 'La parità di questo blocco coincide: nessun errore, oppure un numero pari.'
            };
        },
        riparti() {
            ({ Q, blocco, seme } = conf);
            cQ.scrivi(Q);
            campo.querySelector('select').value = blocco;
            conta(conf.passo);
        },
        stato: () => ({
            Q,
            blocco,
            passo: P.i,
            passi: R.passi.length,
            dette: R.dette,
            iniziali: K.ada.filter((a, k) => a !== K.bruno[k]).length,
            restanti: R.passi.at(-1).errori,
            resa: resaBB84(Q)
        })
    };
}
