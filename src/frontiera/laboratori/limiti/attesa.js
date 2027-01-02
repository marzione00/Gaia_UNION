/** Aspettare con il tempo contato: per ogni partenza si esegue la regola di Collatz fino a scadenza. Chi ha finito è sicuro, di
 * chi manca non si sa ancora nulla. */
import { collatz, conTempo } from '../../teorica.js';
import { sv } from '../comune.js';
import { LARGO, toccato } from '../piano.js';

export const titolo = 'Congettura di Collatz: esecuzione a tempo limitato';
export const predefiniti = { quante: 100, tempo: 20, scelta: null };
const COLONNE = 20;

export function apri(q) {
    const { conf } = q;
    let { tempo, scelta } = conf;
    const corsa = q.corsa('passi concessi', tempo, { min: 0, max: 130, al: v => (tempo = v) });
    return {
        disegna() {
            const esiti = conTempo(conf.quante, tempo),
                fermi = esiti.filter(e => e !== null).length,
                c = (LARGO - 16) / COLONNE,
                strada = scelta && collatz(scelta, tempo);
            q.conti([
                ['finiti', String(fermi)],
                ['ancora in corsa', String(conf.quante - fermi)]
            ]);
            return {
                figura: esiti.map((e, k) => {
                    const [i, j] = [Math.floor(k / COLONNE), k % COLONNE];
                    return sv(
                        'g',
                        { class: `partenza ${e === null ? 'corre' : 'ferma'} ${scelta === k + 1 ? 'qui' : ''}` },
                        sv('rect', { x: 8 + j * c + 1, y: 8 + i * 30, width: c - 2, height: 27, rx: 4 }),
                        sv('text', { x: 8 + (j + 0.5) * c, y: 8 + i * 30 + 18 }, String(k + 1))
                    );
                }),
                alto: 12 + Math.ceil(conf.quante / COLONNE) * 30,
                bene: fermi === conf.quante,
                frase: strada
                    ? strada.ferma
                        ? `Da ${scelta} si arriva a 1 in ${strada.passi} passi, passando per ${strada.cima}.`
                        : `Da ${scelta}, dopo ${tempo} passi, si è a ${strada.via.at(-1)}: potrebbe mancare poco, o moltissimo.`
                    : fermi === conf.quante
                      ? 'Hanno finito tutti. Per queste partenze la domanda è chiusa, per tutte le altre resta aperta.'
                      : `Con ${tempo} passi hanno finito in ${fermi}. Degli altri ${conf.quante - fermi} si sa soltanto che non hanno ancora finito.`,
                toccato: {
                    valori(svg, evento) {
                        const [x, y] = toccato(svg, evento),
                            [i, j] = [Math.floor((y - 8) / 30), Math.floor((x - 8) / c)],
                            k = i * COLONNE + j + 1;
                        return j >= 0 && j < COLONNE && i >= 0 && k <= conf.quante ? k : null;
                    }
                }
            };
        },
        riparti() {
            ({ tempo, scelta } = conf);
            corsa.scrivi(tempo);
        },
        tocca: k => (scelta = scelta === k ? null : k),
        stato: () => ({ tempo, scelta, fermi: conTempo(conf.quante, tempo).filter(e => e !== null).length })
    };
}
