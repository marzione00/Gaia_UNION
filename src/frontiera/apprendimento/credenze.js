/** Reti bayesiane (3.14.0): una mappa di dipendenze con le sue tabelle, le domande a cui risponde, i cammini aperti e chiusi,
 * le risposte per estrazione, gli stati nascosti di una sequenza.
 *
 * Una rete è un elenco di nodi in ordine, i genitori prima dei figli. Un nodo ha `nome`, `genitori`, `stati` (due, se mancano:
 * 0 no, 1 sì) e `tabella`: per ogni combinazione dei genitori, scritta come testo ('10'), la probabilità di sì, o un elenco
 * con una probabilità per stato. */
import { generatore } from '../probabilita.js';
import { somma } from '../statistica/descrivi.js';

const stati = n => n.stati ?? 2;
const nodoDi = (rete, nome) => rete.find(n => n.nome === nome);
/** La probabilità che un nodo prenda un valore, dati quelli dei genitori. */
export function probabilitaDi(n, valori) {
    const v = n.tabella[n.genitori.map(g => valori[g]).join('')];
    return (Array.isArray(v) ? v : [1 - v, v])[valori[n.nome]];
}
/** La probabilità di una configurazione intera: il prodotto di una voce per nodo. */
export const congiunta = (rete, valori) => rete.reduce((p, n) => p * probabilitaDi(n, valori), 1);
/** Tutte le combinazioni di valori dei nodi elencati. */
export const combinazioni = (rete, nomi) =>
    nomi.reduce(
        (tutte, nome) =>
            tutte.flatMap(c => Array.from({ length: stati(nodoDi(rete, nome)) }, (_, v) => ({ ...c, [nome]: v }))),
        [{}]
    );
/** La risposta ottenuta sommando tutto: lenta e sicura, serve da confronto. */
export function elencando(rete, nome, indizi = {}) {
    const p = new Array(stati(nodoDi(rete, nome))).fill(0);
    for (const c of combinazioni(
        rete,
        rete.map(n => n.nome)
    ))
        if (Object.entries(indizi).every(([k, v]) => c[k] === v)) p[c[nome]] += congiunta(rete, c);
    const s = somma(p);
    return p.map(v => v / s);
}

/** Un fattore è una tabella su alcuni nodi: `nomi` e una mappa dalla combinazione, scritta come testo, al numero. */
function fattore(rete, nomi, valore) {
    return {
        nomi,
        voci: new Map(combinazioni(rete, nomi).map(c => [nomi.map(n => c[n]).join(''), valore(c)]))
    };
}
const leggi = (f, c) => f.voci.get(f.nomi.map(n => c[n]).join(''));
/** Elimina i nodi uno alla volta: si moltiplicano i soli fattori che lo nominano e si somma sui suoi valori. Restituisce la
 * risposta e i passi, con la grandezza della tabella che ognuno ha richiesto. */
export function eliminando(rete, nome, indizi = {}, ordine = null) {
    let F = rete.map(n => {
        const nomi = [n.nome, ...n.genitori],
            liberi = nomi.filter(m => !(m in indizi));
        return fattore(rete, liberi, c => probabilitaDi(n, { ...indizi, ...c }));
    });
    const passi = [],
        daTogliere = (ordine ?? rete.map(n => n.nome)).filter(m => m !== nome && !(m in indizi));
    for (const m of daTogliere) {
        const suoi = F.filter(f => f.nomi.includes(m)),
            nomi = [...new Set(suoi.flatMap(f => f.nomi))].filter(x => x !== m),
            quanti = stati(nodoDi(rete, m));
        const nuovo = fattore(rete, nomi, c =>
            somma(Array.from({ length: quanti }, (_, v) => suoi.reduce((p, f) => p * leggi(f, { ...c, [m]: v }), 1)))
        );
        passi.push({ nodo: m, su: nomi, voci: nuovo.voci.size * quanti });
        F = [...F.filter(f => !suoi.includes(f)), nuovo];
    }
    const p = Array.from({ length: stati(nodoDi(rete, nome)) }, (_, v) =>
            F.reduce((q, f) => q * leggi(f, { [nome]: v }), 1)
        ),
        s = somma(p);
    return { p: p.map(v => v / s), indizi: s, passi, voci: somma(passi.map(x => x.voci)) };
}
/** Una rete in cui un nodo è fissato dall'esterno: perde i genitori e vale sempre quel valore. */
export const intervieni = (rete, nome, valore) =>
    rete.map(n =>
        n.nome === nome
            ? { ...n, genitori: [], tabella: { '': Array.from({ length: stati(n) }, (_, v) => +(v === valore)) } }
            : n
    );

/** I cammini senza ripetizioni fra due nodi, ignorando il verso delle frecce, ciascuno aperto o chiuso secondo ciò che si
 * conosce. Un passaggio in cui due frecce si scontrano è chiuso, e si apre se si conosce quel nodo o un suo discendente; gli
 * altri sono aperti, e si chiudono se si conosce il nodo di mezzo. */
export function cammini(rete, a, b, noti = []) {
    const figli = n => rete.filter(m => m.genitori.includes(n)).map(m => m.nome),
        genitori = n => nodoDi(rete, n).genitori,
        discendenti = n => [n, ...figli(n).flatMap(discendenti)],
        trovati = [];
    const cerca = via => {
        const qui = via.at(-1);
        if (qui === b) {
            trovati.push(via);
            return;
        }
        for (const v of [...figli(qui), ...genitori(qui)]) if (!via.includes(v)) cerca([...via, v]);
    };
    cerca([a]);
    return trovati.map(via => {
        const passaggi = via.slice(1, -1).map((n, k) => {
            const scontro = genitori(n).includes(via[k]) && genitori(n).includes(via[k + 2]),
                aperto = scontro ? discendenti(n).some(d => noti.includes(d)) : !noti.includes(n);
            return { nodo: n, scontro, aperto };
        });
        return { via, passaggi, aperto: passaggi.every(p => p.aperto) };
    });
}
export const separati = (rete, a, b, noti = []) => cammini(rete, a, b, noti).every(c => !c.aperto);

const estrai = (p, r) => {
    let u = r();
    for (let v = 0; v < p.length - 1; v++) if ((u -= p[v]) < 0) return v;
    return p.length - 1;
};
const distribuzione = (n, valori) =>
    Array.from({ length: stati(n) }, (_, v) => probabilitaDi(n, { ...valori, [n.nome]: v }));
/** Risposte per estrazione. `scarta`: si estrae tutto e si tengono i soli casi in accordo con gli indizi. `pesa`: gli indizi
 * si fissano e ogni caso conta quanto li rende probabili. `cambia`: si parte da un caso e si riestrae un nodo alla volta,
 * dati tutti gli altri. Restituisce la stima dopo ogni estrazione, e quanti casi contano davvero. */
export function estraendo(rete, nome, indizi, { modo = 'pesa', quante = 1000, seme = 1 } = {}) {
    const r = generatore(seme),
        conta = new Array(stati(nodoDi(rete, nome))).fill(0),
        stime = [];
    let peso2 = 0,
        tenuti = 0;
    const segna = (v, w) => {
        conta[v] += w;
        peso2 += w * w;
        if (w > 0) tenuti++;
        const s = somma(conta);
        stime.push(s > 0 ? conta.map(c => c / s) : null);
    };
    if (modo === 'cambia') {
        const liberi = rete.filter(n => !(n.nome in indizi)),
            caso = { ...indizi };
        for (const n of rete) if (!(n.nome in indizi)) caso[n.nome] = estrai(distribuzione(n, caso), r);
        for (let k = 0; k < quante; k++) {
            for (const n of liberi) {
                const p = Array.from({ length: stati(n) }, (_, v) => {
                    const c = { ...caso, [n.nome]: v };
                    return rete.reduce(
                        (q, m) => (m === n || m.genitori.includes(n.nome) ? q * probabilitaDi(m, c) : q),
                        1
                    );
                });
                const s = somma(p);
                caso[n.nome] = estrai(
                    p.map(v => v / s),
                    r
                );
            }
            segna(caso[nome], 1);
        }
    } else
        for (let k = 0; k < quante; k++) {
            const caso = {};
            let w = 1;
            for (const n of rete) {
                if (modo === 'pesa' && n.nome in indizi) {
                    caso[n.nome] = indizi[n.nome];
                    w *= probabilitaDi(n, caso);
                } else caso[n.nome] = estrai(distribuzione(n, caso), r);
            }
            if (modo === 'scarta') w = +Object.entries(indizi).every(([m, v]) => caso[m] === v);
            segna(caso[nome], w);
        }
    const s = somma(conta);
    return { stime, tenuti, efficaci: peso2 ? (s * s) / peso2 : 0 };
}

/** Una sequenza con stati nascosti: `inizio`, `passa[da][a]`, `mostra[stato][segno]`. `finora` usa i segni fino a quel
 * momento, `tutti` anche quelli venuti dopo; `strada` è la fila di stati più probabile nel suo insieme. */
export function nascosti({ inizio, passa, mostra }, segni) {
    const S = inizio.map((_, i) => i),
        scala = v => {
            const s = somma(v);
            return [v.map(x => x / s), s];
        },
        finora = [],
        scale = [];
    segni.forEach((o, t) => {
        const prima = t ? S.map(j => somma(S.map(i => finora[t - 1][i] * passa[i][j]))) : inizio,
            [v, s] = scala(prima.map((p, j) => p * mostra[j][o]));
        finora.push(v);
        scale.push(s);
    });
    let dopo = S.map(() => 1);
    const tutti = new Array(segni.length);
    for (let t = segni.length - 1; t >= 0; t--) {
        tutti[t] = scala(finora[t].map((p, i) => p * dopo[i]))[0];
        dopo = scala(S.map(i => somma(S.map(j => passa[i][j] * mostra[j][segni[t]] * dopo[j]))))[0];
    }
    const L = [],
        da = [];
    segni.forEach((o, t) => {
        if (!t) {
            L.push(S.map(j => Math.log(inizio[j] * mostra[j][o])));
            return;
        }
        const scelta = S.map(j => {
            const v = S.map(i => L[t - 1][i] + Math.log(passa[i][j])),
                m = Math.max(...v);
            return [m + Math.log(mostra[j][o]), v.indexOf(m)];
        });
        L.push(scelta.map(s => s[0]));
        da.push(scelta.map(s => s[1]));
    });
    let qui = L.at(-1).indexOf(Math.max(...L.at(-1)));
    const strada = [qui];
    for (let t = da.length - 1; t >= 0; t--) strada.unshift((qui = da[t][qui]));
    return { finora, tutti, strada, credibile: somma(scale.map(Math.log)) };
}
