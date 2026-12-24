/** La pagina, i caratteri con le loro larghezze, i colori. */
import { HELVETICA, HELVETICA_GRASSETTO, SYMBOL, WINANSI } from '../metriche.js';

/** A4 in punti tipografici, con i margini del risultato. */
export const PAGINA = { w: 595.28, h: 841.89, margine: 46, piede: 34 };

/** I caratteri del risultato, per ruolo: corpo in punti e peso. */
export const FONT = {
    marchio: { size: 7.5, peso: 'grassetto' },
    titolo: { size: 18.5, peso: 'grassetto' },
    sezione: { size: 12, peso: 'grassetto' },
    testo: { size: 9.6, peso: 'regolare' },
    forte: { size: 9.6, peso: 'grassetto' },
    piccolo: { size: 8, peso: 'regolare' },
    etichetta: { size: 7.2, peso: 'grassetto' },
    voto: { size: 32, peso: 'regolare' }
};

// Esponenti e pedici della scrittura semplice: si ricompongono con il carattere normale, più piccolo e spostato.
const ALTO = {
    '⁰': '0',
    '¹': '1',
    '²': '2',
    '³': '3',
    '⁴': '4',
    '⁵': '5',
    '⁶': '6',
    '⁷': '7',
    '⁸': '8',
    '⁹': '9',
    '⁺': '+',
    '⁻': '−',
    ⁿ: 'n'
};

const BASSO = {
    '₀': '0',
    '₁': '1',
    '₂': '2',
    '₃': '3',
    '₄': '4',
    '₅': '5',
    '₆': '6',
    '₇': '7',
    '₈': '8',
    '₉': '9',
    '₊': '+',
    '₋': '−',
    '₌': '=',
    ₖ: 'k',
    ₘ: 'm',
    ₙ: 'n',
    ᵢ: 'i'
};

/** I pochi segni che nessuno dei caratteri standard ha, con la scrittura più vicina. */
const SOSTITUTI = {
    ℝ: 'R',
    ℕ: 'N',
    ℤ: 'Z',
    ℚ: 'Q',
    ℂ: 'C',
    ħ: '(h/2π)',
    '⇌': '↔',
    '∓': '±',
    '∥': '||',
    '≪': '<<',
    '≫': '>>',
    ℓ: 'l',
    '✓': 'v',
    '◂': '<',
    '▸': '>'
};

const SCALA = 0.68;

/**
 * Un testo diviso in pezzi da scrivere con un solo carattere e un solo corpo: Helvetica (F1, o F2 in grassetto) per
 * la codifica WinAnsi, Symbol (F3) per greco e matematica, e i pezzi in esponente o in pedice con la loro scala e il
 * loro spostamento in em. Ogni pezzo porta i byte da scrivere e la larghezza in millesimi del corpo.
 */
export function pezzi(testo, peso = 'regolare') {
    const out = [],
        larg = peso === 'grassetto' ? HELVETICA_GRASSETTO : HELVETICA;
    const aggiungi = (font, byte, w, scala, alza) => {
        const u = out.at(-1);
        if (u && u.font === font && u.scala === scala && u.alza === alza) {
            u.byte.push(byte);
            u.w += w * scala;
            return;
        }
        out.push({ font, byte: [byte], w: w * scala, scala, alza });
    };
    const uno = (ch, scala, alza) => {
        const c = ch.codePointAt(0);
        if (c >= 32 && c < 127) return aggiungi(peso === 'grassetto' ? 'F2' : 'F1', c, larg[c - 32], scala, alza);
        // Gli esponenti vengono prima della codifica WinAnsi, che ha ¹ ² ³ disegnati a parte: così un esponente come
        // ⁻³ resta tutto nello stesso corpo e alla stessa altezza.
        if (ch in ALTO) return uno(ALTO[ch], SCALA, 0.36);
        if (ch in BASSO) return uno(BASSO[ch], SCALA, -0.14);
        if (ch in WINANSI)
            return aggiungi(peso === 'grassetto' ? 'F2' : 'F1', WINANSI[ch], larg[WINANSI[ch] - 32], scala, alza);
        if (ch in SYMBOL) return aggiungi('F3', SYMBOL[ch][0], SYMBOL[ch][1], scala, alza);
        if (ch in SOSTITUTI) {
            for (const x of SOSTITUTI[ch]) uno(x, scala, alza);
            return;
        }
        aggiungi(peso === 'grassetto' ? 'F2' : 'F1', 63, larg[63 - 32], scala, alza);
    };
    for (const ch of String(testo ?? '')) uno(ch, 1, 0);
    return out;
}

/** La larghezza di un testo in punti, nel corpo e nel peso del suo ruolo. */
export const misura = (testo, ruolo) => {
    const r = FONT[ruolo] || FONT.testo;
    return (pezzi(testo, r.peso).reduce((s, p) => s + p.w, 0) * r.size) / 1000;
};

/** I colori della stampa: inchiostro scuro su carta bianca, verde, rosso e ambra per gli esiti. */
export const COLORE = {
    inchiostro: '#15212c',
    tenue: '#5a6a79',
    riga: '#d3dce3',
    fondo: '#f2f6f9',
    banda: '#0b1626',
    bandaTesto: '#e9f3ff',
    lime: '#6ee0a3',
    accento: '#0b6e88',
    verde: '#11703f',
    verdeFondo: '#e2f3e9',
    rosso: '#ad2a20',
    rossoFondo: '#fbe8e5',
    ambra: '#8f5c00',
    ambraFondo: '#fcf0d9'
};
