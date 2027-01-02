/** Tre strumenti lontani, ognuno con un interruttore su 1 o su 2 e due luci. Si scrivono sei risposte decise in anticipo e si
 * scopre che almeno una delle quattro prove le smentisce sempre. */
import { PROVE_A_TRE, esitiTre, rispetta } from '../../quantistica.js';
import { casella, el, sv } from '../comune.js';

export const titolo = 'Stato GHZ: impossibilità di risposte predeterminate';
export const predefiniti = {
    risposte: [
        [0, 0],
        [0, 0],
        [0, 0]
    ]
};
const [CX, CY, LARGA, ALTA] = [110, 44, 84, 40],
    [PX, PY, PASSO] = [110, 176, 34];

export function apri(q) {
    const { conf } = q;
    let risposte;
    const copia = () => (risposte = conf.risposte.map(r => [...r]));
    copia();
    /** Una luce con la sua iniziale, perché il colore da solo può ingannare. */
    const luce = (cx, cy, rosso) => [
            sv('circle', { cx, cy, r: 9, class: `luce-tre ${rosso ? 'rossa' : 'verde'}` }),
            sv('text', { x: cx, y: cy + 3.6, class: 'sigla-luce' }, rosso ? 'R' : 'V')
        ],
        spunte = [0, 1].flatMap(i =>
            [0, 1, 2].map(j => {
                const nodo = casella(`${'ABC'[j]} con ${i + 1}: rossa`, risposte[j][i], v => {
                    risposte[j][i] = Number(v);
                    q.mostra();
                });
                return { j, i, nodo };
            })
        ),
        allinea = () =>
            spunte.forEach(({ j, i, nodo }) => (nodo.querySelector('input').checked = Boolean(risposte[j][i])));
    q.aggiungi(el('div', { class: 'lab-riga' }, ...spunte.map(s => s.nodo)));
    return {
        disegna() {
            const vere = rispetta(risposte),
                quante = vere.filter(Boolean).length;
            q.conti([
                ['prove rispettate da queste risposte', `${quante} su 4`],
                ['prove rispettate dai tre qubit', '4 su 4'],
                ['righe possibili con 1 1 1', String(esitiTre([1, 1, 1]).length)]
            ]);
            return {
                figura: [
                    sv(
                        'text',
                        { x: 14, y: 20, class: 'tacca sinistra' },
                        'risposte decise prima: tocca una luce per cambiarla'
                    ),
                    ...[0, 1, 2].map(j =>
                        sv('text', { x: CX + (j + 0.5) * LARGA, y: 38, class: 'tacca nome-tappa' }, 'ABC'[j])
                    ),
                    ...[0, 1].flatMap(i => [
                        sv(
                            'text',
                            { x: 14, y: CY + (i + 0.5) * ALTA + 4, class: 'tacca sinistra' },
                            `interruttore ${i + 1}`
                        ),
                        ...[0, 1, 2].flatMap(j => [
                            sv('rect', {
                                x: CX + j * LARGA + 3,
                                y: CY + i * ALTA + 3,
                                width: LARGA - 6,
                                height: ALTA - 6,
                                rx: 6,
                                class: 'corsia-q'
                            }),
                            luce(CX + (j + 0.5) * LARGA, CY + (i + 0.5) * ALTA, risposte[j][i])
                        ])
                    ]),
                    sv(
                        'text',
                        { x: 14, y: 150, class: 'tacca sinistra' },
                        'le quattro prove, con le luci rosse richieste'
                    ),
                    ...PROVE_A_TRE.flatMap((prova, k) => {
                        const y = PY + k * PASSO,
                            rossi = prova.reduce((s, i, j) => s + risposte[j][i - 1], 0);
                        return [
                            sv('text', { x: 14, y: y + 4, class: 'tacca sinistra cifre-q' }, prova.join(' ')),
                            sv('text', { x: 60, y: y + 4, class: 'tacca sinistra' }, k ? 'dispari' : 'pari'),
                            ...prova.map((i, j) => luce(PX + 28 + j * 30, y, risposte[j][i - 1])),
                            sv('text', { x: 236, y: y + 4, class: 'tacca sinistra' }, `rosse: ${rossi}`),
                            sv(
                                'text',
                                { x: 318, y: y + 4, class: `tacca sinistra ${vere[k] ? 'esito-si' : 'esito-no'}` },
                                vere[k] ? 'rispettata' : 'smentita'
                            )
                        ];
                    })
                ],
                alto: 300,
                toccato: {
                    valori(disegno, e) {
                        const r = disegno.getBoundingClientRect(),
                            s = 460 / r.width,
                            j = Math.floor(((e.clientX - r.left) * s - CX) / LARGA),
                            i = Math.floor(((e.clientY - r.top) * s - CY) / ALTA);
                        return j >= 0 && j < 3 && i >= 0 && i < 2 ? [j, i] : null;
                    }
                },
                bene: quante === 3,
                frase:
                    quante === 3
                        ? 'Tre prove su quattro: è il massimo per qualunque scelta delle sei risposte.'
                        : `Queste risposte rispettano ${quante === 1 ? 'una prova' : 'zero prove'} su quattro. Cambiane qualcuna.`
            };
        },
        tocca([j, i]) {
            risposte[j][i] = 1 - risposte[j][i];
            allinea();
        },
        riparti() {
            copia();
            allinea();
        },
        stato: () => ({ risposte: risposte.map(r => [...r]), rispettate: rispetta(risposte).filter(Boolean).length })
    };
}
