/** Tre durate su una linea del tempo: gli anni per cambiare i sistemi, gli anni in cui un dato deve restare segreto, e la curva
 * di chi scommette su quando arriverà la macchina. */
import { numero } from '../../calcolo.js';
import { entro, esposti } from '../../quantistica.js';
import { sv } from '../comune.js';
import { Piano } from '../piano.js';
import { assi, percento, quote } from '../punti.js';

export const titolo = 'Esposizione dei dati registrati oggi';
export const predefiniti = { migra: 8, segreto: 10, mediana: 2040, larghezza: 3 };
const OGGI = 2027,
    FINE = 2070;

export function apri(q) {
    const { conf } = q;
    let { migra, segreto, mediana } = conf;
    const anni = v => `${numero(v, 0)} anni`,
        cm = q.corsa('durata della migrazione', migra, { min: 1, max: 15, scritto: anni, al: v => (migra = v) }),
        cs = q.corsa('anni in cui il dato deve restare segreto', segreto, {
            min: 0,
            max: 30,
            scritto: anni,
            al: v => (segreto = v)
        }),
        cd = q.corsa('la macchina arriva verso il', mediana, { min: 2030, max: 2060, al: v => (mediana = v) });
    return {
        disegna() {
            const { larghezza } = conf,
                E = esposti({ oggi: OGGI, migra, segreto, mediana, larghezza }),
                P = new Piano([OGGI, FINE], [0, 1], { alto: 100, basso: 232, sinistra: 48, destra: 440 }),
                f = x => entro(x, mediana, larghezza),
                striscia = (da, a, y, classe, nome) => [
                    sv('rect', {
                        x: P.X(da),
                        y,
                        width: Math.max(1, P.X(Math.min(FINE, a)) - P.X(da)),
                        height: 24,
                        rx: 4,
                        class: `barra-q ${classe}`
                    }),
                    sv('text', { x: P.X(da), y: y - 5, class: 'tacca sinistra' }, nome)
                ],
                primo = entro(OGGI + segreto, mediana, larghezza),
                ultimo = entro(E.scade, mediana, larghezza);
            q.conti([
                ['ultimo dato spedito con i sistemi vecchi', String(E.ultimo)],
                ['anno in cui smette di contare', String(E.scade)],
                ['un dato spedito oggi verrà letto in tempo', percento(primo, 0)],
                ['l’ultimo spedito', percento(ultimo, 0)],
                ['parte esposta di tutti i dati', percento(E.quota, 0)]
            ]);
            return {
                figura: [
                    ...striscia(OGGI, E.ultimo, 22, 'zero', 'migrazione'),
                    ...striscia(E.ultimo, E.scade, 64, 'uno', 'segreto dell’ultimo dato'),
                    ...quote(P, [0, 0.5, 1], v => percento(v, 0)),
                    ...P.dentro(
                        P.spezzata(
                            [
                                [OGGI, 0],
                                ...Array.from({ length: 87 }, (_, k) => [OGGI + k / 2, f(OGGI + k / 2)]),
                                [FINE, 0]
                            ],
                            'ellisse-q',
                            { chiusa: true }
                        ),
                        P.verticale(E.ultimo, 'limite-q uno'),
                        P.verticale(E.scade, 'limite-q due')
                    ),
                    ...assi(P, { segni: [2030, 2040, 2050, 2060, 2070], scrivi: String }),
                    sv(
                        'text',
                        { x: 48, y: 268, class: 'tacca sinistra nome-tre' },
                        'verde: probabilità che la macchina esista già'
                    )
                ],
                alto: 278,
                bene: E.quota < 0.05,
                frase:
                    E.quota < 0.05
                        ? 'Con queste durate quasi tutti i dati smettono di contare prima che qualcuno possa leggerli.'
                        : primo > 0.5
                          ? 'Anche ciò che si spedisce oggi verrà letto quando conta ancora: per questi dati si è già in ritardo.'
                          : 'Chi registra oggi potrà leggere una parte dei dati quando contano ancora. Ogni anno di migrazione in meno la riduce.'
            };
        },
        riparti() {
            ({ migra, segreto, mediana } = conf);
            cm.scrivi(migra);
            cs.scrivi(segreto);
            cd.scrivi(mediana);
        },
        stato: () => ({
            migra,
            segreto,
            mediana,
            ...esposti({ oggi: OGGI, migra, segreto, mediana, larghezza: conf.larghezza }),
            primo: entro(OGGI + segreto, mediana, conf.larghezza)
        })
    };
}
