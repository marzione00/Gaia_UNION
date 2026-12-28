/** Una funzione che ripete ogni valore a distanza fissa. Toccando le caselle si chiede un valore alla volta, fino a trovarne
 * due uguali; con le letture quantistiche si raccolgono equazioni sul periodo, finché ne resta uno solo. */
import { etichetta } from '../../circuiti.js';
import { generatore } from '../../probabilita.js';
import { aGradini, candidati, conPeriodo, letturePossibili } from '../../quantistica.js';
import { pulsante, sv } from '../comune.js';

export const titolo = 'Oracolo: un periodo nascosto';
export const predefiniti = { qubit: 4, periodo: 9, seme: 2 };
const [LARGA, ALTA] = [54, 42],
    [X0, Y0] = [14, 34];

export function apri(q) {
    const { conf } = q;
    let f, caso, viste, righe;
    const parti = () => {
        f = conPeriodo(conf.qubit, conf.periodo, conf.seme);
        caso = generatore(conf.seme + 17);
        viste = [];
        righe = [];
    };
    parti();
    q.comandi.append(
        pulsante('Una lettura quantistica', () => {
            const y = letturePossibili(conf.qubit, conf.periodo);
            righe.push(y[Math.floor(caso() * y.length)]);
            q.mostra();
        }),
        pulsante('Ricomincia', () => {
            parti();
            q.mostra();
        })
    );
    const coppia = () => {
        for (const x of viste) for (const y of viste) if (x < y && f[x] === f[y]) return [x, y];
        return null;
    };
    return {
        disegna() {
            const n = conf.qubit,
                base = aGradini(righe),
                restano = candidati(n, base),
                c = coppia(),
                solo = restano.length === 1;
            q.conti([
                ['valori chiesti uno alla volta', String(viste.length)],
                ['letture quantistiche', String(righe.length)],
                ['equazioni indipendenti', `${base.length} su ${n - 1}`],
                ['periodi ancora possibili', String(restano.length)]
            ]);
            return {
                figura: [
                    sv('text', { x: X0, y: 20, class: 'tacca sinistra' }, 'i valori della funzione, da scoprire'),
                    ...f.flatMap((v, x) => {
                        const [i, j] = [x % 8, Math.floor(x / 8)],
                            [cx, cy] = [X0 + i * LARGA, Y0 + j * (ALTA + 4)];
                        return [
                            sv('rect', {
                                x: cx,
                                y: cy,
                                width: LARGA - 4,
                                height: ALTA,
                                rx: 4,
                                class: `cella-q ${c?.includes(x) ? 'trovata' : ''}`
                            }),
                            sv('text', { x: cx + 25, y: cy + 16, class: 'tacca cifre-q spente' }, etichetta(n, x)),
                            viste.includes(x)
                                ? sv(
                                      'text',
                                      { x: cx + 25, y: cy + 35, class: 'tacca segno-q' },
                                      String.fromCharCode(65 + v)
                                  )
                                : null
                        ];
                    }),
                    sv('text', { x: X0, y: 148, class: 'tacca sinistra' }, 'le letture: ognuna ha parità zero con a'),
                    ...righe.slice(-10).map((y, k) =>
                        sv(
                            'text',
                            {
                                x: X0 + 88 * (k % 5),
                                y: 172 + 24 * Math.floor(k / 5),
                                class: `tacca sinistra cifre-q ${y ? '' : 'spente'}`
                            },
                            `${etichetta(n, y)}·a = 0`
                        )
                    )
                ],
                alto: 212,
                toccato: { valori: casellaToccata },
                bene: solo || Boolean(c),
                frase: solo
                    ? `Resta un periodo solo: a = ${etichetta(n, restano[0])}, con ${righe.length} letture.`
                    : c
                      ? `Due valori uguali: la distanza fra ${etichetta(n, c[0])} e ${etichetta(n, c[1])} è il periodo, ${etichetta(n, c[0] ^ c[1])}.`
                      : 'Tocca una casella per chiedere un valore, oppure raccogli letture quantistiche.'
            };
        },
        tocca([x]) {
            if (!viste.includes(x)) viste.push(x);
        },
        riparti: parti,
        stato: () => ({
            viste: viste.length,
            letture: righe.length,
            restano: candidati(conf.qubit, aGradini(righe)).length
        })
    };
}
/** La casella toccata. */
function casellaToccata(disegno, evento) {
    const p = new DOMPoint(evento.clientX, evento.clientY).matrixTransform(disegno.getScreenCTM().inverse()),
        [i, j] = [Math.floor((p.x - X0) / LARGA), Math.floor((p.y - Y0) / (ALTA + 4))];
    return i >= 0 && i < 8 && j >= 0 && j < 2 ? [8 * j + i] : null;
}
