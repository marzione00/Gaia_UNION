// La pioggia di glifi dietro la console delle simulazioni (2.2.0): colonne che scendono, ciascuna con una testa
// più chiara e una scia che svanisce. Qui non si disegna nulla, si tiene soltanto lo stato, così il conto delle
// celle si può collaudare senza una tela.
import { random } from './modelli.js';

/** I caratteri che cadono: cifre e lettere maiuscole, tutti presenti nell'atlante a spaziatura fissa. */
export const ALFABETO = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ+-=/<>*#@$%&';
/** Quanto vive una cella prima di cambiare carattere, in secondi. */
const MUTA = 0.09;

/**
 * Lo stato iniziale: una colonna ogni `salto` caratteri della griglia larga `colonne`, con testa, velocità e
 * lunghezza della scia estratte dal seme, così due visite non partono mai uguali e un test può ripetere la stessa
 * pioggia. Con `salto` a due la pioggia si dirada senza stringersi, come serve alla grafica leggera.
 */
export function nuova(colonne, righe, seed = 1, salto = 1) {
    const rnd = random(seed >>> 0 || 1);
    const passo = Math.max(1, Math.floor(salto)), larghezza = Math.max(0, Math.floor(colonne));
    const col = [];
    for (let i = 0; i < larghezza; i += passo) {
        col.push({
            x: i,
            y: -Math.floor(rnd() * righe * 1.6),
            v: 6 + rnd() * 14,
            scia: 4 + Math.floor(rnd() * 10),
            carattere: Math.floor(rnd() * ALFABETO.length),
            muta: rnd() * MUTA
        });
    }
    return { colonne: col, righe: Math.max(1, righe), larghezza, salto: passo, rnd, tempo: 0 };
}

/** Un passo di caduta: `dt` secondi. Una colonna che esce sotto rientra dall'alto con nuova velocità. */
export function passo(stato, dt) {
    const d = Math.max(0, Math.min(0.1, dt));
    stato.tempo += d;
    for (const c of stato.colonne) {
        c.y += c.v * d;
        c.muta -= d;
        if (c.muta <= 0) { c.carattere = (c.carattere + 1 + Math.floor(stato.rnd() * 7)) % ALFABETO.length; c.muta = MUTA * (0.6 + stato.rnd()); }
        if (c.y - c.scia > stato.righe) {
            c.y = -Math.floor(stato.rnd() * 6);
            c.v = 6 + stato.rnd() * 14;
            c.scia = 4 + Math.floor(stato.rnd() * 10);
        }
    }
    return stato;
}

/**
 * Le celle da disegnare: colonna, riga, carattere e quanto è viva la cella, da uno sulla testa a zero in fondo
 * alla scia. Le celle fuori dalla griglia restano fuori dall'elenco.
 */
export function celle(stato, limite = 900) {
    const out = [];
    for (const c of stato.colonne) {
        const testa = Math.floor(c.y);
        for (let k = 0; k < c.scia; k++) {
            const r = testa - k;
            if (r < 0 || r >= stato.righe) continue;
            out.push({ x: c.x, y: r, ch: ALFABETO[(c.carattere + k * 3) % ALFABETO.length], vita: 1 - k / c.scia });
            if (out.length >= limite) return out;
        }
    }
    return out;
}
