/** Il teletrasporto con una coppia imperfetta: dove arriva ogni stato, quanto gli somiglia, e quante coppie brutte servono per
 * ricavarne una buona. */
import { numero } from '../../calcolo.js';
import { arriva, coppiaCon, distilla, fedeltaDi, fedeltaTrasporto, SENZA_COPPIA, sulBordo } from '../../quantistica.js';
import { Sezione } from '../miscele/sezione.js';
import { sv } from '../comune.js';
import { quanto } from '../periodo/misure.js';
import { percento } from '../punti.js';

export const titolo = 'Fedeltà del teletrasporto e distillazione';
export const predefiniti = { difetto: 'bianco', F: 0.8, stato: 60, giri: 0 };
const S = new Sezione(126, 150, 92),
    [DA, LARGA] = [262, 150],
    FRASI = {
        fase: 'La coppia sbaglia soltanto i segni: 0 e 1 arrivano indenni, le sovrapposizioni si rovinano.',
        scambio: 'La coppia sbaglia soltanto gli scambi: |+⟩ e |−⟩ arrivano indenni, 0 e 1 si confondono.'
    };

export function apri(q) {
    const { conf } = q;
    let { F, stato, giri } = conf;
    const cF = q.corsa('fedeltà della coppia', F, {
            min: 0.25,
            max: 1,
            passo: 0.01,
            scritto: v => numero(v, 2),
            al: v => (F = v)
        }),
        cs = q.corsa('stato spedito, gradi dalla verticale', stato, {
            min: 0,
            max: 355,
            passo: 5,
            scritto: v => `${numero(v, 0)}°`,
            al: v => (stato = v)
        }),
        cg = q.corsa('giri di distillazione', giri, { min: 0, max: 8, al: v => (giri = v) }),
        /** La fedeltà dopo i giri scelti, e quante coppie di partenza sono servite in media. */
        dopo = () => {
            let [f, coppie] = [F, 1];
            for (let k = 0; k < (conf.difetto === 'bianco' ? giri : 0); k++) {
                const d = distilla(f);
                coppie *= 2 / d.p;
                f = d.F;
            }
            return { f, coppie };
        };
    return {
        disegna() {
            const { f, coppie } = dopo(),
                pesi = coppiaCon(f, conf.difetto),
                v = sulBordo(stato),
                w = arriva(pesi, v),
                media = fedeltaTrasporto(f),
                barre = [
                    ['questo stato', fedeltaDi(pesi, v), 'uno'],
                    ['in media', media, 'zero']
                ];
            cg.nodo.hidden = conf.difetto !== 'bianco';
            q.conti([
                ['fedeltà media del teletrasporto', numero(media, 3)],
                ['fedeltà per questo stato', numero(fedeltaDi(pesi, v), 3)],
                ...(conf.difetto === 'bianco'
                    ? [
                          ['fedeltà della coppia distillata', numero(f, 3)],
                          ['coppie di partenza per ognuna', quanto(coppie)]
                      ]
                    : [])
            ]);
            return {
                figura: [
                    ...S.fondo(),
                    S.ellisse(
                        {
                            k: [0, 1, 2].map(
                                k =>
                                    arriva(
                                        pesi,
                                        [0, 1, 2].map(j => +(j === k))
                                    )[k]
                            ),
                            t: [0, 0, 0]
                        },
                        'ellisse-q'
                    ),
                    S.freccia(v, 'ombra'),
                    S.freccia(w, 'totale'),
                    ...barre.flatMap(([nome, valore, classe], k) => {
                        const y = 76 + 70 * k;
                        return [
                            sv('text', { x: DA, y: y - 8, class: 'tacca sinistra' }, nome),
                            sv('rect', { x: DA, y, width: LARGA, height: 26, rx: 4, class: 'corsia-q' }),
                            sv('rect', {
                                x: DA,
                                y,
                                width: (LARGA * valore).toFixed(1),
                                height: 26,
                                rx: 4,
                                class: `barra-q ${classe}`
                            }),
                            sv('text', { x: DA + LARGA + 8, y: y + 18, class: 'tacca sinistra' }, percento(valore, 0))
                        ];
                    }),
                    sv('line', {
                        x1: DA + LARGA * SENZA_COPPIA,
                        y1: 62,
                        x2: DA + LARGA * SENZA_COPPIA,
                        y2: 184,
                        class: 'limite-q vera'
                    }),
                    sv('text', { x: DA + LARGA * SENZA_COPPIA, y: 204, class: 'tacca' }, 'senza coppia: 67%'),
                    sv('text', { x: DA, y: 236, class: 'tacca sinistra' }, 'grigia: spedito'),
                    sv('text', { x: DA, y: 254, class: 'tacca sinistra nome-due' }, 'gialla: arrivato')
                ],
                alto: 272,
                bene: media > 0.95,
                frase:
                    media <= SENZA_COPPIA + 1e-9
                        ? 'Questa coppia è inutile: misurare lo stato e raccontare la lettura al telefono dà lo stesso risultato.'
                        : conf.difetto !== 'bianco'
                          ? FRASI[conf.difetto]
                          : giri && F > 0.5
                            ? `Ogni giro sacrifica almeno metà delle coppie, e quelle che restano sono migliori: ora la fedeltà è ${numero(f, 3)}.`
                            : 'Ogni stato arriva accorciato verso il centro, nella stessa misura in tutte le direzioni.'
            };
        },
        riparti() {
            ({ F, stato, giri } = conf);
            cF.scrivi(F);
            cs.scrivi(stato);
            cg.scrivi(giri);
        },
        stato() {
            const { f, coppie } = dopo();
            return { F, stato, giri, difetto: conf.difetto, distillata: f, coppie, media: fedeltaTrasporto(f) };
        }
    };
}
