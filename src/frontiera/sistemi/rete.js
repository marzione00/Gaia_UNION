/** La rete (3.9.0): scegliere la strada di un pacchetto, avvolgerlo a strati, spedirne molti senza perderne, dividersi un
 * canale. */

// ── Indirizzi ───────────────────────────────────────────────────────────────────────────────────────────────────────

export const numeroIp = s => s.split('.').reduce((n, x) => n * 256 + Number(x), 0);
export const testoIp = n => [24, 16, 8, 0].map(k => Math.floor(n / 2 ** k) % 256).join('.');
export const bitIp = n => n.toString(2).padStart(32, '0');
/** Una rete scritta `192.168.1.0/24`: da dove comincia, quanti indirizzi contiene, il primo e l'ultimo da usare. */
export function reteDi(cidr) {
    const [ip, lunghezza] = cidr.split('/'),
        L = Number(lunghezza),
        quanti = 2 ** (32 - L),
        base = Math.floor(numeroIp(ip) / quanti) * quanti;
    return { base, L, quanti, ultimo: base + quanti - 1, nome: `${testoIp(base)}/${L}` };
}
export const contiene = (cidr, ip) => {
    const { base, ultimo } = reteDi(cidr),
        n = typeof ip === 'string' ? numeroIp(ip) : ip;
    return n >= base && n <= ultimo;
};
/** La riga della tabella che vince: fra quelle che contengono l'indirizzo, la più precisa. */
export function instrada(ip, tabella) {
    const adatte = tabella.map((r, k) => ({ ...r, k })).filter(r => contiene(r.rete, ip));
    return {
        adatte: adatte.map(r => r.k),
        scelta: adatte.length ? adatte.reduce((m, r) => (reteDi(r.rete).L > reteDi(m.rete).L ? r : m)).k : null
    };
}
/** La somma di controllo di Internet: parole di 16 bit sommate riportando in fondo ciò che trabocca, poi ribaltate. */
export function controllo(byte) {
    let s = 0;
    for (let k = 0; k < byte.length; k += 2) {
        s += byte[k] * 256 + (byte[k + 1] ?? 0);
        s = (s % 65536) + Math.floor(s / 65536);
    }
    return 65535 - s;
}

// ── Strati ──────────────────────────────────────────────────────────────────────────────────────────────────────────

/** Quanti byte aggiunge ogni strato, dal più interno. */
export const STRATI = [
    { nome: 'segmento', testa: 20, coda: 0 },
    { nome: 'pacchetto', testa: 20, coda: 0 },
    { nome: 'trama', testa: 14, coda: 4 }
];
/** Spezza un messaggio in trame: ognuna porta al più `massimo` byte di pacchetto. */
export function imbusta(byte, { massimo = 1500, strati = STRATI } = {}) {
    const dentro = strati.slice(0, 2).reduce((s, x) => s + x.testa + x.coda, 0),
        utile = massimo - dentro,
        pezzi = Array.from({ length: Math.max(1, Math.ceil(byte / utile)) }, (_, k) =>
            Math.min(utile, byte - k * utile)
        ),
        peso = strati.reduce((s, x) => s + x.testa + x.coda, 0);
    return { pezzi, peso, totale: byte + pezzi.length * peso, quota: byte / (byte + pezzi.length * peso) };
}

// ── Spedire senza perdere ───────────────────────────────────────────────────────────────────────────────────────────

/** Una spedizione affidabile su un canale che perde. `finestra` è quanti pacchetti possono viaggiare senza conferma;
 * `perde` elenca le spedizioni che vanno perse, contandole da zero; `perdeConferme` lo stesso per le conferme. Spedire un
 * pacchetto dura un'unità di tempo, poi il viaggio dura `ritardo`, e altrettanto quello della conferma. Passato `scadenza`
 * senza conferma si rispedisce: tutta la finestra con `modo` `indietro`, soltanto il pacchetto mancante con `singolo`. */
export function spedisci({
    pacchetti = 6,
    finestra = 3,
    ritardo = 3,
    scadenza = 2 * ritardo + 2,
    perde = [],
    perdeConferme = [],
    modo = 'indietro'
}) {
    const eventi = [],
        volo = [],
        confermati = new Set(),
        ricevuti = new Set(),
        partiti = new Map(),
        coda = [];
    let base = 0,
        nuovo = 0,
        atteso = 0,
        spediti = 0,
        conferme = 0,
        t = 0;
    const parte = n => {
        const perso = perde.includes(spediti++);
        eventi.push({ tipo: 'dati', n, da: t, a: t + 1 + ritardo, perso, volta: (partiti.get(n)?.volta ?? 0) + 1 });
        partiti.set(n, { quando: t, volta: (partiti.get(n)?.volta ?? 0) + 1 });
        if (!perso) volo.push({ tipo: 'dati', n, a: t + 1 + ritardo });
    };
    while (base < pacchetti && t < 400) {
        // prima ciò che arriva in questo istante
        for (const x of volo.filter(y => y.a === t))
            if (x.tipo === 'dati') {
                const buono = modo === 'singolo' || x.n === atteso;
                if (buono) ricevuti.add(x.n);
                while (ricevuti.has(atteso)) atteso++;
                // con «indietro» la conferma dice quale pacchetto si aspetta, con «singolo» quale è arrivato
                const dice = modo === 'singolo' ? x.n : atteso - 1;
                if (dice < 0) continue;
                const perso = perdeConferme.includes(conferme++);
                eventi.push({ tipo: 'conferma', n: dice, da: t, a: t + ritardo, perso, scartato: !buono });
                if (!perso) volo.push({ tipo: 'conferma', n: dice, a: t + ritardo });
            } else if (modo === 'singolo') confermati.add(x.n);
            else for (let k = 0; k <= x.n; k++) confermati.add(k);
        while (confermati.has(base)) base++;
        if (base >= pacchetti) break;
        const scaduto = [...partiti].find(
            ([n, p]) => n >= base && !confermati.has(n) && !coda.includes(n) && t - p.quando >= scadenza
        );
        if (scaduto) {
            const [n] = scaduto;
            eventi.push({ tipo: 'scadenza', n, da: t, a: t });
            if (modo === 'singolo') coda.push(n);
            else coda.splice(0, coda.length, ...Array.from({ length: nuovo - n }, (_, k) => n + k));
        }
        if (coda.length) parte(coda.shift());
        else if (nuovo < pacchetti && nuovo < base + finestra) parte(nuovo++);
        t++;
    }
    return { eventi, fine: t, spediti, sprecati: spediti - pacchetti };
}
/** La quota di canale usata senza perdite: una finestra ogni andata e ritorno, al più tutto il canale. */
export const resa = (finestra, ritardo) => Math.min(1, finestra / (1 + 2 * ritardo));

/** La finestra di chi divide un canale: cresce di uno a ogni giro, si dimezza quando qualcosa si perde. Con più
 * trasmettitori le perdite toccano a tutti quando la somma supera `capienza`. */
export function dividi(partenze, capienza, giri) {
    let f = [...partenze];
    return Array.from({ length: giri }, () => {
        const ora = [...f],
            pieno = ora.reduce((s, x) => s + x, 0) > capienza;
        f = f.map(x => (pieno ? Math.max(1, x / 2) : x + 1));
        return { finestre: ora, pieno };
    });
}
