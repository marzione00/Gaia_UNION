/** Chiedere conto a un modello (3.15.0): quanto perde senza una misura, come si divide il merito di una risposta, quanto poco
 * basta per ingannarlo, che cosa succede a due gruppi diversi con la stessa soglia. */
import { logistica, sigmoide } from '../apprendimento/classifica.js';
import { TITANIC } from '../apprendimento/dati.js';
import { risali, uscite } from './densa.js';
import { generatore } from '../probabilita.js';
import { mescola } from '../statistica/estrai.js';
import { vince } from './filtri.js';

// ---------- quanto conta una misura ----------
/** Di quanto cala la quota di risposte giuste quando i valori di una colonna si rimescolano fra i casi: una riga per colonna,
 * con la media e la deviazione di più rimescolamenti. `gruppi` rimescola insieme più colonne. */
export function importanza(indovina, X, y, { volte = 20, seme = 1, gruppi = X[0].map((_, j) => [j]) } = {}) {
    const r = generatore(seme),
        giuste = D => D.filter((x, i) => indovina(x) === y[i]).length / D.length,
        intera = giuste(X);
    return gruppi.map(colonne => {
        const cali = Array.from({ length: volte }, () => {
                const ordine = mescola(
                    X.map((_, i) => i),
                    r
                );
                return intera - giuste(X.map((x, i) => x.map((v, j) => (colonne.includes(j) ? X[ordine[i]][j] : v))));
            }),
            media = cali.reduce((s, v) => s + v, 0) / volte;
        return { media, incerta: Math.sqrt(cali.reduce((s, v) => s + (v - media) ** 2, 0) / (volte - 1)) };
    });
}

// ---------- dividere il merito ----------
const insiemi = n => Array.from({ length: 1 << n }, (_, k) => k);
/** Tutti gli ordini possibili di n elementi. */
export const ordini = n =>
    n ? ordini(n - 1).flatMap(o => Array.from({ length: n }, (_, k) => o.toSpliced(k, 0, n - 1))) : [[]];
/** Il merito di ogni giocatore secondo Shapley. `vale` riceve un insieme, scritto con un bit per giocatore, e dice quanto
 * ottiene da solo quell'insieme. Il merito è la media, su tutti gli ordini di arrivo, di quanto cambia il valore quando il
 * giocatore entra. */
export function shapley(vale, n) {
    const v = insiemi(n).map(vale),
        fatt = [1];
    for (let k = 1; k <= n; k++) fatt.push(fatt[k - 1] * k);
    return Array.from({ length: n }, (_, j) =>
        insiemi(n).reduce((s, S) => {
            if (S & (1 << j)) return s;
            const dentro = S.toString(2).replaceAll('0', '').length;
            return s + ((fatt[dentro] * fatt[n - dentro - 1]) / fatt[n]) * (v[S | (1 << j)] - v[S]);
        }, 0)
    );
}
/** I contributi di un ordine solo: chi entra per primo prende la prima variazione, e così via. */
export function arrivi(vale, ordine) {
    let S = 0,
        qui = vale(0);
    const m = new Array(ordine.length);
    for (const j of ordine) {
        S |= 1 << j;
        const nuovo = vale(S);
        m[j] = nuovo - qui;
        qui = nuovo;
    }
    return m;
}
/** Il valore di un insieme di misure per un caso `x`: la risposta media del modello quando le misure dell'insieme sono quelle
 * del caso e le altre vengono, tutte insieme, da ognuna delle persone di confronto, che pesano `quante`. */
export const gioco =
    (modello, x, confronto, quante = confronto.map(() => 1)) =>
    S => {
        const tot = quante.reduce((a, b) => a + b, 0);
        return (
            confronto.reduce((s, c, i) => s + quante[i] * modello(c.map((v, j) => (S & (1 << j) ? x[j] : v))), 0) / tot
        );
    };

/** Le colonne con cui il modello del Titanic vede una persona [classe, sesso, età]: classe, sesso, età e il sesso dentro ogni
 * classe. */
const colonneTitanic = ([classe, donna, bambino]) => [
    1,
    ...[1, 2, 3].map(k => +(classe === k)),
    donna,
    bambino,
    ...[1, 2, 3].map(k => +(classe === k) * donna),
    ...[1, 2].map(k => +(classe === k) * bambino)
];
let nave = null;
/** Un modello che dà a ogni persona la probabilità di salvarsi, adattato ai 2201 casi, e i gruppi presenti a bordo. */
export function modelloTitanic() {
    if (nave) return nave;
    const X = [],
        y = [];
    for (const [classe, sesso, eta, salvi, morti] of TITANIC)
        for (let k = 0; k < salvi + morti; k++) {
            X.push(colonneTitanic([classe, sesso, eta]));
            y.push(+(k < salvi));
        }
    const { b } = logistica(X, y, { freno: 0.5 }),
        presenti = TITANIC.map(([classe, sesso, eta, salvi, morti]) => ({
            chi: [classe, sesso, eta],
            quanti: salvi + morti,
            salvi
        }));
    nave = {
        modello: p => sigmoide(colonneTitanic(p).reduce((s, v, j) => s + v * b[j], 0)),
        gruppi: presenti,
        gioco: x =>
            gioco(
                nave.modello,
                x,
                presenti.map(g => g.chi),
                presenti.map(g => g.quanti)
            )
    };
    return nave;
}

// ---------- ingannare ----------
/** Sposta ogni tono al massimo di `forza`, nel verso che peggiora la risposta. In un passo solo si segue il segno del
 * gradiente; con più passi si ricalcola ogni volta, restando entro `forza` dall'originale. Con `verso` si spinge invece verso
 * una risposta scelta. */
export function inganna(rete, x, y, forza, { passi = 1, verso = null } = {}) {
    let qui = [...x];
    const passo = passi === 1 ? forza : (2.5 * forza) / passi;
    for (let k = 0; k < passi; k++) {
        const { ingresso } = risali(rete, qui, verso ?? y, 'molte');
        qui = qui.map((v, i) => {
            const spinto = v + (verso === null ? 1 : -1) * passo * Math.sign(ingresso[i]);
            return Math.min(1, Math.max(0, Math.min(x[i] + forza, Math.max(x[i] - forza, spinto))));
        });
    }
    return qui;
}
/** Uno spostamento a caso della stessa grandezza: ogni tono sale o scende di `forza`. */
export function disturba(x, forza, seme = 1) {
    const r = generatore(seme);
    return x.map(v => Math.min(1, Math.max(0, v + (r() < 0.5 ? forza : -forza))));
}
/** Il più piccolo spostamento, fra quelli provati, che cambia la risposta; null se nessuno ci riesce. */
export function primaCaduta(rete, x, y, { forze = Array.from({ length: 60 }, (_, k) => (k + 1) / 100), ...o } = {}) {
    return forze.find(f => vince(uscite(rete, inganna(rete, x, y, f, o))) !== y) ?? null;
}

// ---------- due gruppi, una soglia ----------
/** Due gruppi in cui la probabilità vera del fatto segue due leggi beta di parametri interi, e un punteggio che la dice
 * esattamente. Restituisce la densità su una griglia. */
export function fetta([a, b], passi = 2000) {
    const x = Array.from({ length: passi }, (_, k) => (k + 0.5) / passi),
        w = x.map(v => (a - 1) * Math.log(v) + (b - 1) * Math.log(1 - v)),
        alto = Math.max(...w),
        e = w.map(v => Math.exp(v - alto)),
        tot = e.reduce((s, v) => s + v, 0);
    return { x, p: e.map(v => v / tot) };
}
/** Che cosa succede a un gruppo se si interviene su chi supera la soglia: quanti ne vengono scelti, quante scelte sono giuste,
 * quanti fatti si trovano, quante persone senza il fatto vengono scelte lo stesso. */
export function esiti({ x, p }, soglia) {
    let [scelti, giusti, fatti] = [0, 0, 0];
    x.forEach((v, k) => {
        fatti += p[k] * v;
        if (v < soglia) return;
        scelti += p[k];
        giusti += p[k] * v;
    });
    return {
        base: fatti,
        scelti,
        precisione: scelti ? giusti / scelti : NaN,
        richiamo: giusti / fatti,
        falsi: (scelti - giusti) / (1 - fatti)
    };
}
/** La soglia di un gruppo che dà il valore voluto di una delle quantità di `esiti`, che calano tutte al crescere della
 * soglia. */
export function sogliaPer(gruppo, voce, voluto) {
    let [a, b] = [0, 1];
    for (let k = 0; k < 40; k++) {
        const m = (a + b) / 2;
        if (esiti(gruppo, m)[voce] > voluto) a = m;
        else b = m;
    }
    return (a + b) / 2;
}
