/** Un progetto come grafo: una freccia va da chi usa a chi viene usato. Toccando un modulo si vede chi risente di un suo
 * cambiamento; con l'attrezzo delle frecce se ne aggiungono e se ne tolgono. */
import { alContrario, cicli, piani, propagazione, raggiunge } from '../../software.js';
import { freccia, pulsante, sv } from '../comune.js';
import { LARGO, toccato } from '../piano.js';

export const titolo = 'Grafo delle dipendenze: propagazione di un cambiamento';
export const predefiniti = {
    moduli: { schermo: [50, 6], ordini: [20, 38], clienti: [80, 38], prezzi: [20, 72], archivio: [80, 72] },
    usa: {
        schermo: ['ordini', 'clienti'],
        ordini: ['prezzi', 'clienti'],
        clienti: ['archivio'],
        prezzi: ['archivio'],
        archivio: ['ordini']
    },
    scelto: null
};
const [ALTO, MEZZO] = [300, 15],
    X = x => 52 + (x / 100) * (LARGO - 104),
    Y = y => 26 + (y / 100) * (ALTO - 44),
    percento = x => `${Math.round(100 * x)} %`;

export function apri(q) {
    const { conf } = q;
    let usa, scelto, cambia, detto;
    const nomi = () => Object.keys(conf.moduli),
        largo = n => 20 + 8.1 * n.length,
        attrezzo = pulsante('Cambia le frecce', () => {
            cambia = !cambia;
            scelto = null;
            detto = cambia
                ? 'Tocca chi usa, poi chi viene usato: la freccia compare, oppure scompare se c’era già.'
                : null;
            q.mostra();
        });
    q.comandi.append(
        attrezzo,
        pulsante('Da capo', () => {
            parti();
            q.mostra();
        })
    );
    function parti() {
        usa = Object.fromEntries(nomi().map(n => [n, [...(conf.usa[n] ?? [])]]));
        ({ scelto } = conf);
        cambia = false;
        detto = null;
    }
    parti();
    /** Dove una freccia tocca il bordo del cartellino di un modulo. */
    const bordo = (n, ux, uy) => Math.min(largo(n) / 2 / Math.abs(ux || 1e-9), MEZZO / Math.abs(uy || 1e-9));
    return {
        disegna() {
            const giri = cicli(usa),
                nelGiro = new Set(giri.flat()),
                risente = scelto && !cambia ? raggiunge(alContrario(usa), scelto) : new Set(),
                P = piani(usa),
                { quota } = propagazione(usa),
                entra = scelto ? alContrario(usa)[scelto].length : 0;
            attrezzo.setAttribute('aria-pressed', cambia);
            q.conti([
                ['cicli', giri.length ? giri.map(g => g.join(', ')).join('; ') : 'nessuno'],
                ['piani', P ? String(1 + Math.max(...Object.values(P))) : 'un ciclo li impedisce'],
                ['quanto si propaga un cambiamento', percento(quota)],
                ...(scelto && !cambia ? [[scelto, `usato da ${entra}, usa ${usa[scelto].length}`]] : [])
            ]);
            const altri = [...risente].filter(n => n !== scelto);
            return {
                figura: [
                    nomi().flatMap(a =>
                        usa[a].map(b => {
                            const [[xa, ya], [xb, yb]] = [a, b].map(n => [X(conf.moduli[n][0]), Y(conf.moduli[n][1])]),
                                d = Math.hypot(xb - xa, yb - ya),
                                [ux, uy] = [(xb - xa) / d, (yb - ya) / d],
                                doppia = usa[b].includes(a) ? 6 : 0,
                                [sa, sb] = [bordo(a, ux, uy), bordo(b, ux, uy) + 2],
                                giro = giri.some(g => g.includes(a) && g.includes(b));
                            return freccia(
                                xa + ux * sa - uy * doppia,
                                ya + uy * sa + ux * doppia,
                                xb - ux * sb - uy * doppia,
                                yb - uy * sb + ux * doppia,
                                { classe: `arco dipende ${giro ? 'in-ciclo' : ''}`, testa: 10 }
                            );
                        })
                    ),
                    nomi().map(n =>
                        sv(
                            'g',
                            {
                                class: `modulo ${nelGiro.has(n) ? 'in-ciclo' : ''} ${risente.has(n) ? 'risente' : ''} ${n === scelto ? 'scelto' : ''}`,
                                'data-modulo': n
                            },
                            sv('rect', {
                                x: X(conf.moduli[n][0]) - largo(n) / 2,
                                y: Y(conf.moduli[n][1]) - MEZZO,
                                width: largo(n),
                                height: 2 * MEZZO,
                                rx: 8
                            }),
                            sv('text', { x: X(conf.moduli[n][0]), y: Y(conf.moduli[n][1]) + 5 }, n)
                        )
                    )
                ],
                alto: ALTO,
                bene: Boolean(P),
                frase:
                    detto ??
                    (scelto
                        ? altri.length
                            ? `Un cambiamento in ${scelto} può farsi sentire in ${altri.join(', ')}.`
                            : `Nessun altro modulo usa ${scelto}: cambiarlo resta un fatto suo.`
                        : P
                          ? 'Nessun ciclo: i moduli si dispongono a piani, e ciascuno si prova dopo quelli su cui poggia. Toccane uno.'
                          : 'I moduli rossi si servono a vicenda: nessuno si può capire, provare o cambiare da solo. Quale freccia toglieresti?'),
                toccato: {
                    valori(svg, evento) {
                        const [x, y] = toccato(svg, evento);
                        return (
                            nomi().find(
                                n =>
                                    Math.abs(X(conf.moduli[n][0]) - x) < largo(n) / 2 + 4 &&
                                    Math.abs(Y(conf.moduli[n][1]) - y) < MEZZO + 8
                            ) ?? null
                        );
                    }
                }
            };
        },
        tocca(n) {
            if (!cambia) {
                scelto = scelto === n ? null : n;
                detto = null;
            } else if (!scelto) {
                scelto = n;
                detto = `${n} usa… tocca il secondo modulo.`;
            } else {
                if (scelto !== n) {
                    const c = usa[scelto].includes(n);
                    usa[scelto] = c ? usa[scelto].filter(x => x !== n) : [...usa[scelto], n];
                    detto = c ? `${scelto} non usa più ${n}.` : `Adesso ${scelto} usa ${n}.`;
                } else detto = 'Un modulo non ha bisogno di una freccia verso se stesso.';
                scelto = null;
            }
        },
        riparti: parti,
        stato: () => ({ scelto, cicli: cicli(usa), frecce: Object.values(usa).flat().length, cambia })
    };
}
