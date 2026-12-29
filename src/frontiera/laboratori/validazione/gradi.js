/** Un polinomio di grado crescente sugli stessi punti: l'errore sui dati visti scende sempre, quello sui dati nuovi scende e
 * poi risale. */
import { CURVE, erroreDi, misure, polinomio } from '../../apprendimento.js';
import { numero } from '../../calcolo.js';
import { casella, pulsante, sv } from '../comune.js';
import { Piano } from '../piano.js';
import { assi, pallino } from '../punti.js';

export const titolo = 'Errore visto ed errore vero al variare del grado';
export const predefiniti = { curva: 'onda', n: 12, rumore: 0.25, seme: 2, grado: 1, vera: false };
const MASSIMO = 11;

/** Il disegno degli errori, grado per grado, su una scala a potenze. */
export function errori(serie, { qui, da = 0, alto = 268, basso = 372, segni, nomi }) {
    const valori = serie.flat().filter(v => v > 0),
        P = new Piano(
            [da - 0.4, da + serie[0].length - 0.6],
            [
                Math.log10(Math.max(1e-3, Math.min(...valori))) - 0.1,
                Math.log10(Math.min(30, Math.max(...valori))) + 0.1
            ],
            { alto, basso }
        ),
        y = v => Math.log10(Math.min(1e3, Math.max(1e-4, v)));
    return [
        ...[0.001, 0.01, 0.1, 1, 10]
            .filter(v => Math.log10(v) >= P.y0 && Math.log10(v) <= P.y1)
            .flatMap(v => [
                P.orizzontale(Math.log10(v), 'fine'),
                sv('text', { x: P.sinistra - 5, y: P.Y(Math.log10(v)) + 4, class: 'tacca destra' }, numero(v, 3))
            ]),
        ...assi(P, { segni: segni ?? serie[0].map((_, k) => da + k) }),
        P.verticale(da + qui, 'livella'),
        ...P.dentro(
            ...serie.map((s, k) =>
                P.spezzata(
                    s.map((v, i) => [da + i, y(v)]),
                    `spezzata ${['uno', 'due', 'tre'][k]}`
                )
            )
        ),
        ...serie.map((s, k) =>
            y(s[qui]) <= P.y1 && y(s[qui]) >= P.y0
                ? pallino({ x: P.X(da + qui), y: P.Y(y(s[qui])), r: 4.5 }, ['uno', 'due', 'tre'][k])
                : null
        ),
        ...nomi.map((nome, k) =>
            sv('text', { x: 52 + k * 150, y: alto - 8, class: `tacca sinistra nome-${['uno', 'due', 'tre'][k]}` }, nome)
        )
    ];
}

export function apri(q) {
    const { conf } = q;
    let { n, grado, seme, vera } = conf,
        dati,
        nuovi,
        curve;
    const prepara = () => {
        dati = misure(conf.curva, n, conf.rumore, seme);
        nuovi = misure(conf.curva, 200, conf.rumore, 1000 + seme);
        curve = Array.from({ length: Math.min(MASSIMO, n - 1) + 1 }, (_, g) => polinomio(dati.x, dati.y, g));
        grado = Math.min(grado, curve.length - 1);
    };
    prepara();
    const cg = q.corsa('grado del polinomio', grado, {
            min: 0,
            max: MASSIMO,
            al: v => (grado = Math.min(v, curve.length - 1))
        }),
        cn = q.corsa('punti per imparare', n, {
            min: 5,
            max: 60,
            al: v => {
                n = v;
                prepara();
                cg.scrivi(grado);
            }
        });
    const spunta = casella('Mostra la curva vera', vera, v => {
        vera = v;
        q.mostra();
    });
    q.aggiungi(spunta);
    q.aggiungi(
        pulsante('Altri punti', () => {
            seme++;
            prepara();
            q.mostra();
        })
    );
    const erroriDi = D => curve.map(c => erroreDi(c.f, D.x, D.y));
    return {
        disegna() {
            const P = new Piano([0, 1], [-2, 2], { alto: 10, basso: 222 }),
                [visti, mai] = [erroriDi(dati), erroriDi(nuovi)],
                migliore = mai.indexOf(Math.min(...mai));
            q.conti([
                ['errore sui punti visti', numero(visti[grado], 3)],
                ['errore su 200 punti nuovi', mai[grado] > 1000 ? 'oltre 1000' : numero(mai[grado], 3)],
                ['coefficienti', String(grado + 1)],
                ['errore inevitabile, dovuto al rumore', numero(conf.rumore ** 2, 3)]
            ]);
            return {
                figura: [
                    ...P.assi({ nx: 6, ny: 5 }),
                    ...P.dentro(
                        ...(grado === migliore || vera
                            ? nuovi.x.map((x, i) => P.punto(x, nuovi.y[i], 'dato pallido spento', 2))
                            : []),
                        vera ? P.curva(CURVE[conf.curva], 'curva-vera') : null,
                        P.curva(curve[grado].f, 'migliore', { salto: 9 })
                    ),
                    ...dati.x.map((x, i) => pallino({ x: P.X(x), y: P.Y(dati.y[i]), r: 5 }, 'uno')),
                    ...errori([visti, mai], { qui: grado, nomi: ['punti visti', 'punti nuovi'] })
                ],
                alto: 396,
                bene: grado === migliore,
                frase:
                    grado === curve.length - 1 && visti[grado] < 1e-6
                        ? `Grado ${grado}: la curva passa per tutti i ${n} punti, e sui punti nuovi sbaglia ${numero(Math.min(1000, mai[grado] / mai[migliore]), 0)} volte più della migliore.`
                        : grado === migliore
                          ? `Grado ${grado}: su questi dati è la scelta che sbaglia meno sui punti nuovi.`
                          : grado < migliore
                            ? `Grado ${grado}: la curva è troppo rigida e sbaglia su entrambi i gruppi di punti.`
                            : `Grado ${grado}: sui punti visti va meglio di prima, sui punti nuovi peggio. La curva sta imparando il rumore.`
            };
        },
        riparti() {
            ({ n, grado, seme, vera } = conf);
            prepara();
            cg.scrivi(grado);
            cn.scrivi(n);
            spunta.querySelector('input').checked = vera;
        },
        stato: () => ({ grado, n, visti: erroriDi(dati), nuovi: erroriDi(nuovi) })
    };
}
