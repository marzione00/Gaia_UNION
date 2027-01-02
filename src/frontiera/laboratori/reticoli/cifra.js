/** Il cifrario di Regev letto su un cerchio di q posti. Chi ha il segreto toglie la maschera e trova l'errore accumulato: vicino
 * allo zero se il bit era 0, vicino a mezzo giro se era 1. */
import { chiaveRegev, cifraRegev, decifraRegev, guastoRegev } from '../../quantistica.js';
import { generatore } from '../../probabilita.js';
import { pulsante, scelta, sv } from '../comune.js';
import { aDieci } from '../periodo/misure.js';
import { percento } from '../punti.js';

export const titolo = 'Cifrario di Regev';
export const predefiniti = { q: 97, m: 20, eta: 1, bit: 1, seme: 1 };
const [CX, CY, R] = [132, 150, 104],
    N = 4,
    TANTI = 150;

export function apri(Q) {
    const { conf } = Q;
    let { m, eta, bit, seme } = conf;
    const cm = Q.corsa('equazioni nella chiave pubblica', m, { min: 8, max: 80, passo: 4, al: v => (m = v) }),
        ce = Q.corsa('ampiezza degli errori', eta, { min: 1, max: 6, al: v => (eta = v) }),
        campo = scelta(
            'Bit',
            [
                [0, 'zero'],
                [1, 'uno']
            ],
            bit,
            v => {
                bit = Number(v);
                Q.mostra();
            }
        );
    Q.comandi.append(
        campo,
        pulsante('Cifra di nuovo', () => {
            seme++;
            Q.mostra();
        })
    );
    const punto = (v, r) => {
            const t = (2 * Math.PI * v) / conf.q;
            return [CX + r * Math.sin(t), CY - r * Math.cos(t)];
        },
        arco = (da, a, r) => {
            const [[x1, y1], [x2, y2]] = [punto(da, r), punto(a, r)];
            return `M${CX} ${CY}L${x1.toFixed(1)} ${y1.toFixed(1)}A${r} ${r} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}Z`;
        },
        /** Una chiave, il messaggio mostrato, e molti altri messaggi con lo stesso bit. */
        prova = () => {
            const K = chiaveRegev({ q: conf.q, n: N, m, eta, seme }),
                caso = generatore(seme + 77),
                C = cifraRegev(K, bit, caso),
                altri = Array.from({ length: TANTI }, () => decifraRegev(K, cifraRegev(K, bit, caso)));
            return { K, C, D: decifraRegev(K, C), altri };
        };
    return {
        disegna() {
            const { C, D, altri } = prova(),
                guasto = guastoRegev({ q: conf.q, m, eta }),
                meta = Math.floor(conf.q / 2),
                [x, y] = punto(D.resta, R),
                sbagliati = altri.filter(a => a.bit !== bit).length;
            Q.conti([
                ['ciò che resta tolta la maschera', `${D.resta} su ${conf.q}`],
                ['bit letto', String(D.bit)],
                ['errori nella chiave pubblica, al più', `±${eta}`],
                [
                    'probabilità di leggere male',
                    guasto === 0 ? 'zero' : guasto < 1e-4 ? aDieci(Math.log10(guasto), 1) : percento(guasto, 2)
                ]
            ]);
            return {
                figura: [
                    sv('path', { d: arco(-conf.q / 4, conf.q / 4, R), class: 'zona-s uno' }),
                    sv('path', { d: arco(conf.q / 4, (3 * conf.q) / 4, R), class: 'zona-s tre' }),
                    sv('circle', { cx: CX, cy: CY, r: R, class: 'cerchio-giro' }),
                    ...altri.map((a, k) => {
                        const [px, py] = punto(a.resta, R - 12 - (k % 9) * 7);
                        return sv('circle', { cx: px.toFixed(1), cy: py.toFixed(1), r: 2.4, class: 'dato cinque' });
                    }),
                    sv('line', { x1: CX, y1: CY, x2: x.toFixed(1), y2: y.toFixed(1), class: 'lancetta-q due' }),
                    sv('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: 6.5, class: 'dato due' }),
                    sv('text', { x: CX, y: CY - R - 10, class: 'tacca' }, '0, cioè bit 0'),
                    sv('text', { x: CX, y: CY + R + 20, class: 'tacca' }, `${meta}, cioè bit 1`),
                    sv('text', { x: 272, y: 40, class: 'tacca sinistra' }, 'messaggio cifrato'),
                    sv('text', { x: 272, y: 62, class: 'tacca sinistra cifre-q' }, `u = (${C.u.join(', ')})`),
                    sv('text', { x: 272, y: 84, class: 'tacca sinistra cifre-q' }, `v = ${C.v}`),
                    sv('text', { x: 272, y: 126, class: 'tacca sinistra' }, 'somma delle equazioni scelte'),
                    ...C.scelte.map((si, k) =>
                        sv('rect', {
                            x: 272 + 9 * (k % 20),
                            y: 136 + 11 * Math.floor(k / 20),
                            width: 7,
                            height: 9,
                            rx: 1.5,
                            class: si ? 'barra-q zero' : 'barra-q caso'
                        })
                    ),
                    sv('text', { x: 272, y: 206, class: 'tacca sinistra' }, 'puntini: altri 150 messaggi'),
                    sv('text', { x: 272, y: 224, class: 'tacca sinistra' }, 'con lo stesso bit,'),
                    sv(
                        'text',
                        { x: 272, y: 242, class: `tacca sinistra ${sbagliati ? 'esito-no' : 'esito-si'}` },
                        sbagliati ? `letti male: ${sbagliati}` : 'tutti letti bene'
                    )
                ],
                alto: 288,
                bene: D.bit === bit && guasto < 1e-6,
                frase:
                    guasto < 1e-9
                        ? 'Gli errori sommati restano lontani dal confine: il bit si legge senza incertezza.'
                        : guasto < 1e-3
                          ? 'Gli errori sommati si allargano, e il confine è ancora lontano.'
                          : D.bit === bit
                            ? 'Gli errori arrivano al confine: questo messaggio si è salvato, altri si leggono male.'
                            : 'L’errore sommato ha superato un quarto di giro: Bruno legge il bit sbagliato.'
            };
        },
        scritta: () =>
            `v-\\mathbf u\\cdot\\mathbf s=\\textstyle\\sum e_i${bit ? '+\\lfloor q/2\\rfloor' : ''}\\pmod{${conf.q}}`,
        riparti() {
            ({ m, eta, bit, seme } = conf);
            cm.scrivi(m);
            ce.scrivi(eta);
            campo.querySelector('select').value = bit;
        },
        stato() {
            const { C, D, altri } = prova();
            return {
                q: conf.q,
                m,
                eta,
                bit,
                seme,
                u: C.u,
                v: C.v,
                resta: D.resta,
                letto: D.bit,
                sbagliati: altri.filter(a => a.bit !== bit).length,
                guasto: guastoRegev({ q: conf.q, m, eta })
            };
        }
    };
}
