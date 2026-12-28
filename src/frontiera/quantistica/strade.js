/** Ampiezze e strade (3.16.0): due fenditure, frecce che si sommano, un interferometro, una bomba che si trova senza farla
 * scoppiare. Le lunghezze d'onda sono in picometri, le fenditure in nanometri, lo schermo in micrometri. */
import { generatore } from '../probabilita.js';

/** L'apparato di partenza: elettroni da 600 elettronvolt e due fenditure larghe 62 nm a 272 nm una dall'altra, le misure di
 * R. Bach e colleghi (2013); lo schermo si mette a 240 mm. */
export const APPARATO = { onda: 50, distanza: 272, larga: 62, lontano: 240 };
/** Quanti giri di fase separano le due strade che arrivano in x. */
export const giri = ({ onda, distanza, lontano }, x) => (distanza * x) / (onda * lontano);
/** La distanza fra due frange vicine, in micrometri. */
export const frangia = ({ onda, distanza, lontano }) => (onda * lontano) / distanza;
const seno = u => (Math.abs(u) < 1e-9 ? 1 : Math.sin(Math.PI * u) / (Math.PI * u));
/** L'ampiezza che una fenditura sola manda in x, dove vale 1 davanti al centro. */
export const daUna = ({ onda, larga, lontano }, x) => seno((larga * x) / (onda * lontano));
/** Quanto è probabile arrivare in x, per una fenditura o per tutte e due. `nitide` è la visibilità delle frange: 1 se
 * nessuno sa da dove si è passati, 0 se resta una traccia completa. La scala è quella di una fenditura sola, davanti. */
export function arrivo(A, x, { aperte = 'entrambe', nitide = 1 } = {}) {
    const una = daUna(A, x) ** 2;
    return aperte === 'entrambe' ? 2 * una * (1 + nitide * Math.cos(2 * Math.PI * giri(A, x))) : una;
}
/** I posti di `quanti` arrivi, uno alla volta, fra −metà e metà. */
export function pioggia(A, quanti, { meta = 150, seme = 1, ...come } = {}) {
    const r = generatore(seme),
        alto = come.aperte === 'entrambe' || !come.aperte ? 4 : 1,
        posti = [];
    while (posti.length < quanti) {
        const x = meta * (2 * r() - 1);
        if (alto * r() < arrivo(A, x, come)) posti.push(x);
    }
    return posti;
}
/** Le frecce di `n` strade in fila, ognuna girata di `fase` rispetto alla precedente, dalla coda alla punta. La freccia
 * totale va dall'origine all'ultimo punto; ogni strada è lunga 1/n. */
export function frecce(n, fase) {
    const punti = [[0, 0]];
    for (let k = 0; k < n; k++) {
        const [x, y] = punti.at(-1);
        punti.push([x + Math.cos(k * fase) / n, y + Math.sin(k * fase) / n]);
    }
    const [x, y] = punti.at(-1);
    return { punti, probabilita: x * x + y * y, senza: 1 / n };
}
/** Un interferometro con due specchi semiriflettenti: le ampiezze sulle due strade, le uscite, e quanto va perso se una
 * strada è chiusa. `riflette` è la quota di luce che ogni specchio manda sull'altra strada. */
export function interferometro(fase, { chiusa = null, riflette = 0.5 } = {}) {
    const t = Math.sqrt(1 - riflette),
        s = Math.sqrt(riflette),
        alta = chiusa === 'alta' ? 0 : t,
        bassa = chiusa === 'bassa' ? 0 : s;
    // verso la prima uscita t·alta + s·bassa·e^{iφ}, verso la seconda s·alta − t·bassa·e^{iφ}
    const quota = (a, b) => a * a + b * b + 2 * a * b * Math.cos(fase),
        uscite = [quota(t * alta, s * bassa), quota(s * alta, -t * bassa)];
    return { strade: [t, s], uscite, persa: 1 - uscite[0] - uscite[1] };
}
/** Un oggetto da trovare senza toccarlo: a ogni giro il fotone passa un poco dall'altra parte, con un angolo di π/(2n). Se
 * l'oggetto c'è, a ogni giro viene interrogato: le probabilità di farlo scoppiare e di trovarlo senza danno. */
export function interroga(n) {
    const resta = Math.cos(Math.PI / (2 * n)) ** (2 * n);
    return { trovato: resta, scoppio: 1 - resta };
}
/** La lunghezza d'onda, in picometri, di qualcosa che pesa `massa` chili e va a `velocita` metri al secondo. */
export const ondaDi = (massa, velocita) => (6.62607015e-34 / (massa * velocita)) * 1e12;
