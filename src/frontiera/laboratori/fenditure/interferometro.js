/** Un fotone alla volta in un interferometro: due specchi semiriflettenti, due strade, due contatori. Chiudere una strada
 * accende il contatore che prima restava muto. */
import { numero } from '../../calcolo.js';
import { interferometro } from '../../quantistica.js';
import { generatore } from '../../probabilita.js';
import { pulsante, scelta, sv } from '../comune.js';
import { Piano } from '../piano.js';
import { assi, pallino, percento, quote } from '../punti.js';

export const titolo = 'Strade: un interferometro, un fotone alla volta';
export const predefiniti = { fase: 0, chiusa: 'nessuna', fotoni: 1000 };
const NOMI = { nessuna: 'nessuna delle due', alta: 'quella in alto', bassa: 'quella in basso' };
const [X1, X2, SU, GIU] = [120, 320, 40, 128];

export function apri(q) {
    const { conf } = q;
    let { fase, chiusa } = conf,
        seme = 1;
    const cf = q.corsa('fase in più sulla strada in basso', fase, {
            min: 0,
            max: 360,
            passo: 5,
            scritto: v => `${v}°`,
            al: v => (fase = v)
        }),
        menu = scelta('Strada chiusa', Object.entries(NOMI), chiusa, v => {
            chiusa = v;
            q.mostra();
        });
    q.aggiungi(menu);
    q.comandi.append(
        pulsante('Altri mille fotoni', () => {
            seme++;
            q.mostra();
        })
    );
    const adesso = (f = fase) => interferometro((f * Math.PI) / 180, { chiusa: chiusa === 'nessuna' ? null : chiusa });
    return {
        disegna() {
            const { uscite, persa } = adesso(),
                r = generatore(seme),
                conta = [0, 0, 0];
            for (let k = 0; k < conf.fotoni; k++) {
                const x = r();
                conta[x < uscite[0] ? 0 : x < uscite[0] + uscite[1] ? 1 : 2]++;
            }
            const linea = (x1, y1, x2, y2, classe) => sv('line', { x1, y1, x2, y2, class: classe }),
                specchio = (x, y, classe) => linea(x - 15, y - 15, x + 15, y + 15, `specchio-q ${classe}`),
                raggio = (viva, ...p) => linea(...p, `raggio-q${viva ? '' : ' spento'}`),
                contatore = (x, y, nome, p) => [
                    sv('circle', { cx: x, cy: y, r: 13, class: 'contatore-q', style: `--quanto:${p.toFixed(3)}` }),
                    sv('text', { x: x + 20, y: y + 5, class: 'tacca sinistra nome-tappa' }, nome)
                ],
                F = new Piano([0, 360], [0, 1], { alto: 200, basso: 296, sinistra: 44, destra: 444 }),
                curva = k => Array.from({ length: 121 }, (_, i) => [3 * i, adesso(3 * i).uscite[k]]);
            q.conti([
                ['probabilità al contatore A', percento(uscite[0])],
                ['probabilità al contatore B', percento(uscite[1])],
                ...(persa > 1e-9 ? [['fotoni fermati dall’ostacolo', percento(persa)]] : []),
                [`scatti di A e di B su ${conf.fotoni}`, `${conta[0]} e ${conta[1]}`]
            ]);
            return {
                figura: [
                    raggio(true, 40, SU, X1, SU),
                    raggio(true, X1, SU, X2, SU),
                    raggio(true, X1, SU, X1, GIU),
                    raggio(chiusa !== 'bassa', X1, GIU, X2, GIU),
                    raggio(chiusa !== 'alta', X2, SU, X2, GIU),
                    raggio(uscite[0] > 1e-3, X2, GIU, 384, GIU),
                    raggio(uscite[1] > 1e-3, X2, GIU, X2, 164),
                    specchio(X1, SU, 'meta'),
                    specchio(X2, SU, ''),
                    specchio(X1, GIU, ''),
                    specchio(X2, GIU, 'meta'),
                    sv('rect', { x: 190, y: GIU - 11, width: 60, height: 22, rx: 5, class: 'vetrino-q' }),
                    sv('text', { x: 220, y: GIU + 5, class: 'tacca nome-tappa' }, `${fase}°`),
                    chiusa === 'alta'
                        ? sv('rect', { x: 214, y: SU - 14, width: 10, height: 28, class: 'ostacolo-q' })
                        : null,
                    chiusa === 'bassa'
                        ? sv('rect', { x: 268, y: GIU - 14, width: 10, height: 28, class: 'ostacolo-q' })
                        : null,
                    ...contatore(398, GIU, 'A', uscite[0]),
                    ...contatore(X2, 168, 'B', uscite[1]),
                    ...quote(F, [0.5, 1], v => percento(v, 0)),
                    F.spezzata(curva(0), 'spezzata uno'),
                    F.spezzata(curva(1), 'spezzata due'),
                    ...assi(F, { segni: [0, 90, 180, 270, 360], scrivi: v => `${v}°` }),
                    pallino({ x: F.X(fase), y: F.Y(uscite[0]), r: 5 }, 'uno'),
                    pallino({ x: F.X(fase), y: F.Y(uscite[1]), r: 5 }, 'due'),
                    sv('text', { x: 50, y: 190, class: 'tacca sinistra nome-uno' }, 'A'),
                    sv('text', { x: 68, y: 190, class: 'tacca sinistra nome-due' }, 'B')
                ],
                alto: 330,
                bene: uscite[0] < 1e-9 || uscite[1] < 1e-9,
                frase:
                    chiusa !== 'nessuna'
                        ? 'Una strada è chiusa: la fase è diventata indifferente, e chi arriva si divide a metà fra A e B.'
                        : uscite[1] < 1e-9
                          ? 'Al contatore B le due strade si annullano: resta muto.'
                          : uscite[0] < 1e-9
                            ? 'Al contatore A le due strade si annullano: resta muto.'
                            : `Le due strade si sommano in parte: la differenza fra A e B vale il coseno della fase, ${numero(uscite[0] - uscite[1], 2)}.`
            };
        },
        riparti() {
            ({ fase, chiusa } = conf);
            cf.scrivi(fase);
            menu.querySelector('select').value = chiusa;
        },
        stato: () => ({ fase, chiusa, uscite: adesso().uscite, persa: adesso().persa })
    };
}
