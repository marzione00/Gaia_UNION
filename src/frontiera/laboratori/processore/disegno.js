/** La macchina disegnata: i registri che il programma usa, i quattro segnalatori, i dati con un nome, la pila. */
import { sv } from '../comune.js';
import { LARGO } from '../piano.js';

const ALTO = 380,
    INIZIO_DATI = 0x404000n,
    /** Un numero con il segno, oppure un indirizzo in esadecimale. */
    indirizzo = v => v >= 0x400000n && v <= 0x7ffff000n;
export const scritto = v => {
    if (indirizzo(v)) return '0x' + v.toString(16);
    const s = String(BigInt.asIntN(64, v));
    return (s.length > 14 ? '0x' + v.toString(16) : s).replace('-', '−');
};
const NOMI = {
    rax: ['rax', 'eax', 'ax', 'al'],
    rbx: ['rbx', 'ebx', 'bx', 'bl'],
    rcx: ['rcx', 'ecx', 'cx', 'cl'],
    rdx: ['rdx', 'edx', 'dx', 'dl', 'cqo', 'div', 'idiv'],
    rsi: ['rsi', 'esi', 'sil'],
    rdi: ['rdi', 'edi', 'dil'],
    rbp: ['rbp', 'leave'],
    rsp: ['rsp', 'push', 'pop', 'call']
};
/** I registri nominati nel programma, nell'ordine consueto. */
function usati({ righe }, registri) {
    const parole = new Set(
        righe.flatMap(
            r =>
                r
                    .replace(/#.*/, '')
                    .toLowerCase()
                    .match(/[a-z]\w*/g) || []
        )
    );
    return Object.keys(registri).filter(r => (NOMI[r] || [r, r + 'd', r + 'w', r + 'b']).some(n => parole.has(n)));
}

export function macchina({ programma, passi }, p, prima) {
    const R = usati(programma, p.r),
        cambiato = r => prima && prima.r[r] !== p.r[r],
        largoPila = Math.max(...passi.map(x => x.pila.length)) ? 196 : 0,
        L = LARGO - 24 - (largoPila ? largoPila + 12 : 0),
        due = !largoPila && R.length > 6,
        W = due ? (L - 10) / 2 : L,
        alto = 27;
    const figura = R.map((r, k) => {
        const x = 12 + (due && k % 2 ? W + 10 : 0),
            y = 12 + (due ? Math.floor(k / 2) : k) * (alto + 4);
        return sv(
            'g',
            { class: `registro ${cambiato(r) ? 'nuovo' : ''}` },
            sv('rect', { x, y, width: W, height: alto, rx: 6 }),
            sv('text', { x: x + 10, y: y + 18.5, class: 'nome-registro' }, r),
            sv('text', { x: x + W - 10, y: y + 18.5, class: 'valore-registro' }, scritto(p.r[r]))
        );
    });
    const sotto = 12 + (due ? Math.ceil(R.length / 2) : R.length) * (alto + 4) + 8;
    ['ZF', 'SF', 'CF', 'OF'].forEach((n, k) =>
        figura.push(
            sv(
                'g',
                { class: `segnalatore ${p.f[n] ? 'vero' : ''}` },
                sv('rect', { x: 12 + k * 50, y: sotto, width: 44, height: 24, rx: 12 }),
                sv('text', { x: 34 + k * 50, y: sotto + 16.5 }, n)
            )
        )
    );
    const nomi = Object.entries(programma.simboli)
        .filter(([, v]) => v >= INIZIO_DATI)
        .slice(0, 5);
    figura.push(dati(programma.memoria, nomi, p, sotto + 44, L));
    if (largoPila) figura.push(pila(p, passi, LARGO - 12 - largoPila, largoPila));
    const massimo = Math.max(...passi.map(x => x.pila.length));
    return {
        figura,
        alto: Math.max(sotto + 36 + nomi.length * 46, massimo ? 44 + massimo * Math.min(28, 314 / massimo) : 0)
    };
}
/** I dati dichiarati nel programma, una riga per nome. */
function dati(memoria, nomi, p, y0, largo) {
    return nomi.map(([nome, da], k) => {
        const fino = nomi[k + 1]?.[1] ?? Infinity,
            celle = memoria.filter(m => m.dove >= da && m.dove < fino),
            y = y0 + k * 46,
            byte = celle[0]?.byte ?? 1,
            w = Math.min(byte === 1 ? 21 : 46, largo / Math.max(1, celle.length)),
            quante = Math.min(celle.length, Math.floor(largo / Math.max(w, 16)));
        return [
            sv('text', { x: 12, y: y + 2, class: 'nome-dati' }, nome),
            celle.slice(0, quante).map((c, i) => {
                let v = 0n;
                for (let b = byte - 1; b >= 0; b--) v = v * 256n + BigInt(p.memoria.get(c.dove + BigInt(b)) ?? 0);
                const nuovo = p.scritti.some(s => s.dove < c.dove + BigInt(byte) && s.dove + BigInt(s.byte) > c.dove),
                    testo =
                        byte === 1 && v > 31n && v < 127n
                            ? String.fromCharCode(Number(v))
                            : String(BigInt.asIntN(8 * byte, v)).replace('-', '−');
                return sv(
                    'g',
                    { class: `cella-dati ${nuovo ? 'nuovo' : ''}` },
                    sv('rect', { x: 12 + i * w, y: y + 8, width: w - 2, height: 24, rx: 4 }),
                    sv('text', { x: 11 + (i + 0.5) * w, y: y + 24.5 }, testo)
                );
            })
        ];
    });
}
/** La pila, con gli indirizzi alti in alto: cresce verso il basso, e rsp indica l'ultima casella occupata. */
function pila(p, passi, x, largo) {
    const massimo = Math.max(...passi.map(y => y.pila.length)),
        alto = Math.min(28, (ALTO - 66) / massimo),
        valori = p.pila.toReversed();
    return [
        sv('text', { x: x + largo / 2, y: 22, class: 'nome-dati centro' }, 'pila'),
        Array.from({ length: massimo }, (_, k) => {
            const v = valori[k],
                cima = v && k === valori.length - 1,
                nuovo = v && p.scritti.some(s => s.dove === v.dove);
            return sv(
                'g',
                { class: `cella-dati ${v ? '' : 'vuota'} ${nuovo ? 'nuovo' : ''}` },
                sv('rect', { x: x + 40, y: 32 + k * alto, width: largo - 40, height: alto - 3, rx: 4 }),
                v &&
                    sv(
                        'text',
                        { x: x + 40 + (largo - 40) / 2, y: 32 + k * alto + (alto - 3) / 2 + 5 },
                        v.valore >= 0x401000n && v.valore < 0x404000n ? 'ritorno' : scritto(v.valore)
                    ),
                cima && sv('text', { x: x + 34, y: 32 + k * alto + (alto - 3) / 2 + 5, class: 'cima' }, 'rsp ▸')
            );
        }),
        !valori.length && sv('text', { x: x + 40 + (largo - 40) / 2, y: 52, class: 'nome-dati centro' }, 'ancora vuota')
    ];
}
