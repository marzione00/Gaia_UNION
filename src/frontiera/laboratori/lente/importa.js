/** Quanto conta una misura per un modello già fatto: si rimescolano i suoi valori fra i casi e si guarda quanto cala la quota
 * di risposte giuste. Se due misure dicono la stessa cosa, ognuna da sola sembra inutile. */
import { foresta, votiDi } from '../../apprendimento.js';
import { MISURE, VINI, VITIGNO } from '../../apprendimento/vini.js';
import { importanza, vince } from '../../neurali.js';
import { generatore } from '../../probabilita.js';
import { mescola } from '../../statistica/estrai.js';
import { casella, sv } from '../comune.js';
import { percento } from '../punti.js';

export const titolo = 'Importanza delle variabili per permutazione';
export const predefiniti = { misure: [6, 9, 12], seme: 2, insieme: false };
/** Le misure fra cui scegliere: le prime tre dicono quasi la stessa cosa. */
const OFFERTE = [6, 5, 11, 9, 12, 0];
export const GEMELLE = [6, 5, 11];
const pronte = new Map();
/** Una foresta che riconosce il vitigno da poche misure, e i suoi conti su sessanta vini mai visti. */
export function giudica(misure, seme = 2) {
    const chiave = `${misure}|${seme}`;
    if (!pronte.has(chiave)) {
        const ordine = mescola(
                VINI.map((_, i) => i),
                generatore(4)
            ),
            colonne = i => misure.map(j => VINI[i][j]),
            [visti, prova] = [ordine.slice(0, 118), ordine.slice(118)],
            F = foresta(
                visti.map(colonne),
                visti.map(i => VITIGNO[i]),
                { classi: 3, alberi: 60, seme, quante: 1 }
            ).alberi,
            indovina = x => vince(votiDi(F, x, 3)),
            X = prova.map(colonne),
            y = prova.map(i => VITIGNO[i]),
            gemelle = misure.map((m, j) => (GEMELLE.includes(m) ? j : -1)).filter(j => j >= 0),
            gruppi = [...misure.map((_, j) => [j]), gemelle];
        pronte.set(chiave, {
            giuste: X.filter((x, i) => indovina(x) === y[i]).length,
            tutte: X.length,
            peso: importanza(indovina, X, y, { volte: 20, seme: 3, gruppi })
        });
    }
    return pronte.get(chiave);
}

export function apri(q) {
    const { conf } = q;
    let misure = [...conf.misure],
        insieme = conf.insieme;
    const spunte = OFFERTE.map(j =>
            casella(MISURE[j], misure.includes(j), v => {
                const nuove = OFFERTE.filter(m => (m === j ? v : misure.includes(m)));
                if (nuove.length) misure = nuove;
                veste();
                q.mostra();
            })
        ),
        tutt = casella('Rimescolare insieme le misure gemelle', insieme, v => {
            insieme = v;
            q.mostra();
        }),
        veste = () => spunte.forEach((s, k) => (s.querySelector('input').checked = misure.includes(OFFERTE[k])));
    for (const s of [...spunte, tutt]) q.aggiungi(s);
    return {
        disegna() {
            const { giuste, tutte, peso } = giudica(misure, conf.seme),
                gemelle = misure.filter(m => GEMELLE.includes(m)).length,
                barre = [
                    ...misure.map((m, j) => ({ nome: MISURE[m], ...peso[j], gemella: GEMELLE.includes(m) })),
                    ...(insieme && gemelle > 1 ? [{ nome: 'le gemelle insieme', ...peso.at(-1), gruppo: true }] : [])
                ],
                u = 480,
                X0 = 196;
            q.conti([
                ['vini nuovi riconosciuti', `${giuste} su ${tutte}`],
                ['misure usate dal modello', String(misure.length)]
            ]);
            const deboli = barre.filter(b => b.gemella && b.media < 0.06).length;
            return {
                figura: [
                    sv(
                        'text',
                        { x: 20, y: 20, class: 'tacca sinistra' },
                        'risposte giuste perse rimescolando la misura'
                    ),
                    ...barre.flatMap(({ nome, media, incerta, gruppo, gemella }, k) => {
                        const y = 34 + k * 34,
                            l = Math.max(1, u * Math.max(0, media));
                        return [
                            sv('text', { x: X0 - 8, y: y + 16, class: 'tacca destra' }, nome),
                            sv('rect', {
                                x: X0,
                                y: y + 2,
                                width: l.toFixed(1),
                                height: 20,
                                rx: 3,
                                class: `quota ${gruppo ? 'tre' : gemella ? 'due' : 'uno'}`
                            }),
                            sv('line', {
                                x1: X0 + Math.max(0, u * (media - incerta)),
                                x2: X0 + Math.max(0, u * (media + incerta)),
                                y1: y + 12,
                                y2: y + 12,
                                class: 'baffo'
                            }),
                            sv(
                                'text',
                                { x: X0 + u * (Math.max(0, media) + incerta) + 8, y: y + 16, class: 'tacca sinistra' },
                                percento(Math.max(0, media))
                            )
                        ];
                    })
                ],
                alto: 44 + barre.length * 34,
                bene: insieme && gemelle > 1,
                frase:
                    gemelle > 1 && deboli
                        ? insieme
                            ? 'Rimescolate insieme, le misure gemelle pesano quanto una sola: il modello ne aveva bisogno.'
                            : 'Le misure gemelle si coprono a vicenda: ognuna, tolta da sola, sembra quasi inutile.'
                        : 'Più la barra è lunga, più il modello si appoggia a quella misura.'
            };
        },
        riparti() {
            misure = [...conf.misure];
            insieme = conf.insieme;
            tutt.querySelector('input').checked = insieme;
            veste();
        },
        stato: () => {
            const { giuste, peso } = giudica(misure, conf.seme);
            return { misure, giuste, insieme, peso: peso.map(p => p.media) };
        }
    };
}
