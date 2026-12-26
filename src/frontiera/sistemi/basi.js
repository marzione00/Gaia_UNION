/** Progettare e custodire una base di dati (3.9.0): dipendenze e chiavi, indici ad albero, transazioni che si incrociano. */

// ── Dipendenze ──────────────────────────────────────────────────────────────────────────────────────────────────────

/** Una dipendenza scritta `AB -> C`, con una maiuscola per colonna, oppure con i nomi per esteso: `matricola, corso -> voto`. */
export function leggiDipendenza(s) {
    const [a, b] = s.split('->').map(x => {
        const y = x.trim();
        return /^[A-Z]+$/.test(y) ? [...y] : y.split(',').map(z => z.trim());
    });
    return { da: a, a: b };
}
/** Tutto ciò che un gruppo di colonne determina, con i passi: quale dipendenza ha aggiunto che cosa. */
export function chiusura(colonne, dipendenze) {
    const dentro = new Set(colonne),
        passi = [];
    for (let cambia = true; cambia;) {
        cambia = false;
        dipendenze.forEach((d, k) => {
            const nuove = d.a.filter(x => !dentro.has(x));
            if (nuove.length && d.da.every(x => dentro.has(x))) {
                nuove.forEach(x => dentro.add(x));
                passi.push({ k, nuove, dentro: [...dentro] });
                cambia = true;
            }
        });
    }
    return { dentro: [...dentro], passi };
}
/** Le chiavi: i gruppi più piccoli che determinano tutto. */
export function chiavi(colonne, dipendenze) {
    const via = [];
    for (let k = 1; k < 2 ** colonne.length; k++) {
        const g = colonne.filter((_, i) => (k >> i) & 1);
        if (chiusura(g, dipendenze).dentro.length === colonne.length) via.push(g);
    }
    return via
        .filter(g => !via.some(h => h !== g && h.every(x => g.includes(x)) && h.length < g.length))
        .sort((a, b) => a.length - b.length);
}
/** Le dipendenze che violano la forma normale di Boyce e Codd, cioè partono da colonne che non sono una chiave, e quelle che
 * violano anche la terza forma. */
export function violazioni(colonne, dipendenze) {
    const K = chiavi(colonne, dipendenze),
        prime = new Set(K.flat());
    return dipendenze.flatMap((d, k) => {
        const nuove = d.a.filter(x => !d.da.includes(x));
        if (!nuove.length || chiusura(d.da, dipendenze).dentro.length === colonne.length) return [];
        return [{ k, terza: nuove.some(x => !prime.has(x)) }];
    });
}

// ── Indici ad albero ────────────────────────────────────────────────────────────────────────────────────────────────

/** Un albero B+: nodi con al più `massimo` chiavi, tutte le chiavi nelle foglie, foglie collegate in fila. Ogni inserimento
 * restituisce i nodi divisi. */
export class AlberoB {
    constructor(massimo = 3) {
        this.massimo = massimo;
        this.radice = { chiavi: [], figli: null };
    }
    /** La strada dalla radice alla foglia che contiene, o conterrebbe, la chiave. */
    cerca(k) {
        const strada = [this.radice];
        for (let n = this.radice; n.figli;) {
            n = n.figli[n.chiavi.filter(x => x <= k).length];
            strada.push(n);
        }
        return { strada, trovata: strada.at(-1).chiavi.includes(k) };
    }
    inserisci(k) {
        const { strada, trovata } = this.cerca(k);
        if (trovata) return { divisi: 0 };
        const foglia = strada.at(-1);
        foglia.chiavi.push(k);
        foglia.chiavi.sort((a, b) => a - b);
        let divisi = 0;
        for (let i = strada.length - 1; i >= 0 && strada[i].chiavi.length > this.massimo; i--) {
            const n = strada[i],
                meta = Math.ceil(n.chiavi.length / 2),
                destra = { chiavi: n.chiavi.splice(meta), figli: null };
            // in una foglia la chiave di mezzo resta anche sotto, in un nodo interno sale soltanto
            const sale = n.figli ? n.chiavi.pop() : destra.chiavi[0];
            if (n.figli) destra.figli = n.figli.splice(meta);
            divisi++;
            const padre = strada[i - 1] ?? (this.radice = { chiavi: [], figli: [n] });
            const posto = padre.figli.indexOf(n);
            padre.chiavi.splice(posto, 0, sale);
            padre.figli.splice(posto + 1, 0, destra);
            if (i === 0) break;
        }
        return { divisi };
    }
    livelli() {
        const via = [[this.radice]];
        while (via.at(-1)[0].figli) via.push(via.at(-1).flatMap(n => n.figli));
        return via;
    }
    foglie() {
        return this.livelli().at(-1);
    }
    /** Le chiavi fra due estremi, e quante foglie si leggono per trovarle. */
    fra(a, b) {
        const F = this.foglie(),
            da = F.indexOf(this.cerca(a).strada.at(-1));
        const lette = [];
        for (let i = da; i < F.length && (i === da || F[i].chiavi[0] <= b); i++) lette.push(F[i]);
        return { chiavi: lette.flatMap(n => n.chiavi).filter(k => k >= a && k <= b), lette: lette.length };
    }
}
export function albero(chiaviInOrdine, massimo) {
    const A = new AlberoB(massimo);
    for (const k of chiaviInOrdine) A.inserisci(k);
    return A;
}

// ── Transazioni ─────────────────────────────────────────────────────────────────────────────────────────────────────

/** Una storia scritta `r1(x) w2(x) …`: quale transazione legge o scrive quale dato. */
export const leggiStoria = s =>
    [...s.matchAll(/([rw])(\d+)\((\w+)\)/g)].map(m => ({ azione: m[1], chi: Number(m[2]), dato: m[3] }));
/** I conflitti: due azioni di transazioni diverse sullo stesso dato, almeno una scrittura. L'ordine in cui avvengono impone un
 * ordine fra le transazioni; se ne esiste uno compatibile con tutti, la storia vale quanto un'esecuzione una alla volta. */
export function conflitti(storia) {
    const via = [],
        frecce = new Set(),
        tutte = [...new Set(storia.map(x => x.chi))].sort((a, b) => a - b);
    storia.forEach((x, i) =>
        storia.slice(i + 1).forEach((y, j) => {
            if (x.chi === y.chi || x.dato !== y.dato || (x.azione === 'r' && y.azione === 'r')) return;
            via.push([i, i + 1 + j]);
            frecce.add(`${x.chi}>${y.chi}`);
        })
    );
    const archi = [...frecce].map(f => f.split('>').map(Number)),
        ordine = [];
    let restano = tutte;
    while (restano.length) {
        const libera = restano.find(t => !archi.some(([a, b]) => b === t && restano.includes(a)));
        if (libera === undefined) return { conflitti: via, archi, tutte, ordine: null };
        ordine.push(libera);
        restano = restano.filter(t => t !== libera);
    }
    return { conflitti: via, archi, tutte, ordine };
}
/** Esegue una storia con numeri veri: ogni transazione legge un dato, poi lo riscrive aggiungendo la sua quota. */
export function simula(storia, dati, quote) {
    const D = { ...dati },
        letti = {};
    return storia.map(({ azione, chi, dato }) => {
        if (azione === 'r') letti[`${chi}${dato}`] = D[dato];
        else D[dato] = (letti[`${chi}${dato}`] ?? D[dato]) + (quote[chi]?.[dato] ?? 0);
        return { dati: { ...D }, letto: letti[`${chi}${dato}`] ?? null };
    });
}
