/** Scegliere più impegni possibile senza sovrapposizioni: tre regole golose a confronto, un intervallo alla volta. */
import { goloso } from '../../algoritmi.js';
import { scelta, sv } from '../comune.js';
import { LARGO } from '../piano.js';

export const titolo = 'Selezione di intervalli: regole golose';
export const predefiniti = {
    impegni: [
        ['A', 1, 4],
        ['B', 3, 5],
        ['C', 0, 6],
        ['D', 5, 7],
        ['E', 3, 9],
        ['F', 5, 9],
        ['G', 6, 10],
        ['H', 8, 11]
    ],
    regola: 'fine',
    passo: 0
};
const REGOLE = [
    ['fine', 'chi finisce prima'],
    ['inizio', 'chi comincia prima'],
    ['durata', 'chi dura meno']
];

export function apri(q) {
    const { conf } = q;
    let { regola } = conf;
    const P = q.passi({ ritmo: 1100, nome: 'Impegni guardati' }),
        campo = scelta('Si guarda per primo', REGOLE, regola, v => {
            regola = v;
            P.nuovi(conf.impegni.length + 1, 0);
            q.mostra();
        });
    q.comandi.append(campo);
    P.nuovi(conf.impegni.length + 1, conf.passo);
    return {
        disegna() {
            const corsa = goloso(conf.impegni, regola),
                fatti = corsa.slice(0, P.i),
                p = fatti.at(-1),
                fine = Math.max(...conf.impegni.map(x => x[2])),
                X = t => 34 + (t / fine) * (LARGO - 50),
                passo = Math.min(30, 250 / conf.impegni.length),
                Y = k => 8 + k * passo,
                esito = nome => fatti.find(f => f.x[0] === nome),
                ultimo = P.i === corsa.length;
            q.conti([
                ['presi finora', p?.scelti.join(', ') || 'nessuno'],
                ['quanti', String(p?.scelti.length ?? 0)],
                ['il massimo possibile', String(goloso(conf.impegni, 'fine').filter(x => x.preso).length)]
            ]);
            return {
                figura: [
                    Array.from({ length: fine + 1 }, (_, t) => [
                        sv('line', { x1: X(t), y1: 4, x2: X(t), y2: Y(conf.impegni.length) + 2, class: 'fine' }),
                        (fine <= 14 || t % 2 === 0) &&
                            sv('text', { x: X(t), y: Y(conf.impegni.length) + 18, class: 'tacca' }, t)
                    ]),
                    conf.impegni.map(([nome, a, b], k) => {
                        const e = esito(nome);
                        return sv(
                            'g',
                            {
                                class: `impegno ${e ? (e.preso ? 'preso' : 'scartato') : ''} ${p?.x[0] === nome ? 'ora' : ''} ${p?.contro?.[0] === nome ? 'contro' : ''}`
                            },
                            sv('rect', { x: X(a) + 1, y: Y(k) + 3, width: X(b) - X(a) - 2, height: passo - 6, rx: 6 }),
                            sv('text', { x: (X(a) + X(b)) / 2, y: Y(k) + passo / 2 + 5 }, nome)
                        );
                    })
                ],
                alto: Y(conf.impegni.length) + 26,
                bene: ultimo && regola === 'fine',
                frase: !p
                    ? 'Prevedi quali impegni sceglierà la regola, poi vai avanti.'
                    : p.preso
                      ? `${p.x[0]} va d’accordo con quelli già presi: entra.`
                      : `${p.x[0]} si sovrappone a ${p.contro[0]}: resta fuori.`
            };
        },
        riparti() {
            ({ regola } = conf);
            campo.querySelector('select').value = regola;
            P.nuovi(conf.impegni.length + 1, conf.passo);
        },
        stato: () => ({ regola, passo: P.i, scelti: goloso(conf.impegni, regola).at(-1).scelti })
    };
}
