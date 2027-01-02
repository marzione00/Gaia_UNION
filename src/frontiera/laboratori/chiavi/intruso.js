/** Chi ferma i fotoni sceglie come misurarli. L'angolo del filtro sposta gli errori da una base all'altra e cambia ciò che si
 * indovina; la media degli errori resta un quarto. */
import { numero } from '../../calcolo.js';
import { intercetta, scoperta } from '../../quantistica.js';
import { sv } from '../comune.js';
import { aDieci } from '../periodo/misure.js';
import { Piano } from '../piano.js';
import { assi, pallino, percento, quote } from '../punti.js';

export const titolo = 'Intercettazione e tasso di errore';
export const predefiniti = { angolo: 0, quota: 1, confronti: 20 };

export function apri(q) {
    const { conf } = q;
    let { angolo, quota, confronti } = conf;
    const ca = q.corsa('angolo del filtro di Eva', angolo, {
            min: 0,
            max: 45,
            passo: 0.5,
            scritto: v => `${numero(v, 1)}°`,
            al: v => (angolo = v)
        }),
        cq = q.corsa('fotoni fermati', quota, {
            min: 0,
            max: 1,
            passo: 0.05,
            scritto: v => percento(v, 0),
            al: v => (quota = v)
        }),
        cc = q.corsa('cifre confrontate in pubblico', confronti, { min: 1, max: 300, al: v => (confronti = v) });
    return {
        disegna() {
            const P = new Piano([0, 45], [0, 1], { alto: 18, basso: 190, sinistra: 52, destra: 440 }),
                E = intercetta(angolo),
                Q = quota * E.errore,
                presa = scoperta(Q, confronti),
                linea = (f, c) => P.curva(f, `spezzata ${c}`),
                sfugge = (1 - Q) ** confronti;
            q.conti([
                ['errori fra le posizioni tenute', percento(Q)],
                ['Eva indovina una cifra', percento(quota * E.indovina + (1 - quota) / 2)],
                ['bit che Eva ricava per cifra', numero(quota * E.bit, 3)],
                [
                    'Eva passa inosservata',
                    sfugge > 0.001 ? percento(sfugge) : `una volta su ${aDieci(-Math.log10(sfugge), 1)}`
                ]
            ]);
            return {
                figura: [
                    ...quote(P, [0, 0.25, 0.5, 0.75, 1], v => percento(v, 0)),
                    linea(a => intercetta(a).indovina, 'tre'),
                    linea(a => intercetta(a).errori[0], 'uno'),
                    linea(a => intercetta(a).errori[1], 'due'),
                    P.linea([0, 0.25], [45, 0.25], 'limite-q vera'),
                    P.verticale(angolo, 'asse-misura'),
                    pallino({ x: P.X(angolo), y: P.Y(E.indovina), r: 6 }, 'tre'),
                    pallino({ x: P.X(angolo), y: P.Y(E.errori[0]), r: 6 }, 'uno'),
                    pallino({ x: P.X(angolo), y: P.Y(E.errori[1]), r: 6 }, 'due'),
                    ...assi(P, { segni: [0, 22.5, 45], scrivi: v => `${numero(v, 1)}°` }),
                    sv('text', { x: 52, y: 228, class: 'tacca sinistra nome-uno' }, 'errori con la base +'),
                    sv('text', { x: 440, y: 228, class: 'tacca destra nome-due' }, 'errori con la base ×'),
                    sv('text', { x: 52, y: 246, class: 'tacca sinistra nome-tre' }, 'Eva indovina'),
                    sv('text', { x: 440, y: 246, class: 'tacca destra' }, 'tratteggio: errore medio'),
                    sv('rect', { x: 52, y: 262, width: 388, height: 18, rx: 4, class: 'corsia-q' }),
                    sv('rect', {
                        x: 52,
                        y: 262,
                        width: (388 * presa).toFixed(1),
                        height: 18,
                        rx: 4,
                        class: 'barra-q quarto'
                    }),
                    sv(
                        'text',
                        { x: 52, y: 298, class: 'tacca sinistra' },
                        `probabilità di scoprirla: ${percento(presa)}`
                    )
                ],
                alto: 308,
                bene: presa > 0.999,
                frase:
                    quota === 0
                        ? 'Eva è a riposo: nessun errore, nessuna notizia.'
                        : Math.abs(angolo - 22.5) < 1
                          ? 'A metà fra le due basi Eva indovina più spesso, e sbaglia allo stesso modo in tutte e due.'
                          : angolo < 1 || angolo > 44
                            ? 'Con una delle due basi Eva legge tutto dove ha ragione, e nulla dove ha torto.'
                            : 'L’angolo sposta gli errori da una base all’altra. La loro media resta ferma.'
            };
        },
        riparti() {
            ({ angolo, quota, confronti } = conf);
            ca.scrivi(angolo);
            cq.scrivi(quota);
            cc.scrivi(confronti);
        },
        stato() {
            const E = intercetta(angolo);
            return {
                angolo,
                quota,
                confronti,
                ...E,
                Q: quota * E.errore,
                scoperta: scoperta(quota * E.errore, confronti)
            };
        }
    };
}
