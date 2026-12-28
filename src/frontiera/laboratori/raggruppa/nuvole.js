/** Le nuvole senza nomi su cui lavorano i metodi di raggruppamento. */
import { anelli, lune, macchie } from '../../apprendimento.js';

export const NUVOLE = {
    tre: () =>
        macchie(
            [
                { centro: [2, 6.4], larga: [0.75, 0.75], quanti: 26 },
                { centro: [6.8, 6.6], larga: [0.8, 0.7], quanti: 26 },
                { centro: [4.6, 2.4], larga: [0.8, 0.75], quanti: 26 }
            ],
            4
        ).flat(),
    disuguali: () =>
        macchie(
            [
                { centro: [3.4, 4.6], larga: [1.55, 1.55], quanti: 90 },
                { centro: [8, 6.6], larga: [0.32, 0.32], quanti: 14 },
                { centro: [8, 2.4], larga: [0.32, 0.32], quanti: 14 }
            ],
            2
        ).flat(),
    nessuno: () => macchie([{ centro: [4.8, 4.5], larga: [1.7, 1.5], quanti: 80 }], 9).flat(),
    lune: () =>
        lune(55, 0.09, 8)
            .flat()
            .map(([x, y]) => [2.4 * x + 3.6, 2.6 * y + 3.8]),
    anelli: () =>
        anelli(55, 0.1, 5)
            .flat()
            .map(([x, y]) => [2.1 * x + 4.8, 2.1 * y + 4.5])
};
export const FINESTRA = [
    [0, 9.6],
    [0, 9]
];
