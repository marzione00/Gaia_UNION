/** Il parere di molti alberi, ognuno cresciuto su un campione ripescato: l'errore di uno solo e quello del voto. */
import { foglia, foresta, votiDi } from '../../apprendimento.js';
import { sv } from '../comune.js';
import { Piano } from '../piano.js';
import { altezze, assi, nomiAssi, percento } from '../punti.js';
import { dipingi, nuvola, pianoDi, RACCOLTE } from '../zone.js';

export const titolo = 'Foresta casuale: errore al crescere degli alberi';
export const predefiniti = { dati: 'lune', alberi: 1, quante: 2, massimo: 100 };

export function apri(q) {
    const { conf } = q;
    let { alberi, quante } = conf,
        D = RACCOLTE[conf.dati](),
        F,
        errori,
        soli;
    const prepara = () => {
        F = foresta(D.X, D.y, { alberi: conf.massimo, quante, seme: 5 });
        // sui punti nuovi: l'errore di ogni albero da solo e quello del voto dei primi k
        const N = D.nuovi ?? D,
            si = N.X.map(() => 0);
        soli = [];
        errori = F.alberi.map((A, k) => {
            const dette = N.X.map(x => foglia(A, x).classe);
            soli.push(dette.filter((d, i) => d !== N.y[i]).length / N.X.length);
            dette.forEach((d, i) => (si[i] += d));
            return si.filter((s, i) => +(s > (k + 1) / 2) !== N.y[i]).length / N.X.length;
        });
    };
    prepara();
    const ca = q.corsa('alberi che votano', alberi, { min: 1, max: conf.massimo, al: v => (alberi = v) }),
        cv = q.corsa('misure fra cui scegliere a ogni taglio', quante, {
            min: 1,
            max: 2,
            al: v => {
                quante = v;
                prepara();
            }
        });
    const medio = () => soli.reduce((s, v) => s + v, 0) / soli.length;
    return {
        disegna() {
            const P = pianoDi(D, { alto: 12, basso: 214 }),
                tetto = Math.ceil(Math.max(...soli, ...errori) * 20) / 20,
                E = new Piano([0, conf.massimo + 1], [0, tetto], { alto: 266, basso: 366 }),
                voti = F.alberi.slice(0, alberi);
            q.conti([
                ['errore medio di un albero solo', percento(medio())],
                [`errore del voto di ${alberi}`, percento(errori[alberi - 1])],
                ['errore stimato con i punti non ripescati', percento(F.fuori[alberi - 1])]
            ]);
            return {
                figura: [
                    ...dipingi(
                        P,
                        x => {
                            const p = votiDi(voti, x);
                            return p[1] > p[0] ? [1, 2 * p[1] - 1] : [0, 2 * p[0] - 1];
                        },
                        7
                    ),
                    ...P.assi(),
                    ...nuvola(P, D.X, D.y, { r: 4 }),
                    ...(D.assi ? nomiAssi(P, D.assi) : []),
                    sv('text', { x: 48, y: 256, class: 'tacca sinistra nome-due' }, 'errore del voto'),
                    sv('text', { x: 160, y: 256, class: 'tacca sinistra nome-uno' }, 'ogni albero da solo'),
                    ...altezze(E, 4),
                    ...assi(E, { segni: [1, 20, 40, 60, 80, 100].filter(v => v <= conf.massimo) }),
                    ...soli.map((v, k) => E.punto(k + 1, v, `dato uno pallido`, 2.2)),
                    E.spezzata(
                        errori.map((v, k) => [k + 1, v]),
                        'spezzata due'
                    ),
                    E.verticale(alberi, 'livella')
                ],
                alto: 390,
                frase:
                    alberi === 1
                        ? 'Un albero solo segue ogni capriccio del suo campione: il confine è fatto di scalini.'
                        : `Dove il colore è pieno i ${alberi} alberi sono d’accordo; dove sbiadisce si dividono.`
            };
        },
        riparti() {
            ({ alberi, quante } = conf);
            D = RACCOLTE[conf.dati]();
            prepara();
            ca.scrivi(alberi);
            cv.scrivi(quante);
        },
        stato: () => ({ alberi, quante, solo: medio(), voto: errori[alberi - 1], fuori: F.fuori[alberi - 1] })
    };
}
