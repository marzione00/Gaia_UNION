/** Un piccolo Python (3.10.0): dal testo di un programma all'albero delle sue istruzioni. Conosce assegnamenti, scelte, cicli,
 * funzioni, liste, dizionari e tuple; ciò che manca si ferma con un messaggio che dice la riga. */

export class Sbaglio extends Error {
    constructor(messaggio, riga = null) {
        super(messaggio);
        this.riga = riga;
    }
}
const PAROLE = new Set(
    'and or not in is if elif else while for def return break continue pass assert True False None'.split(' ')
);
const FORMA =
    /\s+|#.*|(\d+\.\d*(?:[eE][+-]?\d+)?|\.\d+|\d+[eE][+-]?\d+)|(\d+)|('(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*")|([\p{L}_][\p{L}\p{N}_]*)|(\*\*=|\/\/=|\*\*|\/\/|==|!=|<=|>=|\+=|-=|\*=|\/=|%=|[+\-*/%<>=()[\]{}:,.])/uy;
const SCAPPA = { n: '\n', t: '\t', "'": "'", '"': '"', '\\': '\\' };

/** I pezzi di una riga: numeri interi, numeri con la virgola, testi, nomi, parole della lingua, segni. */
export function pezzi(testo, riga = null) {
    const via = [];
    FORMA.lastIndex = 0;
    while (FORMA.lastIndex < testo.length) {
        const da = FORMA.lastIndex,
            m = FORMA.exec(testo);
        if (!m) throw new Sbaglio(`segno inatteso, ${testo[da]}`, riga);
        if (m[1] !== undefined) via.push({ tipo: 'reale', v: Number(m[1]) });
        else if (m[2] !== undefined) via.push({ tipo: 'intero', v: BigInt(m[2]) });
        else if (m[3] !== undefined)
            via.push({ tipo: 'testo', v: m[3].slice(1, -1).replace(/\\(.)/g, (t, c) => SCAPPA[c] ?? t) });
        else if (m[4] !== undefined) via.push(PAROLE.has(m[4]) ? { tipo: m[4] } : { tipo: 'nome', v: m[4] });
        else if (m[5] !== undefined) via.push({ tipo: m[5] });
    }
    return via;
}
/** Le righe che contengono qualcosa, con il loro rientro. */
function righe(testo) {
    return testo.split('\n').flatMap((r, k) => {
        if (/^\s*(#.*)?$/.test(r)) return [];
        if (/^ *\t/.test(r)) throw new Sbaglio('rientro con tabulazione: servono spazi', k + 1);
        return [{ riga: k + 1, rientro: r.length - r.trimStart().length, pezzi: pezzi(r, k + 1) }];
    });
}
const CONFRONTI = ['==', '!=', '<', '>', '<=', '>=', 'in', 'is', 'not'],
    AGGIORNA = ['+=', '-=', '*=', '/=', '//=', '%=', '**='];

/** Il lettore di una riga: un metodo per ogni livello di precedenza, dal più debole al più forte. */
class Riga {
    constructor({ riga, pezzi: p }) {
        Object.assign(this, { riga, p, i: 0 });
    }
    vede(...tipi) {
        return tipi.includes(this.p[this.i]?.tipo);
    }
    prende(...tipi) {
        return this.vede(...tipi) ? this.p[this.i++] : null;
    }
    vuole(tipo) {
        const x = this.prende(tipo);
        if (x) return x;
        const c = this.p[this.i];
        throw new Sbaglio(
            `serve ${tipo === 'nome' ? 'un nome' : tipo} ${c ? `prima di ${c.v ?? c.tipo}` : 'in fondo'}`,
            this.riga
        );
    }
    finita() {
        const c = this.p[this.i];
        if (c) throw new Sbaglio(`di troppo, ${c.v ?? c.tipo}`, this.riga);
    }
    /** Espressioni separate da virgole: più di una fa una tupla. */
    elenco(...fine) {
        const v = [this.espressione()];
        let virgola = false;
        while (this.prende(',')) {
            virgola = true;
            if (this.i >= this.p.length || this.vede(...fine)) break;
            v.push(this.espressione());
        }
        return virgola ? { op: 'tupla', v } : v[0];
    }
    espressione() {
        const a = this.oppure();
        if (!this.prende('if')) return a;
        const se = this.oppure();
        this.vuole('else');
        return { op: 'scelta', se, a, b: this.espressione() };
    }
    oppure() {
        let a = this.insieme();
        while (this.prende('or')) a = { op: 'or', a, b: this.insieme() };
        return a;
    }
    insieme() {
        let a = this.negato();
        while (this.prende('and')) a = { op: 'and', a, b: this.negato() };
        return a;
    }
    negato() {
        return this.prende('not') ? { op: 'not', a: this.negato() } : this.confronto();
    }
    /** I confronti si concatenano: `0 <= i < n` guarda le due coppie vicine. */
    confronto() {
        const v = [this.somma()],
            segni = [];
        while (this.vede(...CONFRONTI)) {
            let s = this.p[this.i++].tipo;
            if (s === 'not') {
                this.vuole('in');
                s = 'not in';
            } else if (s === 'is' && this.prende('not')) s = 'is not';
            segni.push(s);
            v.push(this.somma());
        }
        return segni.length ? { op: 'confronto', v, segni } : v[0];
    }
    somma() {
        let a = this.prodotto();
        for (let s; (s = this.prende('+', '-'));) a = { op: 'conto', segno: s.tipo, a, b: this.prodotto() };
        return a;
    }
    prodotto() {
        let a = this.segno();
        for (let s; (s = this.prende('*', '/', '//', '%'));) a = { op: 'conto', segno: s.tipo, a, b: this.segno() };
        return a;
    }
    segno() {
        if (this.prende('-')) return { op: 'meno', a: this.segno() };
        const a = this.seguito(this.atomo());
        return this.prende('**') ? { op: 'conto', segno: '**', a, b: this.segno() } : a;
    }
    /** Ciò che segue un valore: chiamata, posto fra parentesi quadre, metodo. */
    seguito(a) {
        for (;;) {
            if (this.prende('(')) a = { op: 'chiama', f: a, v: this.finoA(')') };
            else if (this.prende('.')) a = { op: 'metodo', a, nome: this.vuole('nome').v };
            else if (this.prende('[')) {
                const da = this.vede(':') ? null : this.elenco(']', ':');
                if (this.prende(':')) {
                    a = { op: 'fetta', a, da, fino: this.vede(']') ? null : this.espressione() };
                    this.vuole(']');
                } else {
                    a = { op: 'posto', a, i: da };
                    this.vuole(']');
                }
            } else return a;
        }
    }
    finoA(chiusa) {
        const v = [];
        while (!this.prende(chiusa)) {
            v.push(this.espressione());
            if (!this.vede(chiusa)) this.vuole(',');
        }
        return v;
    }
    atomo() {
        const x = this.p[this.i++];
        switch (x?.tipo) {
            case 'intero':
            case 'reale':
            case 'testo':
                return { op: 'valore', v: x.v };
            case 'True':
                return { op: 'valore', v: true };
            case 'False':
                return { op: 'valore', v: false };
            case 'None':
                return { op: 'valore', v: null };
            case 'nome':
                return { op: 'nome', nome: x.v };
            case '(': {
                if (this.prende(')')) return { op: 'tupla', v: [] };
                const e = this.elenco(')');
                this.vuole(')');
                return e;
            }
            case '[':
                return this.lista();
            case '{': {
                const v = [];
                while (!this.prende('}')) {
                    const k = this.espressione();
                    this.vuole(':');
                    v.push([k, this.espressione()]);
                    if (!this.vede('}')) this.vuole(',');
                }
                return { op: 'dizionario', v };
            }
        }
        throw new Sbaglio(x ? `inatteso, ${x.v ?? x.tipo}` : 'la riga finisce troppo presto', this.riga);
    }
    /** Una lista scritta per elementi, oppure per descrizione: `[x*x for x in dati if x > 0]`. */
    lista() {
        if (this.prende(']')) return { op: 'lista', v: [] };
        const primo = this.espressione();
        if (this.prende('for')) {
            const x = this.bersaglio();
            this.vuole('in');
            const dove = this.oppure(),
                se = this.prende('if') ? this.oppure() : null;
            this.vuole(']');
            return { op: 'descritta', e: primo, x, dove, se };
        }
        const v = [primo];
        while (this.prende(',')) if (!this.vede(']')) v.push(this.espressione());
        this.vuole(']');
        return { op: 'lista', v };
    }
    /** I nomi che ricevono un valore in un ciclo: `x` oppure `k, v`. */
    bersaglio() {
        const v = [];
        do v.push({ op: 'nome', nome: this.vuole('nome').v });
        while (this.prende(','));
        return v.length > 1 ? { op: 'tupla', v } : v[0];
    }
}

const RICEVE = ['nome', 'posto'];
function controllaBersaglio(e, riga) {
    if (e.op === 'tupla') e.v.forEach(x => controllaBersaglio(x, riga));
    else if (!RICEVE.includes(e.op)) throw new Sbaglio('a sinistra di = serve un nome o un posto', riga);
    return e;
}
/** Un'istruzione che sta in una riga sola. */
function semplice(L) {
    const { riga } = L;
    if (L.prende('pass')) return { fa: 'nulla', riga };
    if (L.prende('break')) return { fa: 'esci', riga };
    if (L.prende('continue')) return { fa: 'prossimo', riga };
    if (L.prende('return')) return { fa: 'ritorna', riga, e: L.i < L.p.length ? L.elenco() : null };
    if (L.prende('assert')) return { fa: 'garantisce', riga, e: L.espressione() };
    const a = L.elenco('=');
    if (L.prende('=')) return { fa: 'assegna', riga, a: controllaBersaglio(a, riga), e: L.elenco() };
    const s = L.prende(...AGGIORNA);
    if (s) return { fa: 'aggiorna', riga, segno: s.tipo.slice(0, -1), a: controllaBersaglio(a, riga), e: L.elenco() };
    return { fa: 'calcola', riga, e: a };
}
/** Il lettore di un programma: segue i rientri e raccoglie i blocchi. */
class Lettore {
    constructor(testo) {
        this.r = righe(testo);
        this.i = 0;
    }
    /** Le istruzioni con lo stesso rientro. */
    blocco(rientro) {
        const via = [];
        while (this.i < this.r.length && this.r[this.i].rientro === rientro) via.push(this.istruzione(rientro));
        if (this.i < this.r.length && this.r[this.i].rientro > rientro)
            throw new Sbaglio('rientro inatteso', this.r[this.i].riga);
        return via;
    }
    /** Il blocco che segue i due punti: sulla stessa riga, o rientrato nelle righe seguenti. */
    corpo(L, rientro) {
        L.vuole(':');
        if (L.i < L.p.length) {
            const s = semplice(L);
            L.finita();
            return [s];
        }
        const prossima = this.r[this.i];
        if (!prossima || prossima.rientro <= rientro) throw new Sbaglio('dopo i due punti serve un rientro', L.riga);
        return this.blocco(prossima.rientro);
    }
    istruzione(rientro) {
        const L = new Riga(this.r[this.i++]),
            { riga } = L;
        if (L.prende('if')) return this.scelta(L, rientro);
        if (L.prende('while')) return { fa: 'finche', riga, se: L.espressione(), corpo: this.corpo(L, rientro) };
        if (L.prende('for')) {
            const x = L.bersaglio();
            L.vuole('in');
            return { fa: 'percorre', riga, x, dove: L.elenco(':'), corpo: this.corpo(L, rientro) };
        }
        if (L.prende('def')) {
            const nome = L.vuole('nome').v;
            L.vuole('(');
            const parametri = [];
            while (!L.prende(')')) {
                parametri.push(L.vuole('nome').v);
                if (!L.vede(')')) L.vuole(',');
            }
            return { fa: 'definisce', riga, nome, parametri, corpo: this.corpo(L, rientro) };
        }
        const s = semplice(L);
        L.finita();
        return s;
    }
    scelta(L, rientro) {
        const { riga } = L,
            se = L.espressione(),
            corpo = this.corpo(L, rientro),
            dopo = this.r[this.i];
        let altrimenti = [];
        if (dopo?.rientro === rientro && ['elif', 'else'].includes(dopo.pezzi[0].tipo)) {
            this.i++;
            const D = new Riga(dopo);
            altrimenti = D.prende('elif') ? [this.scelta(D, rientro)] : (D.vuole('else'), this.corpo(D, rientro));
        }
        return { fa: 'sceglie', riga, se, corpo, altrimenti };
    }
}
/** L'albero di un programma. */
export function leggiProgramma(testo) {
    const L = new Lettore(testo);
    if (!L.r.length) return [];
    const via = L.blocco(L.r[0].rientro);
    if (L.i < L.r.length) throw new Sbaglio('rientro che non corrisponde', L.r[L.i].riga);
    return via;
}
/** L'albero di un'espressione sola, per esempio una proprietà da controllare. */
export function leggiEspressione(testo) {
    const L = new Riga({ riga: null, pezzi: pezzi(testo, null) }),
        e = L.espressione();
    L.finita();
    return e;
}
