/** Un oggetto con due campi e una promessa: ogni casella è uno stato, i metodi si muovono fra gli stati, e chi scrive i campi da
 * fuori può finire dove la promessa è falsa. */
import { leggiOggetto, raggiunti } from '../../software.js';
import { casella, el, pulsante, sv } from '../comune.js';
import { LARGO, toccato } from '../piano.js';

export const titolo = 'Invariante di un oggetto: stati ammessi';
export const predefiniti = {
    classe: 'Coppia',
    campi: { a: 2, b: 5 },
    promessa: 'a <= b',
    metodi: { m1: ['a = a + 1', 'b = b + 1'], m2: ['b = b + 1'], m3: ['if a < b: b = b - 1'] },
    /** I campi si possono scrivere da fuori. */
    aperti: false
};
const LATO = 28,
    QUANTI = 9,
    [SINISTRA, SOTTO] = [40, 268];

export function apri(q) {
    const { conf } = q;
    let O, v, detto, aperti, cercata;
    const tasti = q.aggiungi(el('div', { class: 'lab-bottoni' })),
        scritti = q.aggiungi(el('ul', { class: 'lab-metodi' })),
        porta = casella('Campi scrivibili da fuori', false, x => {
            aperti = x;
            cercata = false;
            detto = x
                ? 'Adesso chiunque può scrivere nei campi: tocca una casella, anche fuori dalla zona chiara.'
                : 'I campi sono chiusi: si cambia stato soltanto chiamando un metodo.';
            q.mostra();
        });
    q.comandi.append(
        porta,
        pulsante('Cerca una strada che rompe la promessa', () => {
            const { rotto, visti } = raggiunti(O, conf.campi, QUANTI - 1);
            if (rotto) v = rotto.v;
            cercata = !rotto;
            detto = rotto
                ? `Bastano i metodi: ${rotto.strada.map(m => `${m}()`).join(', ')} partendo dall’inizio, e la promessa è falsa.`
                : `Nessuna: dai campi di partenza i metodi raggiungono ${visti.size} stati, e in tutti la promessa è vera.`;
            q.mostra();
        }),
        pulsante('Da capo', () => {
            parti();
            q.mostra();
        })
    );
    const [X, Y] = [x => SINISTRA + x * LATO, y => SOTTO - (y + 1) * LATO],
        dentro = s => Object.values(s).every(x => x >= 0 && x < QUANTI);
    function parti() {
        O = leggiOggetto(conf);
        v = { ...conf.campi };
        aperti = conf.aperti;
        porta.querySelector('input').checked = aperti;
        detto = null;
        cercata = false;
        tasti.replaceChildren(
            ...O.metodi.map(m =>
                pulsante(`${m}()`, () => {
                    const w = O.dopo(v, m),
                        ferma = Object.keys(v).every(k => v[k] === w[k]);
                    if (!dentro(w)) detto = `${m}() porterebbe fuori dal disegno: ricomincia da capo.`;
                    else {
                        v = w;
                        detto = ferma ? `${m}() ha controllato e ha lasciato tutto com’era.` : null;
                    }
                    cercata = false;
                    q.mostra();
                })
            )
        );
        scritti.replaceChildren(
            ...Object.entries(conf.metodi).map(([m, righe]) =>
                el(
                    'li',
                    {},
                    el('strong', {}, `${m}()`),
                    righe.map(r => el('code', {}, r))
                )
            )
        );
    }
    parti();
    return {
        disegna() {
            const [nx, ny] = Object.keys(v),
                vale = O.mantiene(v),
                griglia = Array.from({ length: QUANTI ** 2 }, (_, k) => [k % QUANTI, Math.floor(k / QUANTI)]);
            q.conti([
                ['promessa', conf.promessa],
                ['adesso', vale ? 'vera' : 'falsa']
            ]);
            return {
                figura: [
                    griglia.map(([x, y]) =>
                        sv('rect', {
                            x: X(x) + 1,
                            y: Y(y) + 1,
                            width: LATO - 2,
                            height: LATO - 2,
                            rx: 4,
                            class: `stato-oggetto ${O.mantiene({ [nx]: x, [ny]: y }) ? 'buono' : ''}`
                        })
                    ),
                    [...Array(QUANTI).keys()].map(k => [
                        sv('text', { x: X(k) + LATO / 2, y: SOTTO + 16, class: 'misura' }, k),
                        sv('text', { x: SINISTRA - 12, y: Y(k) + LATO / 2 + 5, class: 'misura' }, k)
                    ]),
                    sv('text', { x: X(QUANTI / 2), y: SOTTO + 35, class: 'misura campo-asse' }, nx),
                    sv(
                        'text',
                        {
                            x: 12,
                            y: 142,
                            class: 'misura campo-asse',
                            transform: 'rotate(-90 12 142)'
                        },
                        ny
                    ),
                    sv('circle', {
                        cx: X(v[nx]) + LATO / 2,
                        cy: Y(v[ny]) + LATO / 2,
                        r: 9,
                        class: `stato-qui ${vale ? '' : 'male'}`
                    }),
                    sv(
                        'g',
                        { class: `scatola-oggetto ${vale ? '' : 'male'}` },
                        sv('rect', { x: 312, y: 34, width: LARGO - 320, height: 158, rx: 12 }),
                        sv('text', { x: 382, y: 58, class: 'nome-scatola' }, conf.classe),
                        [nx, ny].flatMap((n, k) => [
                            sv('rect', {
                                x: 326,
                                y: 74 + k * 56,
                                width: LARGO - 348,
                                height: 46,
                                rx: 7,
                                class: 'campo'
                            }),
                            sv('text', { x: 382, y: 91 + k * 56, class: 'nome-campo' }, n),
                            sv('text', { x: 382, y: 112 + k * 56, class: 'valore-campo' }, v[n])
                        ])
                    )
                ],
                bene: vale && Boolean(detto) && cercata,
                frase:
                    detto ??
                    (vale
                        ? 'La zona chiara raccoglie gli stati in cui la promessa è vera. Chiama i metodi e guarda dove si sposta il punto.'
                        : 'La promessa è falsa: da qui in poi ogni metodo parte da uno stato che nessuno aveva previsto.'),
                toccato: {
                    valori(svg, evento) {
                        const [x, y] = toccato(svg, evento),
                            [a, b] = [Math.floor((x - SINISTRA) / LATO), Math.floor((SOTTO - y) / LATO)];
                        return a >= 0 && a < QUANTI && b >= 0 && b < QUANTI ? [a, b] : null;
                    }
                }
            };
        },
        tocca([a, b]) {
            if (!aperti) {
                detto = 'I campi sono chiusi: da fuori si può soltanto chiamare un metodo.';
                return;
            }
            const [nx, ny] = Object.keys(v);
            cercata = false;
            v = { [nx]: a, [ny]: b };
            detto = null;
        },
        riparti: parti,
        stato: () => ({ campi: v, vale: O.mantiene(v), aperti })
    };
}
