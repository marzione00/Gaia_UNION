/** Numeri molto grandi e durate molto lunghe, scritti in modo che si leggano. */
import { numero } from '../../calcolo.js';

const ALTI = '⁰¹²³⁴⁵⁶⁷⁸⁹';
/** 10 elevato a un esponente intero, oppure «3,2·10⁵» se l'esponente ha una parte decimale e si chiedono cifre. */
export function aDieci(e, cifre = 0) {
    const intero = cifre ? Math.floor(e + 1e-9) : Math.round(e),
        davanti = 10 ** (e - intero),
        alto = (intero < 0 ? '⁻' : '') + [...String(Math.abs(intero))].map(c => ALTI[c]).join('');
    return cifre && Math.abs(davanti - 1) > 0.05 ? `${numero(davanti, cifre)}·10${alto}` : `10${alto}`;
}
/** Una quantità con al più tre cifre utili: fino a un milione per esteso, poi con le potenze di dieci. */
export const quanto = v => (v < 1e6 ? numero(v, v < 10 ? 1 : 0) : aDieci(Math.log10(v), 1));
/** Una durata, con l'unità più comoda. */
export function durata(s) {
    if (s < 1e-6) return `${numero(s * 1e9, 1)} ns`;
    if (s < 1e-3) return `${numero(s * 1e6, 1)} µs`;
    if (s < 1) return `${numero(s * 1e3, 1)} ms`;
    if (s < 120) return `${numero(s, 1)} secondi`;
    if (s < 7200) return `${numero(s / 60, 0)} minuti`;
    if (s < 172800) return `${numero(s / 3600, 1)} ore`;
    if (s < 6.312e7) return `${numero(s / 86400, 0)} giorni`;
    return `${quanto(s / 3.156e7)} anni`;
}
