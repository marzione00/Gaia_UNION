/** Una cifra ritoccata di pochissimo nel verso peggiore per la rete, e la stessa quantità di ritocco messa a caso. */
import { morbide } from '../../apprendimento.js';
import { NUOVE } from '../../apprendimento/cifre.js';
import { disturba, inganna, primaCaduta, reteDelleCifre, uscite, vince } from '../../neurali.js';
import { sv } from '../comune.js';
import { cifra, foglio, righe } from '../filtri/foglio.js';
import { Piano } from '../piano.js';
import { assi, pallino, percento, quote } from '../punti.js';

export const titolo = 'Esempi avversari: perturbazione di un’immagine';
export const predefiniti = { quale: 0, forza: 0.1, modo: 'gradiente' };
/** Quante delle duecento cifre nuove restano riconosciute, per ritocchi da 0 a 0,3 a passi di 0,02. */
export const RESTANO = {
    gradiente: [192, 180, 164, 143, 122, 101, 79, 56, 37, 15, 7, 2, 2, 0, 0, 0],
    passi: [192, 180, 164, 142, 119, 93, 65, 41, 14, 7, 1, 0, 0, 0, 0, 0],
    caso: [192, 192, 191, 190, 188, 189, 189, 184, 183, 183, 181, 179, 177, 173, 169, 162]
};
const NOMI = { gradiente: 'un passo nel verso peggiore', passi: 'dieci passi', caso: 'ritocco a caso' };
const TINTE = { gradiente: 'due', passi: 'cinque', caso: 'tre' };
/** La cifra ritoccata in uno dei tre modi. */
export const ritocca = (modo, x, y, forza, seme) =>
    modo === 'caso'
        ? disturba(x, forza, seme)
        : inganna(reteDelleCifre(), x, y, forza, { passi: modo === 'passi' ? 10 : 1 });

export function apri(q) {
    const { conf } = q;
    let { quale, forza } = conf;
    const cq = q.corsa('campione numero', quale, {
            min: 0,
            max: NUOVE.length - 1,
            scritto: v => String(v + 1),
            al: v => (quale = v)
        }),
        cf = q.corsa('ritocco massimo di ogni quadretto', forza, {
            min: 0,
            max: 0.3,
            passo: 0.01,
            scritto: v => percento(v, 0),
            al: v => (forza = v)
        }),
        conti = () => {
            const x = cifra(quale),
                vera = NUOVE[quale].cifra,
                dopo = ritocca(conf.modo, x, vera, forza, quale + 1),
                risposta = v => morbide(Array.from(uscite(reteDelleCifre(), v)));
            return { x, vera, dopo, prima: risposta(x), poi: risposta(dopo) };
        };
    return {
        disegna() {
            const { x, vera, dopo, prima, poi } = conti(),
                [a, b] = [vince(prima), vince(poi)],
                F = new Piano([0, 0.3], [0, 1], { alto: 220, basso: 316 }),
                cade =
                    conf.modo === 'caso'
                        ? null
                        : primaCaduta(reteDelleCifre(), x, vera, { passi: conf.modo === 'passi' ? 10 : 1 });
            q.conti([
                ['cifra vera', String(vera)],
                ['prima del ritocco', `${a}, sicurezza ${percento(prima[a], 0)}`],
                ['dopo il ritocco', `${b}, sicurezza ${percento(poi[b], 0)}`],
                [
                    'ritocco più piccolo che cambia la risposta',
                    conf.modo === 'caso' ? '…' : cade ? percento(cade, 0) : 'oltre 60%'
                ]
            ]);
            return {
                figura: [
                    ...[
                        [x, 'originale', 1],
                        [dopo.map((v, i) => v - x[i]), 'ritocco', 0.3],
                        [dopo, 'ritoccata', 1]
                    ].flatMap(([v, nome, massimo], k) => [
                        sv('text', { x: 20 + k * 146, y: 22, class: 'tacca sinistra' }, nome),
                        ...foglio(righe(v, 8), 20 + k * 146, 32, 16, { massimo })
                    ]),
                    sv(
                        'text',
                        { x: 48, y: 204, class: 'tacca sinistra' },
                        'cifre nuove riconosciute, secondo il ritocco'
                    ),
                    ...quote(F, [0, 0.5, 1], v => percento(v, 0)),
                    ...assi(F, { segni: [0, 0.1, 0.2, 0.3], scrivi: v => percento(v, 0) }),
                    ...Object.entries(RESTANO).map(([nome, v]) =>
                        F.spezzata(
                            v.map((n, k) => [k * 0.02, n / NUOVE.length]),
                            `spezzata ${TINTE[nome]} ${nome === conf.modo ? '' : 'pallida'}`
                        )
                    ),
                    pallino(
                        { x: F.X(forza), y: F.Y(RESTANO[conf.modo][Math.round(forza / 0.02)] / NUOVE.length), r: 5 },
                        TINTE[conf.modo]
                    ),
                    ...Object.keys(NOMI).map((nome, k) =>
                        sv(
                            'text',
                            { x: 48 + [0, 200, 290][k], y: 352, class: `tacca sinistra nome-${TINTE[nome]}` },
                            NOMI[nome]
                        )
                    )
                ],
                alto: 362,
                bene: b === vera && forza > 0,
                frase:
                    a !== vera
                        ? 'Questa cifra la rete la sbagliava già da sola.'
                        : b !== vera
                          ? `A occhio è sempre un ${vera}. La rete adesso legge ${b}.`
                          : 'La risposta regge a questo ritocco.'
            };
        },
        riparti() {
            ({ quale, forza } = conf);
            cq.scrivi(quale);
            cf.scrivi(forza);
        },
        stato: () => {
            const { vera, prima, poi } = conti();
            return {
                modo: conf.modo,
                quale,
                forza,
                vera,
                prima: vince(prima),
                dopo: vince(poi),
                sicura: Math.max(...poi)
            };
        }
    };
}
