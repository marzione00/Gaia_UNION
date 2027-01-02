/** Catene di spin (3.22.0): grandezze scritte come somme di stringhe di Pauli, livelli di energia, evoluzione esatta e a
 * piccoli passi, i circuiti che la eseguono e quanto costano. In ogni parola la lettera di sinistra è il qubit con il
 * numero più grande, e ħ vale 1. */
import { assiDi } from '../apprendimento/componenti.js';
import { circuito } from '../circuiti.js';

/** Una parola come maschere di bit: dove rovescia il qubit, dove cambia segno, quante Y contiene. */
function maschere(parola) {
    let gira = 0,
        segno = 0,
        ipsilon = 0;
    [...parola].forEach((p, k) => {
        const bit = 1 << (parola.length - 1 - k);
        if (p === 'X' || p === 'Y') gira |= bit;
        if (p === 'Z' || p === 'Y') segno |= bit;
        if (p === 'Y') ipsilon++;
        else if (!'IXZ'.includes(p)) throw Error(`Lettera sconosciuta: ${p}`);
    });
    return { gira, segno, ipsilon };
}
const dispari = x => {
    let v = x;
    for (const k of [16, 8, 4, 2, 1]) v ^= v >> k;
    return v & 1;
};
/** Lo stato dopo una stringa di Pauli: ogni configurazione va in una sola, con un segno e una potenza di i. */
export function conParola(parola, { n, re, im }) {
    const { gira, segno, ipsilon } = maschere(parola),
        esce = { n, re: new Float64Array(re.length), im: new Float64Array(re.length) };
    for (let i = 0; i < re.length; i++) {
        const m = dispari(i & segno) ? -1 : 1,
            [a, b] = [
                [re[i], im[i]],
                [-im[i], re[i]],
                [-re[i], -im[i]],
                [im[i], -re[i]]
            ][ipsilon % 4];
        esce.re[i ^ gira] = m * a;
        esce.im[i ^ gira] = m * b;
    }
    return esce;
}
/** Il valore medio di una stringa di Pauli su uno stato. */
export function mediaDi(parola, s) {
    const t = conParola(parola, s);
    return s.re.reduce((a, x, i) => a + x * t.re[i] + s.im[i] * t.im[i], 0);
}
/** Una grandezza è un elenco di `{ a, parola }`: il suo valore medio è la somma dei valori medi, con i loro pesi. */
export const energiaDi = (H, s) => H.reduce((e, { a, parola }) => e + a * mediaDi(parola, s), 0);

const lettere = (n, dove, lettera) =>
    Array.from({ length: n }, (_, k) => (dove.includes(n - 1 - k) ? lettera : 'I')).join('');
/** La catena di Ising in un campo trasversale: −J ZZ fra vicini, −h X su ogni qubit. */
export const ising = (n, J, h) => [
    ...Array.from({ length: n - 1 }, (_, q) => ({ a: -J, parola: lettere(n, [q, q + 1], 'Z') })),
    ...Array.from({ length: n }, (_, q) => ({ a: -h, parola: lettere(n, [q], 'X') }))
];
/** La matrice di una grandezza che contiene un numero pari di Y in ogni parola: tutti i suoi elementi sono reali. */
export function matriceReale(H, n) {
    const N = 2 ** n,
        M = Array.from({ length: N }, () => new Array(N).fill(0));
    for (const { a, parola } of H) {
        const { gira, segno, ipsilon } = maschere(parola);
        if (ipsilon % 2) throw Error('Serve un numero pari di Y');
        for (let i = 0; i < N; i++) M[i ^ gira][i] += a * (dispari(i & segno) ? -1 : 1) * (ipsilon % 4 === 2 ? -1 : 1);
    }
    return M;
}
/** I livelli di energia dal più basso, ciascuno con il suo stato. */
export const livelliDi = (H, n) =>
    assiDi(matriceReale(H, n))
        .reverse()
        .map(({ valore, asse }) => ({ energia: valore, stato: { n, re: asse, im: asse.map(() => 0) } }));

/** Le energie elementari della stessa catena (P. Pfeuty, 1970): ogni livello è una somma con segni di questi n numeri, i valori
 * singolari di una matrice con h sulla diagonale e J subito sopra. Bastano per catene lunghissime. */
export function energieElementari(n, J, h) {
    const S = Array.from({ length: n }, (_, i) =>
        Array.from({ length: n }, (__, j) =>
            i === j ? h * h + (i < n - 1 ? J * J : 0) : Math.abs(i - j) === 1 ? h * J : 0
        )
    );
    return assiDi(S)
        .map(({ valore }) => Math.sqrt(Math.max(0, valore)))
        .reverse();
}
/** I livelli più bassi: dal fondamentale, con tutti i segni meno, si paga il doppio di ogni energia elementare rovesciata. */
export function livelliBassi(n, J, h, quanti = 10) {
    const e = energieElementari(n, J, h),
        fondo = -e.reduce((a, b) => a + b, 0);
    let salti = [0];
    for (const v of e) salti = [...salti, ...salti.map(s => s + 2 * v)].sort((a, b) => a - b).slice(0, quanti);
    return salti.map(s => fondo + s);
}

/** L'evoluzione esatta di uno stato, dai livelli: ogni parte gira con la propria energia. */
export function evolutore(H, n, inizio) {
    const L = livelliDi(H, n),
        quanto = L.map(({ stato }) => [
            stato.re.reduce((s, x, i) => s + x * inizio.re[i], 0),
            stato.re.reduce((s, x, i) => s + x * inizio.im[i], 0)
        ]);
    return t => {
        const re = new Float64Array(2 ** n),
            im = new Float64Array(2 ** n);
        L.forEach(({ energia, stato }, k) => {
            const [c, s] = [Math.cos(energia * t), Math.sin(energia * t)],
                [a, b] = quanto[k],
                [x, y] = [a * c + b * s, b * c - a * s];
            for (let i = 0; i < re.length; i++) {
                re[i] += x * stato.re[i];
                im[i] += y * stato.re[i];
            }
        });
        return { n, re, im };
    };
}
/** La media di Z su tutti i qubit: 1 se sono tutti a zero, −1 se sono tutti a uno. */
export const magnetizzazione = s =>
    Array.from({ length: s.n }, (_, q) => mediaDi(lettere(s.n, [q], 'Z'), s)).reduce((a, v) => a + v, 0) / s.n;
/** Quanto due stati si somigliano: il quadrato del loro prodotto interno. */
export function somiglianza(s, t) {
    const re = s.re.reduce((a, x, i) => a + x * t.re[i] + s.im[i] * t.im[i], 0),
        im = s.re.reduce((a, x, i) => a + x * t.im[i] - s.im[i] * t.re[i], 0);
    return re * re + im * im;
}

/** Il circuito di exp(−i θ/2 P) per una stringa di Pauli: si gira ogni lettera in Z, si raccoglie la parità con una scala di
 * CNOT, si ruota, si disfa. */
export function circuitoParola(parola, theta) {
    const n = parola.length,
        attivi = [...parola].map((p, k) => ({ p, q: n - 1 - k })).filter(({ p }) => p !== 'I');
    if (!attivi.length) return circuito(n);
    const porta = (p, su, con = [], a) => ({ p, su: [su], con, ...(a === undefined ? {} : { a }) }),
        apri = attivi.flatMap(({ p, q }) =>
            p === 'X' ? [porta('H', q)] : p === 'Y' ? [porta('Sdg', q), porta('H', q)] : []
        ),
        chiudi = attivi.flatMap(({ p, q }) =>
            p === 'X' ? [porta('H', q)] : p === 'Y' ? [porta('H', q), porta('S', q)] : []
        ),
        scala = attivi.slice(1).map(({ q }, k) => porta('X', q, [attivi[k].q])),
        ultimo = attivi.at(-1).q;
    return circuito(n, [...apri, ...scala, porta('RZ', ultimo, [], theta), ...scala.slice().reverse(), ...chiudi]);
}
/** Un passo di Trotter per la catena di Ising. Il primo ordine fa prima i legami e poi il campo; il secondo divide il campo
 * in due metà, una prima e una dopo. */
export function passoTrotter(n, { J, h }, dt, ordine = 1) {
    const legami = Array.from({ length: n - 1 }, (_, q) => q)
            .sort((a, b) => (a % 2) - (b % 2) || a - b)
            .flatMap(q => [
                { p: 'X', su: [q], con: [q + 1] },
                { p: 'RZ', su: [q], con: [], a: -2 * J * dt },
                { p: 'X', su: [q], con: [q + 1] }
            ]),
        campo = f => Array.from({ length: n }, (_, q) => ({ p: 'RX', su: [q], con: [], a: -2 * h * dt * f }));
    return circuito(n, ordine === 2 ? [...campo(0.5), ...legami, ...campo(0.5)] : [...legami, ...campo(1)]);
}

/** Quanto può sbagliare al massimo la formula di Trotter dopo `passi` passi, dai commutatori delle due parti (Childs e altri,
 * 2021). */
export function limiteTrotter(n, { J, h }, t, passi, ordine = 1) {
    if (ordine === 1) return ((t * t) / (2 * passi)) * 4 * Math.abs(J * h) * (n - 1);
    const campo = 16 * Math.abs(J) * h * h * (n - 1),
        legami = J * J * Math.abs(h) * (16 * (n - 2) + 8);
    return (t ** 3 / passi ** 2) * (campo / 12 + legami / 24);
}
/** I passi che bastano perché il limite scenda sotto `errore`, e le porte a due qubit che servono. */
export function costoTrotter(n, H, t, errore, ordine = 2) {
    const uno = limiteTrotter(n, H, t, 1, ordine),
        passi = Math.max(1, Math.ceil(ordine === 1 ? uno / errore : Math.sqrt(uno / errore)));
    return { passi, porte: 2 * (n - 1) * passi, strati: 4 * passi };
}
/** I byte che servono per scrivere tutte le ampiezze di n qubit: sedici per ampiezza. */
export const memoriaStato = n => 16 * 2 ** n;
