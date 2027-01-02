/** Il passaggio alla crittografia post-quantum (3.24.0): quanto resta esposto se la macchina arriva prima, quante macchine
 * chiede una ricerca con una scadenza, le firme fatte con catene di impronte, i byte di una stretta di mano. */

const ANNO = 365.25 * 86400;

/** La probabilità supposta che la macchina esista entro un anno dato: una curva a S con una mediana e una larghezza. */
export const entro = (anno, mediana, larghezza) => 1 / (1 + Math.exp(-(anno - mediana) / larghezza));
/** I messaggi spediti dall'anno `oggi`, mentre i sistemi vecchi calano in linea retta per `migra` anni, e segreti per `segreto`
 * anni: la quota che verrà letta quando conta ancora, e la stessa quota anno per anno. */
export function esposti({ oggi, migra, segreto, mediana, larghezza }) {
    const passi = 200;
    let [tutti, letti] = [0, 0];
    for (let k = 0; k < passi; k++) {
        const t = (k + 0.5) / passi,
            vecchi = 1 - t;
        tutti += vecchi;
        letti += vecchi * entro(oggi + t * migra + segreto, mediana, larghezza);
    }
    return { quota: letti / tutti, ultimo: oggi + migra, scade: oggi + migra + segreto };
}

/** La ricerca di Grover su una chiave di `bit` bit, con una scadenza: quanti giri fa una macchina sola in quel tempo, e quante
 * macchine servono se ognuna cerca in una parte delle chiavi. */
export function ricercaConScadenza({ bit, secondi, anni }) {
    const giri = (anni * ANNO) / secondi,
        soli = (Math.PI / 4) * 2 ** (bit / 2);
    return { giri, soli, anniSola: (soli * secondi) / ANNO, macchine: Math.max(1, (soli / giri) ** 2) };
}
/** Le cinque categorie di sicurezza del NIST, con il lavoro di riferimento: porte di un attacco ordinario in base due e, per i
 * cifrari, il prodotto fra porte quantistiche e profondità di un attacco con Grover. `mlkem` è la stima delle porte ordinarie per
 * attaccare ML-KEM nella stessa categoria, dalla documentazione di chi lo ha progettato. */
export const CATEGORIE = [
    { categoria: 1, come: 'AES-128', ordinario: 143, quantistico: 157, mlkem: 151 },
    { categoria: 2, come: 'SHA3-256', ordinario: 146 },
    { categoria: 3, come: 'AES-192', ordinario: 207, quantistico: 221, mlkem: 215 },
    { categoria: 4, come: 'SHA3-384', ordinario: 210 },
    { categoria: 5, come: 'AES-256', ordinario: 272, quantistico: 285, mlkem: 287 }
];
/** Le porte quantistiche, in base due, di un attacco con Grover che può lavorare in fila per 2^profondita porte. Dove la
 * profondità basta alla ricerca intera, altro tempo non aiuta più. */
export const porteQuantistiche = (prodotto, profondita) => Math.max(prodotto - profondita, prodotto / 2);

/** La firma di Winternitz su un'impronta di `byte` byte con cifre in base w: quante catene, quanti byte, quanti calcoli. */
export function winternitz(byte, w) {
    const bit = Math.log2(w),
        cifre = Math.ceil((8 * byte) / bit),
        controllo = Math.floor(Math.log2(cifre * (w - 1)) / bit) + 1,
        catene = cifre + controllo;
    return { cifre, controllo, catene, byte: catene * byte, calcoli: catene * (w - 1) };
}
/** Le cifre di un messaggio in base w, seguite da quelle di controllo: quando una cifra sale, il controllo scende. */
export function conControllo(cifre, w) {
    const quante = Math.floor(Math.log(cifre.length * (w - 1)) / Math.log(w) + 1e-9) + 1;
    let somma = cifre.reduce((s, c) => s + w - 1 - c, 0);
    const controllo = [];
    for (let k = 0; k < quante; k++) {
        controllo.unshift(somma % w);
        somma = Math.floor(somma / w);
    }
    return { cifre, controllo, tutte: [...cifre, ...controllo] };
}
/** Le catene che un falsario dovrebbe risalire per trasformare una firma in quella di un altro messaggio. */
export const daRisalire = (firmate, volute) => volute.flatMap((c, k) => (c < firmate[k] ? [k] : []));
/** Le misure di SLH-DSA (FIPS 205), dai suoi parametri: impronte di n byte, alberi alti in tutto h divisi in d piani, k alberelli
 * alti a. */
export const SLHDSA = [
    { nome: 'SLH-DSA-128s', n: 16, h: 63, d: 7, a: 12, k: 14 },
    { nome: 'SLH-DSA-128f', n: 16, h: 66, d: 22, a: 6, k: 33 },
    { nome: 'SLH-DSA-192s', n: 24, h: 63, d: 7, a: 14, k: 17 },
    { nome: 'SLH-DSA-192f', n: 24, h: 66, d: 22, a: 8, k: 33 },
    { nome: 'SLH-DSA-256s', n: 32, h: 64, d: 8, a: 14, k: 22 },
    { nome: 'SLH-DSA-256f', n: 32, h: 68, d: 17, a: 9, k: 35 }
];
export const firmaSlh = ({ n, h, d, a, k }) => (1 + k * (1 + a) + h + d * winternitz(n, 16).catene) * n;

/** I byte spediti nei due versi da ogni scambio di chiavi. */
export const SCAMBI = {
    X25519: [32, 32],
    X25519MLKEM768: [1216, 1120],
    SecP384r1MLKEM1024: [1665, 1665]
};
/** Chiave pubblica e firma, in byte. */
export const FIRME = {
    'ECDSA P-256': [64, 64],
    'RSA-2048': [256, 256],
    'ML-DSA-44': [1312, 2420],
    'ML-DSA-65': [1952, 3309],
    'SLH-DSA-128s': [32, 7856]
};
/** I byte di una stretta di mano TLS 1.3 con due certificati, due ricevute di registro e la firma finale, contando soltanto chiavi e
 * firme più una parte fissa. Il primo invio del server può portare dieci pacchetti da 1460 byte; il resto aspetta una risposta. */
export function stretta({ scambio, firma }) {
    const [va, torna] = SCAMBI[scambio],
        [chiave, segno] = FIRME[firma],
        cliente = 250 + va,
        server = 1000 + torna + 2 * chiave + 5 * segno;
    let [finestra, resta, giri] = [14600, server, 1];
    while (resta > finestra) {
        resta -= finestra;
        finestra *= 2;
        giri++;
    }
    return {
        cliente,
        server,
        pacchettiCliente: Math.ceil(cliente / 1460),
        pacchettiServer: Math.ceil(server / 1460),
        giri
    };
}
