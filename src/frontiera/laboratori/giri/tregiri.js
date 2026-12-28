/** Tre manopole per raggiungere una porta qualunque: un giro attorno a z, uno attorno a y, un altro attorno a z. I cerchi vuoti
 * dicono dove la porta voluta manda |0⟩ e |+⟩, i pallini pieni dove li mandano le manopole. */
import { numero } from '../../calcolo.js';
import { catena, divario, giro, porta, smentita, strada, treGiri } from '../../quantistica.js';
import { generatore } from '../../probabilita.js';
import { pulsante, sv } from '../comune.js';
import { percento } from '../punti.js';
import { Palla } from './palla.js';

export const titolo = 'Giri: tre manopole per una porta';
export const predefiniti = { meta: [[1, 0, 1], 180], angoli: [0, 0, 0], seme: 3 };
const Z = [0, 0, 1],
    Y = [0, 1, 0],
    X = [1, 0, 0],
    PASSO = 5;

export function apri(q) {
    const { conf } = q;
    let angoli, meta, caso;
    const copia = () => {
        angoli = [...conf.angoli];
        meta = giro(...conf.meta);
        caso = generatore(conf.seme);
    };
    copia();
    const corse = ['primo giro, attorno a z', 'secondo giro, attorno a y', 'terzo giro, attorno a z'].map((nome, k) =>
            q.corsa(nome, angoli[k], {
                min: k === 1 ? 0 : -180,
                max: 180,
                passo: PASSO,
                scritto: v => `${numero(v, 0)}°`,
                al: v => (angoli[k] = v)
            })
        ),
        scrivi = () => corse.forEach((c, k) => c.scrivi(angoli[k])),
        giri = () => [giro(Z, angoli[0]), giro(Y, angoli[1]), giro(Z, angoli[2])],
        /** I tre angoli della porta voluta, riportati fra −180° e 180° e arrotondati al passo delle manopole. */
        soluzione = () =>
            treGiri(meta).map(v => {
                const g = PASSO * Math.round(v / PASSO);
                return g > 180 ? g - 360 : g < -180 ? g + 360 : g;
            });
    q.comandi.append(
        pulsante('Mostra i tre angoli', () => {
            angoli = soluzione();
            scrivi();
            q.mostra();
        }),
        pulsante('Un’altra porta', () => {
            const a = () => PASSO * Math.round((360 * caso() - 180) / PASSO);
            meta = catena([giro(Z, a()), giro(Y, Math.abs(a())), giro(Z, a())]);
            angoli = [0, 0, 0];
            scrivi();
            q.mostra();
        })
    );
    return {
        disegna() {
            const S = new Palla(130, 154, 104),
                tutto = catena(giri()),
                d = divario(tutto, meta),
                arrivo = (v, classe) => [
                    S.pallino(porta(meta, v), `anello-giro ${classe}`, 8),
                    S.pallino(porta(tutto, v), `punta-q ${classe}`, 4.5)
                ];
            let qui = Z;
            q.conti([
                ['giro che manca per arrivare', `${numero(d, 0)}°`],
                ['errore nel caso peggiore', percento(smentita(tutto, meta))]
            ]);
            return {
                figura: [
                    ...S.fondo(),
                    ...giri().map((g, k) => {
                        const via = S.via(strada(g, qui), `traccia-giro ${k === 1 ? 'seconda' : ''}`);
                        qui = porta(g, qui);
                        return via;
                    }),
                    ...arrivo(Z, 'uno'),
                    ...arrivo(X, 'due'),
                    sv('text', { x: 276, y: 92, class: 'tacca sinistra nome-uno' }, 'arrivo di |0⟩'),
                    sv('text', { x: 276, y: 116, class: 'tacca sinistra nome-due' }, 'arrivo di |+⟩'),
                    sv('text', { x: 276, y: 146, class: 'tacca sinistra' }, 'vuoto: la porta voluta'),
                    sv('text', { x: 276, y: 166, class: 'tacca sinistra' }, 'pieno: le tue manopole')
                ],
                alto: 304,
                bene: d < 0.5,
                frase:
                    d < 0.5
                        ? 'Le tre manopole fanno la porta voluta: due punti al loro posto bastano a fissare tutto il giro.'
                        : divario(giro(Z, 0), tutto) < 0.5
                          ? 'Le manopole sono a zero: scegli il secondo giro guardando l’altezza dell’arrivo di |0⟩.'
                          : 'I due pallini pieni devono entrare nei loro cerchi vuoti.'
            };
        },
        riparti() {
            copia();
            scrivi();
        },
        stato: () => ({ angoli: [...angoli], manca: divario(catena(giri()), meta), soluzione: soluzione() })
    };
}
