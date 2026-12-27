/** Alberelli in fila: ognuno impara gli errori rimasti dopo i precedenti, e la somma si avvicina ai dati a piccoli passi. */
import { CURVE, erroreDi, misure, spinta } from '../../apprendimento.js';
import { numero } from '../../calcolo.js';
import { errori } from '../validazione/gradi.js';
import { Piano } from '../piano.js';
import { pallino } from '../punti.js';

export const titolo = 'Alberi: correggere gli errori rimasti';
export const predefiniti = {
    curva: 'onda',
    n: 40,
    rumore: 0.25,
    seme: 4,
    passi: 1,
    quota: 0.3,
    profondita: 1,
    massimo: 300
};

export function apri(q) {
    const { conf } = q;
    let { passi, quota, profondita } = conf,
        M,
        dati,
        nuovi,
        visti,
        mai;
    const prepara = () => {
        dati = misure(conf.curva, conf.n, conf.rumore, conf.seme);
        nuovi = misure(conf.curva, 300, conf.rumore, 700 + conf.seme);
        M = spinta(dati.x, dati.y, { passi: conf.massimo, quota, profondita });
        // gli errori a ogni passo, aggiornati aggiungendo un alberello alla volta
        const corsa = D => {
            let f = D.x.map(() => M.base);
            const E = [f.reduce((s, v, i) => s + (D.y[i] - v) ** 2, 0) / D.x.length];
            for (const p of M.pezzi) {
                f = f.map((v, i) => v + quota * p.f(D.x[i]));
                E.push(f.reduce((s, v, i) => s + (D.y[i] - v) ** 2, 0) / D.x.length);
            }
            return E;
        };
        [visti, mai] = [corsa(dati), corsa(nuovi)];
    };
    prepara();
    const cp = q.corsa('alberelli sommati', passi, { min: 0, max: conf.massimo, al: v => (passi = v) }),
        cq = q.corsa('quota di ogni correzione', quota, {
            min: 0.05,
            max: 1,
            passo: 0.05,
            scritto: v => numero(v, 2),
            al: v => {
                quota = v;
                prepara();
            }
        }),
        cd = q.corsa('domande in ogni alberello', profondita, {
            min: 1,
            max: 4,
            al: v => {
                profondita = v;
                prepara();
            }
        });
    return {
        disegna() {
            const P = new Piano([0, 1], [-1.9, 1.9], { alto: 10, basso: 176 }),
                R = new Piano([0, 1], [-1.1, 1.1], { alto: 200, basso: 262 }),
                f = v => M.f(v, passi),
                resto = dati.x.map((x, i) => dati.y[i] - f(x)),
                migliore = mai.indexOf(Math.min(...mai)),
                prossimo = M.pezzi[passi];
            q.conti([
                ['errore sui punti visti', numero(visti[passi], 3)],
                ['errore su 300 punti nuovi', numero(mai[passi], 3)],
                ['numero migliore di alberelli', String(migliore)],
                ['errore lì', numero(mai[migliore], 3)]
            ]);
            return {
                figura: [
                    ...P.assi({ nx: 6, ny: 4 }),
                    ...P.dentro(P.curva(CURVE[conf.curva], 'curva-vera'), P.curva(f, 'migliore', { salto: 9 })),
                    ...dati.x.map((x, i) => pallino({ x: P.X(x), y: P.Y(dati.y[i]), r: 4 }, 'uno')),
                    R.orizzontale(0, 'asse'),
                    ...R.dentro(
                        ...dati.x.map((x, i) => R.linea([x, 0], [x, resto[i]], 'asta')),
                        prossimo ? R.curva(prossimo.f, 'prossimo', { salto: 9 }) : null
                    ),
                    R.scritta(48, 212, 'errori rimasti, e l’alberello che viene dopo'),
                    ...errori([visti, mai], {
                        qui: passi,
                        alto: 296,
                        basso: 388,
                        segni: [0, 50, 100, 150, 200, 250, 300].filter(v => v <= conf.massimo),
                        nomi: ['punti visti', 'punti nuovi']
                    })
                ],
                alto: 412,
                bene: passi === migliore,
                frase:
                    passi < migliore
                        ? `Dopo ${passi} correzioni resta ancora qualcosa da imparare.`
                        : passi === migliore
                          ? `Dopo ${passi} correzioni l’errore sui punti nuovi tocca il minimo: è il momento di fermarsi.`
                          : `Dopo ${passi} correzioni gli alberelli inseguono il rumore: il minimo era a ${migliore}.`
            };
        },
        riparti() {
            ({ passi, quota, profondita } = conf);
            prepara();
            cp.scrivi(passi);
            cq.scrivi(quota);
            cd.scrivi(profondita);
        },
        stato: () => ({
            passi,
            quota,
            profondita,
            visti: erroreDi(v => M.f(v, passi), dati.x, dati.y),
            nuovi: mai[passi],
            migliore: mai.indexOf(Math.min(...mai))
        })
    };
}
