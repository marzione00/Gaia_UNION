/** Un piccolo SQL (3.9.0): legge un'interrogazione e la esegue una clausola alla volta, nell'ordine in cui le clausole
 * agiscono, con la tabella che resta dopo ciascuna. Una tabella è `{ colonne: ['a', 'b'], righe: [[1, 'x'], …] }`. */

class Sbaglio extends Error {}
const PAROLE =
        'SELECT DISTINCT FROM JOIN LEFT ON WHERE GROUP BY HAVING ORDER ASC DESC LIMIT AND OR NOT IS NULL AS IN'.split(
            ' '
        ),
    AGGREGATI = ['COUNT', 'SUM', 'AVG', 'MIN', 'MAX'],
    DETTI = { nome: 'un nome', valore: 'un valore' };

function pezzi(testo) {
    const via = [];
    const forma =
        /\s+|--[^\n]*|(\d+(?:\.\d+)?)|'((?:[^']|'')*)'|([\p{L}_][\p{L}\p{N}_]*)|(<>|!=|<=|>=|[=<>(),.*+\-/;])/gu;
    let dove = 0;
    for (const m of testo.matchAll(forma)) {
        if (m.index !== dove) break;
        dove = m.index + m[0].length;
        if (m[1] !== undefined) via.push({ tipo: 'valore', v: Number(m[1]) });
        else if (m[2] !== undefined) via.push({ tipo: 'valore', v: m[2].replaceAll("''", "'") });
        else if (m[3] !== undefined) {
            const M = m[3].toUpperCase();
            via.push(PAROLE.includes(M) || AGGREGATI.includes(M) ? { tipo: M } : { tipo: 'nome', v: m[3] });
        } else if (m[4]) via.push({ tipo: m[4] === '!=' ? '<>' : m[4] });
    }
    if (dove !== testo.length) throw new Sbaglio(`segno inatteso, ${testo[dove]}`);
    return via.filter(p => p.tipo !== ';');
}

/** Il lettore: un metodo per ogni regola della grammatica. */
class Lettore {
    constructor(testo) {
        this.p = pezzi(testo);
        this.i = 0;
    }
    vede(...tipi) {
        return tipi.includes(this.p[this.i]?.tipo);
    }
    prende(...tipi) {
        return this.vede(...tipi) ? this.p[this.i++] : null;
    }
    vuole(tipo) {
        const x = this.prende(tipo);
        if (!x) {
            const c = this.p[this.i];
            throw new Sbaglio(`atteso ${DETTI[tipo] ?? tipo} ${c ? `prima di ${c.v ?? c.tipo}` : 'alla fine'}`);
        }
        return x;
    }
    elenco(regola) {
        const via = [regola()];
        while (this.prende(',')) via.push(regola());
        return via;
    }
    interrogazione() {
        this.vuole('SELECT');
        const q = { distinte: Boolean(this.prende('DISTINCT')), voci: this.elenco(() => this.voce()), unioni: [] };
        this.vuole('FROM');
        q.da = this.fonte();
        while (this.vede('JOIN', 'LEFT')) {
            const sinistra = Boolean(this.prende('LEFT'));
            this.vuole('JOIN');
            const f = this.fonte();
            this.vuole('ON');
            q.unioni.push({ ...f, sinistra, su: this.condizione() });
        }
        if (this.prende('WHERE')) q.dove = this.condizione();
        if (this.prende('GROUP')) {
            this.vuole('BY');
            q.gruppi = this.elenco(() => this.somma());
        }
        if (this.prende('HAVING')) q.tieni = this.condizione();
        if (this.prende('ORDER')) {
            this.vuole('BY');
            q.ordine = this.elenco(() => {
                const e = this.somma();
                return { e, scende: Boolean(this.prende('DESC')) || (this.prende('ASC'), false) };
            });
        }
        if (this.prende('LIMIT')) q.limite = this.vuole('valore').v;
        if (this.i < this.p.length) throw new Sbaglio(`inatteso, ${this.p[this.i].v ?? this.p[this.i].tipo}`);
        return q;
    }
    voce() {
        if (this.prende('*')) return { tutte: true };
        const da = this.i,
            e = this.somma(),
            nome = this.prende('AS') ? this.vuole('nome').v : null;
        return { e, nome: nome ?? (e.op === 'colonna' ? e.c : this.p.slice(da, this.i).map(scritto).join('')) };
    }
    fonte() {
        const t = this.vuole('nome').v,
            altro = this.prende('AS') ? this.vuole('nome') : this.prende('nome');
        return { tabella: t, nome: altro?.v ?? t };
    }
    condizione() {
        let a = this.congiunta();
        while (this.prende('OR')) a = { op: 'OR', a, b: this.congiunta() };
        return a;
    }
    congiunta() {
        let a = this.negata();
        while (this.prende('AND')) a = { op: 'AND', a, b: this.negata() };
        return a;
    }
    negata() {
        if (this.prende('NOT')) return { op: 'NOT', a: this.negata() };
        const a = this.somma();
        if (this.prende('IS')) {
            const no = Boolean(this.prende('NOT'));
            this.vuole('NULL');
            return { op: 'vuoto', a, no };
        }
        const no = this.vede('NOT') && this.p[this.i + 1]?.tipo === 'IN' && Boolean(this.prende('NOT'));
        if (this.prende('IN')) {
            this.vuole('(');
            const fra = this.elenco(() => this.somma());
            this.vuole(')');
            const dentro = { op: 'fra', a, fra };
            return no ? { op: 'NOT', a: dentro } : dentro;
        }
        const segno = this.prende('=', '<>', '<', '<=', '>', '>=');
        return segno ? { op: segno.tipo, a, b: this.somma() } : a;
    }
    somma() {
        let a = this.prodotto();
        for (let s; (s = this.prende('+', '-'));) a = { op: s.tipo, a, b: this.prodotto() };
        return a;
    }
    prodotto() {
        let a = this.atomo();
        for (let s; (s = this.prende('*', '/'));) a = { op: s.tipo, a, b: this.atomo() };
        return a;
    }
    atomo() {
        if (this.prende('(')) {
            const e = this.condizione();
            this.vuole(')');
            return e;
        }
        if (this.prende('-')) return { op: '-', a: { op: 'valore', v: 0 }, b: this.atomo() };
        const v = this.prende('valore');
        if (v) return { op: 'valore', v: v.v };
        if (this.prende('NULL')) return { op: 'valore', v: null };
        const f = this.prende(...AGGREGATI);
        if (f) {
            this.vuole('(');
            const distinti = Boolean(this.prende('DISTINCT')),
                a = this.prende('*') ? null : this.somma();
            this.vuole(')');
            return { op: 'aggregato', f: f.tipo, a, distinti };
        }
        const n = this.vuole('nome').v;
        return this.prende('.') ? { op: 'colonna', t: n, c: this.vuole('nome').v } : { op: 'colonna', c: n };
    }
}
const scritto = p => (p.tipo === 'valore' ? (typeof p.v === 'string' ? `'${p.v}'` : String(p.v)) : (p.v ?? p.tipo));

// ── Eseguire ────────────────────────────────────────────────────────────────────────────────────────────────────────

/** Quale posto occupa una colonna: il suo nome da solo, o quello della tabella e il suo. */
function cerca(colonne, { t, c }) {
    const uguale = (x, y) => x.toLowerCase() === y.toLowerCase(),
        trovate = colonne.flatMap((x, k) => (uguale(x.c, c) && (!t || uguale(x.t, t)) ? [k] : [])),
        nome = t ? `${t}.${c}` : c;
    if (!trovate.length) throw new Sbaglio(`colonna sconosciuta, ${nome}`);
    if (trovate.length > 1) throw new Sbaglio(`colonna ambigua, ${nome}`);
    return trovate[0];
}
const CONFRONTI = {
    '=': (a, b) => a === b,
    '<>': (a, b) => a !== b,
    '<': (a, b) => a < b,
    '<=': (a, b) => a <= b,
    '>': (a, b) => a > b,
    '>=': (a, b) => a >= b
};
const vero = v => (v === null ? null : Boolean(v));
/** Il valore di un'espressione. `riga` è una riga, `gruppo` le righe riunite, se ce n'è un raggruppamento. Un valore mancante
 * rende mancante ogni conto e ogni confronto. */
function calcola(e, colonne, riga, gruppo) {
    const v = x => calcola(x, colonne, riga, gruppo);
    if (e.op === 'valore') return e.v;
    if (e.op === 'colonna') return riga[cerca(colonne, e)];
    if (e.op === 'aggregato') {
        if (!gruppo) throw new Sbaglio(`${e.f} vuole un gruppo di righe`);
        if (!e.a) return gruppo.length;
        let x = gruppo.map(r => calcola(e.a, colonne, r)).filter(y => y !== null);
        if (e.distinti) x = [...new Set(x)];
        if (e.f === 'COUNT') return x.length;
        if (!x.length) return null;
        const s = () => x.reduce((a, b) => a + b, 0);
        if (e.f === 'SUM') return s();
        if (e.f === 'AVG') return s() / x.length;
        return x.reduce((a, b) => ((e.f === 'MIN' ? b < a : b > a) ? b : a));
    }
    if (e.op === 'vuoto') return (v(e.a) === null) !== e.no;
    if (e.op === 'NOT') {
        const a = vero(v(e.a));
        return a === null ? null : !a;
    }
    if (e.op === 'AND' || e.op === 'OR') {
        const [a, b] = [vero(v(e.a)), vero(v(e.b))],
            decide = e.op === 'OR';
        if (a === decide || b === decide) return decide;
        return a === null || b === null ? null : !decide;
    }
    if (e.op === 'fra') {
        const a = v(e.a),
            x = e.fra.map(v);
        if (a === null) return null;
        return x.includes(a) || (x.includes(null) ? null : false);
    }
    const [a, b] = [v(e.a), v(e.b)];
    if (a === null || b === null) return null;
    if (CONFRONTI[e.op]) return CONFRONTI[e.op](a, b);
    if (e.op === '/' && b === 0) return null;
    // fra due interi la divisione resta intera, come nella maggior parte dei sistemi
    if (e.op === '/') return Number.isInteger(a) && Number.isInteger(b) ? Math.trunc(a / b) : a / b;
    return { '+': a + b, '-': a - b, '*': a * b }[e.op];
}
const conta = e =>
    Boolean(e) &&
    (e.op === 'aggregato' || [e.a, e.b, ...(e.fra || [])].some(x => x && typeof x === 'object' && conta(x)));
const ordina = (x, y) => (x === y ? 0 : x === null ? -1 : y === null ? 1 : x < y ? -1 : 1);

/** Legge ed esegue. Restituisce `passi`, uno per clausola nell'ordine in cui agisce, e la tabella finale. */
export function interroga(testo, base) {
    const q = new Lettore(testo).interrogazione(),
        passi = [],
        prendi = ({ tabella, nome }) => {
            const vera = Object.keys(base).find(t => t.toLowerCase() === tabella.toLowerCase());
            if (!vera) throw new Sbaglio(`tabella sconosciuta, ${tabella}`);
            return { colonne: base[vera].colonne.map(c => ({ t: nome, c })), righe: base[vera].righe };
        };
    let { colonne, righe } = prendi(q.da);
    // il nome della tabella serve soltanto dove due colonne si chiamano allo stesso modo
    const nomi = () => colonne.map(x => (colonne.filter(y => y.c === x.c).length > 1 ? `${x.t}.${x.c}` : x.c)),
        nota = (clausola, altro = {}) => passi.push({ clausola, colonne: nomi(), righe, ...altro });
    nota('FROM');
    for (const u of q.unioni) {
        const altra = prendi(u),
            insieme = [...colonne, ...altra.colonne],
            unite = righe.flatMap(r => {
                const compagne = altra.righe.map(s => [...r, ...s]).filter(x => calcola(u.su, insieme, x) === true);
                return compagne.length || !u.sinistra ? compagne : [[...r, ...altra.colonne.map(() => null)]];
            });
        colonne = insieme;
        righe = unite;
        nota('JOIN');
    }
    if (q.dove) {
        if (conta(q.dove)) throw new Sbaglio('WHERE guarda una riga alla volta: per i gruppi c’è HAVING');
        const prima = righe;
        righe = righe.filter(r => calcola(q.dove, colonne, r) === true);
        nota('WHERE', { tolte: prima.length - righe.length });
    }
    let gruppi = null;
    if (q.gruppi || q.voci.some(x => conta(x.e)) || conta(q.tieni)) {
        const per = new Map();
        for (const r of righe) {
            const chiave = JSON.stringify((q.gruppi || []).map(e => calcola(e, colonne, r)));
            if (!per.has(chiave)) per.set(chiave, []);
            per.get(chiave).push(r);
        }
        gruppi = [...per.values()];
        if (!q.gruppi && !gruppi.length) gruppi = [[]];
        righe = gruppi.flat();
        nota('GROUP BY', { gruppi: gruppi.map(g => g.length) });
        if (q.tieni) {
            gruppi = gruppi.filter(g => calcola(q.tieni, colonne, g[0] || [], g) === true);
            righe = gruppi.flat();
            nota('HAVING', { gruppi: gruppi.map(g => g.length) });
        }
    }
    const voci = q.voci.flatMap(x =>
            x.tutte ? colonne.map(c => ({ e: { op: 'colonna', t: c.t, c: c.c }, nome: c.c })) : [x]
        ),
        sorgenti = gruppi ? gruppi.map(g => [g[0] || colonne.map(() => null), g]) : righe.map(r => [r, null]);
    let fuori = sorgenti.map(([r, g]) => ({ riga: voci.map(x => calcola(x.e, colonne, r, g)), r, g }));
    const finali = voci.map(x => x.nome),
        mostra = (clausola, altro = {}) =>
            passi.push({ clausola, colonne: finali, righe: fuori.map(x => x.riga), ...altro });
    if (q.distinte) {
        const viste = new Set();
        fuori = fuori.filter(({ riga }) => !viste.has(JSON.stringify(riga)) && viste.add(JSON.stringify(riga)));
    }
    mostra('SELECT');
    if (q.ordine) {
        // si può ordinare per un nome dato in SELECT o per una colonna di partenza
        const chiave = ({ riga, r, g }, e) => {
            const k = e.op === 'colonna' && !e.t ? finali.findIndex(n => n.toLowerCase() === e.c.toLowerCase()) : -1;
            return k >= 0 ? riga[k] : calcola(e, colonne, r, g);
        };
        fuori = fuori
            .map((x, k) => ({ x, k }))
            .sort((a, b) => {
                for (const { e, scende } of q.ordine) {
                    const c = ordina(chiave(a.x, e), chiave(b.x, e));
                    if (c) return scende ? -c : c;
                }
                return a.k - b.k;
            })
            .map(({ x }) => x);
        mostra('ORDER BY');
    }
    if (q.limite !== undefined) {
        fuori = fuori.slice(0, q.limite);
        mostra('LIMIT');
    }
    return { passi, colonne: finali, righe: fuori.map(x => x.riga) };
}
