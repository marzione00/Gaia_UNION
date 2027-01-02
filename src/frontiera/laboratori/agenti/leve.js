/** Più leve, ognuna con la sua probabilità nascosta di dare un premio: si impara tirando, e ogni tiro speso a imparare è un
 * tiro tolto alla leva migliore. */
import { numero } from '../../calcolo.js';
import { gioca, rimpiantoMedio } from '../../neurali.js';
import { generatore } from '../../probabilita.js';
import { casella, el, pulsante, sv } from '../comune.js';
import { Piano } from '../piano.js';
import { assi, percento, quote } from '../punti.js';

export const titolo = 'Esplorazione e sfruttamento: scelta fra più leve';
export const predefiniti = {
    leve: [0.3, 0.5, 0.6],
    strategia: 'epsilon',
    epsilon: 0.1,
    giri: 500,
    seme: 1,
    svela: false,
    giro: 100
};
const NOMI = {
    avida: 'sempre la migliore finora',
    epsilon: 'ogni tanto a caso',
    ottimista: 'chi può sorprendere',
    credenza: 'a sorte secondo le credenze'
};
const TINTE = { avida: 'cinque', epsilon: 'due', ottimista: 'uno', credenza: 'tre' };
const lettera = k => 'ABCDEF'[k];
const medie = new Map();
/** Il rimpianto medio di ogni strategia sulle stesse leve, calcolato una volta sola. */
export function confronto(leve, giri, epsilon) {
    const chiave = [leve, giri, epsilon].join('|');
    if (!medie.has(chiave))
        medie.set(
            chiave,
            Object.fromEntries(
                Object.keys(NOMI).map(s => [s, rimpiantoMedio(leve, s, giri, { partite: 150, epsilon })])
            )
        );
    return medie.get(chiave);
}

export function apri(q) {
    const { conf } = q;
    let { epsilon, seme, svela } = conf,
        mano,
        R;
    const bottoni = q.aggiungi(el('div', { class: 'lab-bottoni', role: 'group', 'aria-label': 'Leve' })),
        /** A mano si gioca soltanto con la strategia «mano»; le altre giocano da sole. */
        daSoli = () => conf.strategia === 'mano',
        P = daSoli() ? { i: 0, nuovi() {} } : q.passi({ ritmo: 60 });
    let sorte;
    const riparti = () => {
        if (daSoli()) {
            sorte = generatore(seme * 77 + 5);
            mano = { n: conf.leve.map(() => 0), s: conf.leve.map(() => 0), ultimo: null, perso: 0 };
        } else R = gioca(conf.leve, conf.strategia, conf.giri, { seme, epsilon });
        P.nuovi(daSoli() ? 1 : conf.giri + 1, daSoli() ? 0 : conf.giro);
        bottoni.replaceChildren(
            ...(daSoli() ? conf.leve.map((_, k) => pulsante(`Tira la leva ${lettera(k)}`, () => tira(k))) : [])
        );
    };
    const tira = k => {
        const vinto = sorte() < conf.leve[k];
        mano.n[k]++;
        mano.s[k] += +vinto;
        mano.perso += Math.max(...conf.leve) - conf.leve[k];
        mano.ultimo = { k, vinto };
        q.mostra();
    };
    riparti();
    const spunta = casella('Mostrare le probabilità vere', svela, v => {
        svela = v;
        q.mostra();
    });
    q.aggiungi(spunta);
    q.comandi.append(
        pulsante('Ricomincia con altra fortuna', () => {
            seme++;
            riparti();
            q.mostra();
        })
    );
    const qui = () => {
        if (daSoli()) return { ...mano, tiri: mano.n.reduce((a, b) => a + b, 0) };
        // i conti dopo i primi P.i tiri della partita
        const G = gioca(conf.leve, conf.strategia, P.i, { seme, epsilon });
        return { n: G.n, s: G.s, tiri: P.i, perso: P.i ? R.rimpianto[P.i - 1] : 0, ultimo: null };
    };
    return {
        disegna() {
            const { n, s, tiri, perso, ultimo } = qui(),
                alta = conf.leve.length * 34,
                F = new Piano([0, conf.giri], [0, 1], { alto: 60 + alta, basso: 60 + alta + 120 }),
                C = daSoli() ? null : confronto(conf.leve, conf.giri, epsilon),
                tetto = C ? Math.max(...Object.values(C).map(v => v.at(-1))) * 1.05 : 1;
            F.y1 = tetto;
            q.conti([
                ['tiri fatti', String(tiri)],
                ['premi raccolti', String(s.reduce((a, b) => a + b, 0))],
                ['premi persi in attesa, rispetto alla leva migliore', numero(perso, 1)]
            ]);
            return {
                figura: [
                    sv('text', { x: 20, y: 20, class: 'tacca sinistra' }, 'quota di premi vista finora'),
                    ...conf.leve.flatMap((p, k) => {
                        const y = 30 + k * 34;
                        return [
                            sv('text', { x: 34, y: y + 18, class: 'tacca nome-tappa' }, lettera(k)),
                            sv('rect', { x: 50, y: y + 4, width: 240, height: 20, rx: 3, class: 'binario-leva' }),
                            sv('rect', {
                                x: 50,
                                y: y + 4,
                                width: n[k] ? Math.max(0.5, (240 * s[k]) / n[k]).toFixed(1) : 0,
                                height: 20,
                                rx: 3,
                                class: 'quota uno'
                            }),
                            svela
                                ? sv('line', {
                                      x1: 50 + 240 * p,
                                      x2: 50 + 240 * p,
                                      y1: y,
                                      y2: y + 28,
                                      class: 'segno-vero'
                                  })
                                : null,
                            sv(
                                'text',
                                { x: 300, y: y + 18, class: 'tacca sinistra' },
                                n[k] ? `${percento(s[k] / n[k], 0)} in ${n[k]} tiri` : 'mai tirata'
                            )
                        ];
                    }),
                    ...(C
                        ? [
                              sv(
                                  'text',
                                  { x: 48, y: F.alto - 10, class: 'tacca sinistra' },
                                  'premi persi, media di 150 partite'
                              ),
                              ...quote(F, [Math.round(tetto / 2), Math.floor(tetto)]),
                              ...assi(F, { segni: [0, conf.giri / 2, conf.giri] }),
                              ...F.dentro(
                                  ...Object.entries(C).map(([nome, v]) =>
                                      F.spezzata(
                                          v.filter((_, t) => t % 5 === 0).map((x, t) => [5 * t, x]),
                                          `spezzata ${TINTE[nome]} ${nome === conf.strategia ? '' : 'pallida'}`
                                      )
                                  )
                              ),
                              F.verticale(tiri, 'livella'),
                              ...Object.keys(NOMI).map((nome, k) =>
                                  sv(
                                      'text',
                                      {
                                          x: 48 + (k % 2) * 200,
                                          y: F.basso + 36 + Math.floor(k / 2) * 18,
                                          class: `tacca sinistra nome-${TINTE[nome]}`
                                      },
                                      NOMI[nome]
                                  )
                              )
                          ]
                        : [])
                ],
                alto: C ? F.basso + 64 : 44 + alta,
                bene: Boolean(ultimo?.vinto),
                frase: daSoli()
                    ? ultimo
                        ? ultimo.vinto
                            ? `La leva ${lettera(ultimo.k)} dà un premio.`
                            : `La leva ${lettera(ultimo.k)} non dà nulla.`
                        : 'Tira una leva: dopo qualche decina di tiri prova a dire qual è la migliore.'
                    : `Strategia: ${NOMI[conf.strategia]}. La leva più tirata finora è la ${lettera(n.indexOf(Math.max(...n)))}.`
            };
        },
        riparti() {
            ({ epsilon, seme, svela } = conf);
            spunta.querySelector('input').checked = svela;
            riparti();
        },
        stato: () => {
            const { n, s, tiri, perso } = qui();
            return {
                strategia: conf.strategia,
                tiri,
                scelte: n,
                premi: s.reduce((a, b) => a + b, 0),
                perso,
                medio: daSoli() ? null : confronto(conf.leve, conf.giri, epsilon)[conf.strategia].at(-1)
            };
        }
    };
}
