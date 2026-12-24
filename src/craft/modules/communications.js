/** Antennas, repeaters and laser terminals. */
import { GREEN, RED, TAU, WHITE } from '../kit.js';
import { mast, smallDish } from '../parts.js';
import { strut } from './parts.js';

// Communications
export function antenna(k, d, L, R) {
    strut(k, 0.2, R * 0.35);
    k.push([0, 0.2, 0]);
    mast(k, L * 0.95, 3, 1);
    k.pop();
}

export function pannelloFase(k, d, L, R) {
    const y = L * 0.55;
    strut(k, y, R * 0.4);
    k.dark();
    k.cyl(R * 0.95, R * 0.95, y, y + 0.08, 6);
    k.paint(k.style.panel, 0.3, 0.3);
    k.cyl(R * 0.88, R * 0.88, y + 0.08, y + 0.1, 6);
    if (!k.low)
        for (let i = -2; i <= 2; i++)
            for (let j = -2; j <= 2; j++)
                if (Math.abs(i) + Math.abs(j) < 4) {
                    k.glow(k.style.accent, 1.2);
                    k.box([i * R * 0.26, y + 0.11, j * R * 0.26], [0.04, 0.01, 0.04]);
                }
    k.light([R * 0.9, y + 0.12, 0], RED, 0.07, 1.2);
}

export function ripetitore(k, d, L, R) {
    strut(k, L * 0.5, R * 0.35);
    k.dark();
    k.box([0, L * 0.52, 0], [R * 0.2, 0.12, R * 0.2]);
    k.push([0, L * 0.6, 0], [0, d.range(0, TAU), 0.5]);
    smallDish(k, R * 0.7, 0.2);
    k.pop();
    k.light([0, L * 0.5, R * 0.25], GREEN, 0.07, 0.9);
}

export function guglia(k, d, L, R) {
    const seg = k.style.seg(10);
    strut(k, 0.25, R * 0.5);
    k.hull();
    k.cyl(R * 0.3, 0.04, 0.25, L, seg);
    for (let s = 1; s <= 6; s++)
        k.light(
            [0, 0.25 + ((L - 0.25) * s) / 6.5, R * 0.3 * (1 - s / 6.5) + 0.03],
            s % 2 ? WHITE : RED,
            0.07,
            -s * 0.15
        );
}

export function terminaleLaser(k, d, L, R) {
    const y = L * 0.5;
    strut(k, y, R * 0.4);
    k.dark();
    k.cyl(R * 0.35, R * 0.35, y, y + 0.35, k.style.seg(12));
    k.push([0, y + 0.55, 0], [0, 0, 0.6]);
    k.steel();
    k.box([0, 0, 0], [R * 0.25, R * 0.22, R * 0.25]);
    k.hull();
    k.cyl(R * 0.1, R * 0.1, R * 0.2, R * 0.9, 10);
    k.glow(k.style.accent, 3);
    k.cyl(R * 0.08, R * 0.08, R * 0.9, R * 0.92, 10);
    k.pop();
    k.light([0, y + 0.4, R * 0.36], GREEN, 0.07, 1);
}

export function ventaglioAntenne(k, d, L, R) {
    strut(k, 0.25, R * 0.4);
    k.dark();
    k.box([0, 0.35, 0], [R * 0.3, 0.1, 0.15]);
    for (let s = -2; s <= 2; s++) {
        const a = s * 0.32,
            h = L * (0.95 - Math.abs(s) * 0.08);
        k.steel();
        k.beam([0, 0.4, 0], [Math.sin(a) * h, 0.4 + Math.cos(a) * h, 0], 0.03);
        k.light([Math.sin(a) * h, 0.4 + Math.cos(a) * h, 0], s ? WHITE : RED, 0.06, 1 + Math.abs(s) * 0.2);
    }
}
