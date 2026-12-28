/** Esegue un programma del piccolo Python una riga alla volta (3.10.0) e ricorda ogni passo: la riga che sta per agire, le
 * variabili di ogni funzione aperta, gli oggetti a cui puntano, ciò che è stato scritto, quante volte ogni riga ha agito. */
import { INCLUSE, metodo } from './incluse.js';
import { leggiEspressione, leggiProgramma, Sbaglio } from './leggi.js';
import {
    comeChiave,
    confronta,
    conto,
    dizionario,
    elementi,
    eTesto,
    indice,
    lista,
    lunghezza,
    Oggetto,
    scritto,
    tupla,
    uguali,
    vero
} from './valori.js';

/** I nomi che una funzione assegna: dentro di lei sono suoi, anche se fuori ne esistono di uguali. */
function assegnati(istruzioni, dentro = new Set()) {
    const nomi = e => (e.op === 'tupla' ? e.v.forEach(nomi) : e.op === 'nome' && dentro.add(e.nome));
    for (const s of istruzioni) {
        if (s.fa === 'assegna' || s.fa === 'aggiorna') nomi(s.a);
        if (s.fa === 'percorre') nomi(s.x);
        if (s.fa === 'definisce') dentro.add(s.nome);
        else for (const b of [s.corpo, s.altrimenti]) if (b) assegnati(b, dentro);
    }
    return dentro;
}
class Funzione extends Oggetto {
    constructor({ nome, parametri, corpo }, dove) {
        super('funzione', undefined);
        Object.assign(this, { nome, parametri, corpo, dove, suoi: assegnati(corpo, new Set(parametri)) });
    }
}
const CONFRONTA = {
    '==': (a, b) => uguali(a, b),
    '!=': (a, b) => !uguali(a, b),
    '<': (a, b) => confronta(a, b) < 0,
    '>': (a, b) => confronta(a, b) > 0,
    '<=': (a, b) => confronta(a, b) <= 0,
    '>=': (a, b) => confronta(a, b) >= 0,
    is: (a, b) => a === b,
    'is not': (a, b) => a !== b,
    in: (a, b) => contiene(b, a),
    'not in': (a, b) => !contiene(b, a)
};
function contiene(x, y) {
    if (eTesto(x)) return x.includes(y);
    if (x instanceof Oggetto && x.tipo === 'dizionario') return x.v.has(comeChiave(y));
    return [...elementi(x)].some(z => uguali(z, y));
}

class Esecuzione {
    constructor({ massimo, invariante, valori }) {
        Object.assign(this, { massimo, passi: [], uscita: '', conta: {}, numeri: new Map(), sospesa: false });
        this.invariante = invariante && { riga: invariante.riga, e: leggiEspressione(invariante.testo) };
        this.pila = [{ nome: null, variabili: new Map(Object.entries(valori)), funzione: null }];
    }
    get cornice() {
        return this.pila.at(-1);
    }
    // ── Ricordare un passo ──
    /** Un valore da mostrare: la sua scritta, oppure il numero dell'oggetto a cui punta. */
    mostra(x, oggetti) {
        if (!(x instanceof Oggetto) || !['lista', 'tupla', 'dizionario'].includes(x.tipo))
            return { s: scritto(x, true) };
        if (!this.numeri.has(x)) this.numeri.set(x, this.numeri.size + 1);
        const id = this.numeri.get(x);
        if (!oggetti.has(id)) {
            const o = { tipo: x.tipo, v: [] };
            oggetti.set(id, o);
            o.v =
                x.tipo === 'dizionario'
                    ? [...x.v.values()].map(([k, y]) => [scritto(k, true), this.mostra(y, oggetti)])
                    : x.v.map(y => this.mostra(y, oggetti));
        }
        return { id };
    }
    segna(riga, altro = {}) {
        if (this.passi.length >= this.massimo) {
            this.sospesa = true;
            throw new Sbaglio('troppi passi', riga);
        }
        const oggetti = new Map(),
            passo = {
                riga,
                cornici: this.pila.map(c => ({
                    nome: c.nome,
                    variabili: [...c.variabili]
                        .filter(([, x]) => typeof x !== 'function' && !(x instanceof Funzione))
                        .map(([n, x]) => [n, this.mostra(x, oggetti)])
                })),
                uscita: this.uscita,
                ...altro
            };
        if ('ritorno' in altro) passo.ritorno = this.mostra(altro.ritorno, oggetti);
        if (this.invariante?.riga === riga && !('ritorno' in altro)) passo.vale = this.proprieta();
        passo.oggetti = Object.fromEntries(oggetti);
        this.passi.push(passo);
    }
    /** La proprietà promessa: vera, falsa, o null finché qualche nome manca. */
    proprieta() {
        try {
            return vero(this.subito(this.invariante.e));
        } catch {
            return null;
        }
    }
    // ── Nomi ──
    legge(nome) {
        for (let c = this.cornice; c; c = c.funzione?.dove ?? null) {
            if (c.variabili.has(nome)) return c.variabili.get(nome);
            if (c.funzione?.suoi.has(nome)) throw new Sbaglio(`${nome} si legge prima di ricevere un valore`);
        }
        if (Object.hasOwn(INCLUSE, nome)) return INCLUSE[nome];
        throw new Sbaglio(`nome sconosciuto, ${nome}`);
    }
    *scrive(a, x) {
        if (a.op === 'nome') this.cornice.variabili.set(a.nome, x);
        else if (a.op === 'tupla') {
            const v = [...elementi(x)];
            if (v.length !== a.v.length) throw new Sbaglio(`${a.v.length} nomi per ${v.length} valori`);
            for (const [k, b] of a.v.entries()) yield* this.scrive(b, v[k]);
        } else {
            const o = yield* this.valuta(a.a),
                i = yield* this.valuta(a.i);
            if (o instanceof Oggetto && o.tipo === 'dizionario') o.v.set(comeChiave(i), [i, x]);
            else if (o instanceof Oggetto && o.tipo === 'lista') o.v[indice(o, i)] = x;
            else throw new Sbaglio(`${scritto(o, true)} resta com’è: i suoi posti si leggono soltanto`);
        }
    }
    // ── Espressioni ──
    /** Un'espressione calcolata in un colpo solo, senza ricordare passi. */
    subito(e) {
        const g = this.valuta(e);
        for (;;) {
            const { done, value } = g.next();
            if (done) return value;
        }
    }
    *tutte(v) {
        const via = [];
        for (const e of v) via.push(yield* this.valuta(e));
        return via;
    }
    *valuta(e) {
        switch (e.op) {
            case 'valore':
                return e.v;
            case 'nome':
                return this.legge(e.nome);
            case 'conto':
                return conto(e.segno, yield* this.valuta(e.a), yield* this.valuta(e.b));
            case 'meno': {
                const a = yield* this.valuta(e.a);
                return typeof a === 'number' ? -a : conto('-', 0n, a);
            }
            case 'not':
                return !vero(yield* this.valuta(e.a));
            case 'and':
            case 'or': {
                const a = yield* this.valuta(e.a);
                return vero(a) === (e.op === 'or') ? a : yield* this.valuta(e.b);
            }
            case 'scelta':
                return yield* this.valuta(vero(yield* this.valuta(e.se)) ? e.a : e.b);
            case 'confronto':
                return yield* this.confronti(e);
            case 'lista':
                return lista(yield* this.tutte(e.v));
            case 'tupla':
                return tupla(yield* this.tutte(e.v));
            case 'dizionario': {
                const d = dizionario();
                for (const [k, x] of e.v) {
                    const c = yield* this.valuta(k);
                    d.v.set(comeChiave(c), [c, yield* this.valuta(x)]);
                }
                return d;
            }
            case 'descritta':
                return yield* this.descritta(e);
            case 'posto':
                return this.preleva(yield* this.valuta(e.a), yield* this.valuta(e.i));
            case 'fetta':
                return yield* this.fetta(e);
            case 'metodo':
                return metodo(yield* this.valuta(e.a), e.nome);
        }
        return yield* this.chiama(yield* this.valuta(e.f), yield* this.tutte(e.v));
    }
    *confronti({ v, segni }) {
        let a = yield* this.valuta(v[0]);
        for (const [k, s] of segni.entries()) {
            const b = yield* this.valuta(v[k + 1]);
            if (!CONFRONTA[s](a, b)) return false;
            a = b;
        }
        return true;
    }
    *descritta({ e, x, dove, se }) {
        const via = [];
        for (const y of elementi(yield* this.valuta(dove))) {
            yield* this.scrive(x, y);
            if (!se || vero(yield* this.valuta(se))) via.push(yield* this.valuta(e));
        }
        return lista(via);
    }
    preleva(o, i) {
        if (o instanceof Oggetto && o.tipo === 'dizionario') {
            const x = o.v.get(comeChiave(i));
            if (!x) throw new Sbaglio(`la chiave ${scritto(i, true)} manca`);
            return x[1];
        }
        const k = indice(o, i);
        return eTesto(o) ? [...o][k] : o.tipo === 'intervallo' ? o.da + BigInt(k) * o.passo : o.v[k];
    }
    *fetta({ a, da, fino }) {
        const o = yield* this.valuta(a),
            n = lunghezza(o),
            estremo = (x, altrimenti) => (x === null ? altrimenti : Number(x) < 0 ? Number(x) + n : Number(x)),
            i = estremo(da && (yield* this.valuta(da)), 0),
            j = estremo(fino && (yield* this.valuta(fino)), n),
            v = [...elementi(o)].slice(Math.max(0, i), Math.max(0, j));
        return eTesto(o) ? v.join('') : new Oggetto(o.tipo, v);
    }
    *chiama(f, v) {
        if (typeof f === 'function') return f(...v);
        if (!(f instanceof Funzione)) throw new Sbaglio(`${scritto(f, true)} non è una funzione`);
        if (v.length !== f.parametri.length)
            throw new Sbaglio(`${f.nome} vuole ${f.parametri.length} argomenti, ne riceve ${v.length}`);
        if (this.pila.length > 60) throw new Sbaglio('troppe chiamate aperte una dentro l’altra');
        this.pila.push({ nome: f.nome, variabili: new Map(f.parametri.map((n, k) => [n, v[k]])), funzione: f });
        const { ritorno = null, riga } = (yield* this.blocco(f.corpo)) ?? {};
        this.segna(riga ?? f.corpo.at(-1).riga, { ritorno });
        this.pila.pop();
        return ritorno;
    }
    // ── Istruzioni ──
    /** Esegue un blocco. Restituisce niente, oppure il modo in cui se ne esce: `esci`, `prossimo`, un ritorno. */
    *blocco(istruzioni) {
        for (const s of istruzioni) {
            const via = yield* this.agisce(s);
            if (via) return via;
        }
    }
    /** Prima di ogni riga: si ricorda lo stato e si conta la visita. */
    *arriva(riga) {
        this.dove = riga;
        this.segna(riga);
        this.conta[riga] = (this.conta[riga] ?? 0) + 1;
        yield;
    }
    *agisce(s) {
        if (s.fa === 'finche' || s.fa === 'percorre') return yield* this.ciclo(s);
        yield* this.arriva(s.riga);
        switch (s.fa) {
            case 'assegna':
                yield* this.scrive(s.a, yield* this.valuta(s.e));
                return;
            case 'aggiorna':
                return yield* this.aggiorna(s);
            case 'calcola':
                yield* this.valuta(s.e);
                return;
            case 'sceglie':
                return yield* this.blocco(vero(yield* this.valuta(s.se)) ? s.corpo : s.altrimenti);
            case 'definisce':
                this.cornice.variabili.set(s.nome, new Funzione(s, this.cornice));
                return;
            case 'ritorna':
                if (this.pila.length === 1) throw new Sbaglio('return fuori da una funzione');
                return { ritorno: s.e ? yield* this.valuta(s.e) : null, riga: s.riga };
            case 'garantisce':
                if (!vero(yield* this.valuta(s.e))) throw new Sbaglio('la condizione promessa da assert è falsa');
                return;
        }
        return s.fa === 'nulla' ? undefined : { fa: s.fa };
    }
    /** `a += x`: una lista si allunga sul posto, e tutti i nomi che la guardano se ne accorgono. */
    *aggiorna({ a, segno, e }) {
        const prima = yield* this.valuta(a),
            x = yield* this.valuta(e);
        if (segno === '+' && prima instanceof Oggetto && prima.tipo === 'lista') prima.v.push(...elementi(x));
        else yield* this.scrive(a, conto(segno, prima, x));
    }
    *ciclo(s) {
        const giri = s.fa === 'percorre' ? null : true;
        let fila = null;
        for (;;) {
            yield* this.arriva(s.riga);
            if (giri) {
                if (!vero(yield* this.valuta(s.se))) return;
            } else {
                fila ??= elementi(yield* this.valuta(s.dove));
                const { done, value } = fila.next();
                if (done) return;
                yield* this.scrive(s.x, value);
            }
            const via = yield* this.blocco(s.corpo);
            if (via?.fa === 'esci') return;
            if (via && via.fa !== 'prossimo') return via;
        }
    }
}
/** Esegue `codice` (un testo, o un elenco di righe). Restituisce i passi, le righe, quante volte ciascuna ha agito e, se il
 * programma si è fermato per uno sbaglio, `guasto` con la riga e il motivo. `invariante` è `{ riga, testo }`. */
export function eseguiPassi(codice, { massimo = 600, invariante = null, valori = {} } = {}) {
    const testo = Array.isArray(codice) ? codice.join('\n') : codice,
        albero = leggiProgramma(testo),
        E = new Esecuzione({ massimo, invariante, valori });
    E.pila[0].variabili.set('print', (...v) => ((E.uscita += v.map(x => scritto(x)).join(' ') + '\n'), null));
    let guasto = null;
    try {
        const g = E.blocco(albero);
        while (!g.next().done);
        E.segna(null);
    } catch (e) {
        if (!(e instanceof Sbaglio)) throw e;
        if (!E.sospesa) {
            guasto = { riga: e.riga ?? E.dove, motivo: e.message };
            E.massimo++;
            E.segna(guasto.riga, { guasto: true });
        }
    }
    return { righe: testo.split('\n'), passi: E.passi, conta: E.conta, guasto, sospesa: E.sospesa, uscita: E.uscita };
}
