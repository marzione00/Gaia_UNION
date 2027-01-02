/** Una fase diventa una probabilità: il controllo fra due H legge il coseno dell'angolo. Ripetere la porta moltiplica
 * l'angolo, e una lettura distingue meglio fasi vicine, al prezzo di qualche equivoco in più. */
import { numero } from '../../calcolo.js';
import { corsaDi, leggeZero } from '../../quantistica.js';
import { casella, sv } from '../comune.js';
import { Piano } from '../piano.js';
import { assi, pallino, percento, quote } from '../punti.js';
import { quadrante } from '../trasformata/quadrante.js';

export const titolo = 'Prova di Hadamard: dalla fase alla probabilità';
export const predefiniti = { fase: 0.2, potenza: 0, quarto: false, colpi: 100, seme: 3 };

export function apri(q) {
    const { conf } = q;
    let { fase, potenza, quarto } = conf;
    const cf = q.corsa('fase della porta, in giri', fase, {
            min: 0,
            max: 0.99,
            passo: 0.01,
            scritto: v => numero(v, 2),
            al: v => (fase = v)
        }),
        cp = q.corsa('volte che si ripete la porta', potenza, {
            min: 0,
            max: 4,
            scritto: v => String(2 ** v),
            al: v => (potenza = v)
        }),
        cq = q.aggiungi(
            casella('gira prima di un quarto indietro', quarto, v => {
                quarto = v;
                q.mostra();
            })
        );
    return {
        disegna() {
            const volte = 2 ** potenza,
                giro = (fase * volte) % 1,
                p = leggeZero(giro, quarto),
                contati = Math.round(corsaDi(p, conf.colpi, conf.seme).at(-1) * conf.colpi),
                F = new Piano([0, 1], [0, 1], { alto: 52, basso: 228, sinistra: 236, destra: 444 }),
                curva = Array.from({ length: 201 }, (_, k) => [k / 200, leggeZero((k / 200) * volte, quarto)]),
                // le altre fasi che darebbero la stessa probabilità
                gemelle = curva
                    .slice(1)
                    .flatMap(([x, y], k) => ((y - p) * (curva[k][1] - p) < 0 || y === p ? [x] : []))
                    .filter(x => Math.abs(x - fase) > 0.012);
            q.conti([
                ['angolo della lancetta', `${numero(360 * giro, 1)}°`],
                ['probabilità di leggere 0', percento(p)],
                [`zeri su ${conf.colpi} esecuzioni`, String(contati)],
                ['altre fasi con la stessa probabilità', String(gemelle.length)]
            ]);
            return {
                figura: [
                    quadrante(104, 140, 76, giro, {
                        classe: 'due',
                        ombra: potenza ? fase : null,
                        nome: volte === 1 ? 'dopo una porta' : `dopo ${volte} porte`
                    }),
                    sv('text', { x: 444, y: 34, class: 'tacca destra' }, 'probabilità di 0, secondo la fase'),
                    ...quote(F, [0, 0.5, 1], v => percento(v, 0)),
                    F.spezzata(curva, 'spezzata uno'),
                    F.orizzontale(p, 'livella'),
                    ...gemelle.map(x => pallino({ x: F.X(x), y: F.Y(p), r: 4 }, 'vuoto')),
                    ...assi(F, { segni: [0, 0.25, 0.5, 0.75, 1], scrivi: v => numero(v, 2) }),
                    pallino({ x: F.X(fase), y: F.Y(p), r: 5.5 }, 'due')
                ],
                alto: 262,
                frase:
                    potenza === 0
                        ? 'La stessa probabilità viene da due fasi diverse, una per ogni verso di rotazione.'
                        : `Con ${volte} porte una piccola differenza di fase si vede ${volte} volte meglio, ma le fasi compatibili si moltiplicano.`
            };
        },
        riparti() {
            ({ fase, potenza, quarto } = conf);
            cf.scrivi(fase);
            cp.scrivi(potenza);
            cq.querySelector('input').checked = quarto;
        },
        stato: () => ({ fase, potenza, quarto, zero: leggeZero(fase * 2 ** potenza, quarto) })
    };
}
