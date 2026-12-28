/** Una richiesta da seguire: si vogliono punti di una classe sola. Con più insistenza la richiesta si rispetta meglio, e i
 * risultati si somigliano di più. */
import { macchie } from '../../apprendimento.js';
import { numero } from '../../calcolo.js';
import { novita, partenze, togliRumore } from '../../neurali.js';
import { media } from '../../statistica.js';
import { scelta, sv } from '../comune.js';
import { Piano } from '../piano.js';
import { pallino, percento, TINTE } from '../punti.js';

export const titolo = 'Generare: quanto insistere su una richiesta';
export const predefiniti = { classe: 0, guida: 1, seme: 1, alone: 0.12 };
const QUANTI = 160;
/** Tre classi che si toccano: chiedere la prima vuol dire anche allontanarsi dalle altre. */
export const classi = () =>
    macchie(
        [
            { centro: [-0.9, 0.5], larga: [0.55, 0.55], quanti: 60 },
            { centro: [0.9, 0.6], larga: [0.55, 0.55], quanti: 60 },
            { centro: [0, -0.9], larga: [0.55, 0.55], quanti: 60 }
        ],
        5
    );
/** Di che classe si direbbe un punto: quella con più esempi attorno, contati con una campana larga 0,3. */
const pare = (p, G) => {
    const v = G.map(g => g.reduce((s, e) => s + Math.exp(-((e[0] - p[0]) ** 2 + (e[1] - p[1]) ** 2) / 0.18), 0));
    return v.indexOf(Math.max(...v));
};
/** I punti nati con una certa insistenza, quanti rispettano la richiesta e quanto sono sparsi. */
export function chiedi(classe, forza, { seme = 1, alone = 0.12 } = {}) {
    const G = classi(),
        punti = partenze(QUANTI, seme).map(x =>
            togliRumore(x, G.flat(), { passi: 30, alone, scelti: G[classe], guida: forza }).at(-1)
        ),
        m = [0, 1].map(j => media(punti.map(p => p[j])));
    return {
        G,
        punti,
        giusti: punti.filter(p => pare(p, G) === classe).length / QUANTI,
        lontani: novita(punti, G.flat()).filter(d => d > 0.25).length / QUANTI,
        sparsi: Math.sqrt(media(punti.map(p => (p[0] - m[0]) ** 2 + (p[1] - m[1]) ** 2)))
    };
}

export function apri(q) {
    const { conf } = q;
    let { classe, guida } = conf,
        R;
    const conta = () => (R = chiedi(classe, guida, conf));
    conta();
    const cg = q.corsa('insistenza sulla richiesta', guida, {
            min: 0,
            max: 6,
            passo: 0.25,
            scritto: v => numero(v, 2),
            al: v => {
                guida = v;
                conta();
            }
        }),
        menu = scelta(
            'Classe chiesta',
            [
                [0, 'prima'],
                [1, 'seconda'],
                [2, 'terza']
            ],
            classe,
            v => {
                classe = +v;
                conta();
                q.mostra();
            }
        );
    q.aggiungi(menu);
    return {
        disegna() {
            const F = new Piano([-3.2, 3.2], [-2.8, 2.8], { alto: 12, basso: 330 });
            q.conti([
                ['punti che rispettano la richiesta', percento(R.giusti)],
                ['punti lontani da ogni esempio', percento(R.lontani)],
                ['quanto sono sparsi', numero(R.sparsi, 2)]
            ]);
            return {
                figura: [
                    ...F.assi({ nx: 6, ny: 4 }),
                    ...R.G.flatMap((g, k) => g.map(([x, y]) => F.punto(x, y, `dato ${TINTE[k]} pallido`, 3.4))),
                    ...R.punti
                        .filter(([x, y]) => Math.abs(x) < 3.2 && Math.abs(y) < 2.8)
                        .map(([x, y]) => pallino({ x: F.X(x), y: F.Y(y), r: 3.4 }, 'nato')),
                    ...['prima', 'seconda', 'terza'].map((n, k) =>
                        sv('text', { x: 52 + k * 82, y: 366, class: `tacca sinistra nome-${TINTE[k]}` }, n)
                    ),
                    sv('text', { x: 300, y: 366, class: 'tacca sinistra nome-tappa' }, 'punti inventati')
                ],
                alto: 376,
                bene: R.giusti > 0.98,
                frase:
                    guida < 0.13
                        ? 'La richiesta è ignorata: i punti nascono in tutte le classi.'
                        : guida > 2.5
                          ? 'L’insistenza è forte: i punti si ammassano dal lato lontano dalle altre classi, dove gli esempi veri sono pochi.'
                          : 'I punti cadono quasi tutti dove è stato chiesto.'
            };
        },
        riparti() {
            ({ classe, guida } = conf);
            conta();
            cg.scrivi(guida);
            menu.querySelector('select').value = String(classe);
        },
        stato: () => ({ classe, guida, giusti: R.giusti, lontani: R.lontani, sparsi: R.sparsi })
    };
}
