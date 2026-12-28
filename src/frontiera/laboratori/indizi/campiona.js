/** Rispondere estraendo a sorte: casi interi da scartare, casi pesati, un caso solo che cambia un nodo alla volta. */
import { elencando, eliminando, estraendo } from '../../apprendimento.js';
import { numero } from '../../calcolo.js';
import { PER_POTENZE, sv } from '../comune.js';
import { Piano } from '../piano.js';
import { altezze, pallino, percento } from '../punti.js';
import { RETI } from './reti.js';

export const titolo = 'Indizi e credenze: rispondere estraendo';
export const predefiniti = { rete: 'allarme', chiede: 'L', noti: { V: 1, C: 1 }, estrazioni: 300, massimo: 30000 };
const MODI = [
    ['scarta', 'scartare', 'cinque'],
    ['pesa', 'pesare', 'uno'],
    ['cambia', 'cambiare un nodo alla volta', 'tre']
];

export function apri(q) {
    const { conf } = q;
    let { estrazioni } = conf,
        R,
        vero,
        prove,
        seme = 1;
    const prepara = () => {
        R = RETI[conf.rete]();
        vero = elencando(R, conf.chiede, conf.noti)[1];
        prove = MODI.map(([modo]) => {
            // ogni metodo ha la sua fila di estrazioni, e il cursore ne mostra una parte
            const E = estraendo(R, conf.chiede, conf.noti, { modo, quante: conf.massimo, seme });
            return E.stime.map(s => s?.[1] ?? null);
        });
    };
    prepara();
    const c = q.corsa('estrazioni', estrazioni, {
        ...PER_POTENZE,
        min: 1,
        max: Math.log10(conf.massimo),
        passo: 0.05,
        da: x => Math.round(10 ** x),
        al: v => (estrazioni = v)
    });
    const nome = n => R.find(x => x.nome === n).scritta;
    return {
        disegna() {
            const [piena, ordinata] = [2 ** R.length, eliminando(R, conf.chiede, conf.noti)],
                alta = Math.min(1, Math.max(0.1, 2.4 * vero)),
                P = new Piano([1, Math.log10(conf.massimo)], [0, alta], {
                    alto: 30,
                    basso: 250,
                    sinistra: 48,
                    destra: 446
                }),
                fino = Math.log10(estrazioni),
                contano = MODI.map(([modo]) =>
                    estraendo(R, conf.chiede, conf.noti, { modo, quante: estrazioni, seme })
                );
            q.conti([
                ['risposta esatta', percento(vero, 2)],
                ...MODI.map(([, detto], i) => [
                    detto,
                    prove[i][estrazioni - 1] === null
                        ? 'ancora nessun caso'
                        : MODI[i][0] === 'cambia'
                          ? `${percento(prove[i][estrazioni - 1], 2)}, da estrazioni legate fra loro`
                          : `${percento(prove[i][estrazioni - 1], 2)}, casi buoni equivalenti: ${numero(contano[i].efficaci, 0)}`
                ]),
                ['prodotti per la risposta esatta', `${ordinata.voci} eliminando, ${piena * R.length} elencando`]
            ]);
            const lontani = MODI.map((_, i) => Math.abs((prove[i][estrazioni - 1] ?? 1) - vero));
            return {
                figura: [
                    ...MODI.flatMap(([, detto, tinta], i) => [
                        pallino({ x: [54, 150, 238][i], y: 14, r: 4.4 }, tinta),
                        sv('text', { x: [64, 160, 248][i], y: 18, class: 'tacca sinistra' }, detto)
                    ]),
                    ...altezze(P, 5),
                    ...[1, 2, 3, 4].map(k =>
                        sv('text', { x: P.X(k), y: P.basso + 16, class: 'tacca' }, numero(10 ** k, 0))
                    ),
                    P.orizzontale(vero, 'curva-vera'),
                    ...P.dentro(
                        ...MODI.map(([, , tinta], i) => {
                            const punti = [];
                            for (let x = 1; x <= fino + 1e-9; x += 0.01) {
                                const v = prove[i][Math.round(10 ** x) - 1];
                                if (v !== null && v !== undefined) punti.push([x, v]);
                            }
                            return punti.length > 1 ? P.spezzata(punti, `spezzata ${tinta}`) : null;
                        }).filter(Boolean)
                    ),
                    P.verticale(fino, 'livella'),
                    sv(
                        'text',
                        { x: P.destra, y: P.basso + 32, class: 'tacca destra' },
                        'estrazioni, in scala di potenze'
                    )
                ],
                alto: 296,
                bene: Math.max(...lontani) < 0.02,
                frase:
                    prove[0][estrazioni - 1] === null
                        ? `Dopo ${estrazioni} estrazioni nessun caso è andato d’accordo con gli indizi: chi scarta non può ancora rispondere.`
                        : `«${nome(conf.chiede)}» dati gli indizi: ${percento(vero, 1)}. Casi tenuti da chi scarta: ${contano[0].tenuti} su ${estrazioni}; gli altri usano ogni estrazione.`
            };
        },
        riparti() {
            ({ estrazioni } = conf);
            seme = 1;
            prepara();
            c.scrivi(estrazioni);
        },
        stato: () => ({ estrazioni, vero, stime: prove.map(p => p[estrazioni - 1]) })
    };
}
