/** L'informazione in bit (3.9.0): interi con e senza segno, somme con i riporti, numeri in virgola mobile di qualunque
 * formato, caratteri in UTF-8. Le file di bit sono stringhe di 0 e 1, dal più significativo. */

export const aBit = (valore, quanti) => BigInt.asUintN(quanti, BigInt(valore)).toString(2).padStart(quanti, '0');
export const senzaSegno = bit => Number(BigInt('0b' + bit));
/** Il complemento a due: il primo bit pesa quanto negli altri numeri, con il segno meno. */
export const conSegno = bit => Number(BigInt.asIntN(bit.length, BigInt('0b' + bit)));
export const opposto = bit => aBit(-BigInt('0b' + bit), bit.length);
/** Una cifra esadecimale ogni quattro bit, da destra. */
export const esadecimale = bit =>
    BigInt('0b' + bit)
        .toString(16)
        .toUpperCase()
        .padStart(Math.ceil(bit.length / 4), '0');
/** Il peso di ogni posto, dal più significativo. */
export const pesi = (quanti, segno) =>
    Array.from({ length: quanti }, (_, k) => (segno && k === 0 ? -1 : 1) * 2 ** (quanti - 1 - k));

/** La somma in colonna di due file lunghe uguali. `riporti[k]` è ciò che entra nella colonna k; `riporto` è ciò che esce
 * dall'ultima, cioè l'errore della lettura senza segno, `traboccamento` quello della lettura con segno. */
export function somma(a, b) {
    const n = a.length,
        riporti = Array(n).fill(0),
        esito = Array(n).fill(0);
    let riporto = 0;
    for (let k = n - 1; k >= 0; k--) {
        riporti[k] = riporto;
        const s = Number(a[k]) + Number(b[k]) + riporto;
        esito[k] = s % 2;
        riporto = s >> 1;
    }
    const bit = esito.join('');
    return { bit, riporti, riporto: Boolean(riporto), traboccamento: a[0] === b[0] && bit[0] !== a[0] };
}

/** I formati in virgola mobile: quanti bit per l'esponente e quanti per la frazione. */
export const FORMATI = {
    mini: { esponente: 4, frazione: 3 },
    mezza: { esponente: 5, frazione: 10 },
    singola: { esponente: 8, frazione: 23 },
    doppia: { esponente: 11, frazione: 52 }
};
/** Legge una fila di bit come numero in virgola mobile: segno, esponente spostato, frazione. */
export function virgola(bit, { esponente: e, frazione: f }) {
    const segno = bit[0] === '1' ? -1 : 1,
        E = senzaSegno(bit.slice(1, 1 + e)),
        F = senzaSegno(bit.slice(1 + e)),
        spostamento = 2 ** (e - 1) - 1,
        colma = E === 2 ** e - 1,
        parti = { segno, E, F, spostamento, esponente: (E || 1) - spostamento, uno: E ? 1 : 0 };
    if (colma) return { ...parti, tipo: F ? 'nan' : 'infinito', valore: F ? NaN : segno * Infinity };
    const significando = parti.uno + F / 2 ** f;
    return {
        ...parti,
        tipo: E ? 'normale' : F ? 'subnormale' : 'zero',
        significando,
        valore: segno * significando * 2 ** parti.esponente
    };
}
/** Il numero di macchina più vicino a x; a metà strada vince quello con l'ultima cifra pari. */
export function arrotonda(x, formato) {
    const { esponente: e, frazione: f } = formato,
        segno = x < 0 || Object.is(x, -0) ? '1' : '0',
        n = 1 + e + f;
    if (Number.isNaN(x)) return '0' + '1'.repeat(e) + '1' + '0'.repeat(f - 1);
    const a = Math.abs(x),
        spostamento = 2 ** (e - 1) - 1,
        minimo = 1 - spostamento;
    if (a === 0) return segno + '0'.repeat(n - 1);
    // il passo della griglia dove cade x, poi il multiplo più vicino
    const k = a === Infinity ? Infinity : Math.max(minimo, Math.floor(Math.log2(a)));
    if (k <= spostamento) {
        const passo = 2 ** (k - f),
            q = a / passo;
        let m = Math.floor(q);
        const avanzo = q - m;
        if (avanzo > 0.5 || (avanzo === 0.5 && m % 2)) m++;
        // le file di bit, senza segno, sono in ordine di grandezza: basta contare
        const conto = (k - minimo) * 2 ** f + m;
        if (conto < (2 ** e - 1) * 2 ** f) return segno + aBit(BigInt(conto), n - 1);
    }
    return segno + '1'.repeat(e) + '0'.repeat(f);
}
/** Tutti i numeri finiti non negativi di un formato piccolo, in ordine. */
export function griglia(formato) {
    const { esponente: e, frazione: f } = formato;
    return Array.from({ length: (2 ** e - 1) * 2 ** f }, (_, k) => virgola('0' + aBit(k, e + f), formato).valore);
}

/** I caratteri di un testo con il loro numero in Unicode e i byte di UTF-8. `prefisso` dice quanti bit di ogni byte sono
 * segnaletica, il resto è il numero. */
export function utf8(testo) {
    return [...testo].map(carattere => {
        const punto = carattere.codePointAt(0),
            quanti = punto < 0x80 ? 1 : punto < 0x800 ? 2 : punto < 0x10000 ? 3 : 4;
        if (quanti === 1) return { carattere, punto, byte: [{ bit: aBit(punto, 8), prefisso: 1 }] };
        const byte = [];
        let resto = punto;
        for (let k = 1; k < quanti; k++) {
            byte.unshift({ bit: '10' + aBit(resto % 64, 6), prefisso: 2 });
            resto = Math.floor(resto / 64);
        }
        byte.unshift({ bit: '1'.repeat(quanti) + aBit(resto, 8 - quanti), prefisso: quanti + 1 });
        return { carattere, punto, byte };
    });
}
