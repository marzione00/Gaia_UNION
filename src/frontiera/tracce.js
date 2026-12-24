/** Le tracce della ricorsione (3.2.0): una funzione ricorsiva eseguita una mossa alla volta, con la pila delle chiamate e
 * l'albero che ne nasce. Ogni algoritmo porta il proprio codice in Python e in C++, con le righe che corrispondono alle
 * mosse. Funzioni pure: il laboratorio disegna soltanto ciò che trova qui. */

class Traccia {
    constructor() {
        this.nodi = [];
        this.mosse = [];
        this.pila = [];
    }
    foto(tipo, riga, testo) {
        this.mosse.push({ tipo, riga, testo, pila: this.pila.slice(), nodo: this.pila.at(-1) ?? null });
    }
    chiama(etichetta, riga, testo = '') {
        const id = this.nodi.length,
            padre = this.pila.at(-1) ?? null;
        if (id >= 400) throw Error('Troppe chiamate');
        this.nodi.push({
            id,
            padre,
            etichetta,
            valore: null,
            profondita: this.pila.length,
            nato: this.mosse.length,
            chiuso: null
        });
        this.pila.push(id);
        this.foto('chiama', riga, testo || `Si apre ${etichetta}.`);
        return id;
    }
    nota(riga, testo) {
        this.foto('lavora', riga, testo);
    }
    ritorna(valore, riga, testo = '') {
        const n = this.nodi[this.pila.at(-1)];
        n.valore = String(valore);
        this.foto('ritorna', riga, testo || `${n.etichetta} restituisce ${n.valore}.`);
        n.chiuso = this.mosse.length;
        this.pila.pop();
        return valore;
    }
}
const lista = a => '[' + a.join(', ') + ']';

export const ALGORITMI = {
    fattoriale: {
        nome: 'Fattoriale',
        parametri: [{ k: 'n', min: 0, max: 8, v: 4 }],
        codice: {
            python: ['def fatt(n):', '    if n == 0:', '        return 1', '    r = fatt(n - 1)', '    return n * r'],
            cpp: [
                'long fatt(int n) {',
                '    if (n == 0)',
                '        return 1;',
                '    long r = fatt(n - 1);',
                '    return n * r;',
                '}'
            ]
        },
        esegui(T, { n }) {
            const f = n => {
                T.chiama(`fatt(${n})`, 0);
                if (n === 0) return T.ritorna(1, 2, 'Caso base: fatt(0) vale 1.');
                T.nota(3, `Per calcolare fatt(${n}) serve fatt(${n - 1}).`);
                const r = f(n - 1);
                return T.ritorna(n * r, 4, `fatt(${n}) = ${n} · ${r} = ${n * r}.`);
            };
            return f(n);
        }
    },
    fibonacci: {
        nome: 'Fibonacci',
        parametri: [{ k: 'n', min: 0, max: 7, v: 4 }],
        codice: {
            python: [
                'def fib(n):',
                '    if n < 2:',
                '        return n',
                '    a = fib(n - 1)',
                '    b = fib(n - 2)',
                '    return a + b'
            ],
            cpp: [
                'long fib(int n) {',
                '    if (n < 2)',
                '        return n;',
                '    long a = fib(n - 1);',
                '    long b = fib(n - 2);',
                '    return a + b;',
                '}'
            ]
        },
        esegui(T, { n }) {
            const f = n => {
                T.chiama(`fib(${n})`, 0);
                if (n < 2) return T.ritorna(n, 2, `Caso base: fib(${n}) vale ${n}.`);
                T.nota(3, `fib(${n}) chiede prima fib(${n - 1}).`);
                const a = f(n - 1);
                T.nota(4, `Poi fib(${n}) chiede fib(${n - 2}).`);
                const b = f(n - 2);
                return T.ritorna(a + b, 5, `fib(${n}) = ${a} + ${b} = ${a + b}.`);
            };
            return f(n);
        }
    },
    potenza: {
        nome: 'Potenza veloce',
        parametri: [
            { k: 'b', min: 2, max: 5, v: 2 },
            { k: 'e', min: 0, max: 20, v: 13 }
        ],
        codice: {
            python: [
                'def pot(b, e):',
                '    if e == 0:',
                '        return 1',
                '    m = pot(b, e // 2)',
                '    if e % 2 == 0:',
                '        return m * m',
                '    return b * m * m'
            ],
            cpp: [
                'long pot(long b, int e) {',
                '    if (e == 0)',
                '        return 1;',
                '    long m = pot(b, e / 2);',
                '    if (e % 2 == 0)',
                '        return m * m;',
                '    return b * m * m;',
                '}'
            ]
        },
        esegui(T, { b, e }) {
            const f = e => {
                T.chiama(`pot(${b}, ${e})`, 0);
                if (e === 0) return T.ritorna(1, 2, 'Caso base: ogni numero elevato a 0 vale 1.');
                T.nota(3, `L’esponente si dimezza: da ${e} a ${Math.floor(e / 2)}.`);
                const m = f(Math.floor(e / 2));
                return e % 2
                    ? T.ritorna(b * m * m, 6, `Esponente dispari: ${b} · ${m} · ${m} = ${b * m * m}.`)
                    : T.ritorna(m * m, 5, `Esponente pari: ${m} · ${m} = ${m * m}.`);
            };
            return f(e);
        }
    },
    mcd: {
        nome: 'Massimo comun divisore',
        parametri: [
            { k: 'a', min: 1, max: 999, v: 252 },
            { k: 'b', min: 0, max: 999, v: 198 }
        ],
        codice: {
            python: ['def mcd(a, b):', '    if b == 0:', '        return a', '    return mcd(b, a % b)'],
            cpp: ['int mcd(int a, int b) {', '    if (b == 0)', '        return a;', '    return mcd(b, a % b);', '}']
        },
        esegui(T, { a, b }) {
            const f = (a, b) => {
                T.chiama(`mcd(${a}, ${b})`, 0);
                if (!b) return T.ritorna(a, 2, `Il secondo numero è 0: il massimo comun divisore è ${a}.`);
                T.nota(3, `${a} diviso ${b} dà resto ${a % b}.`);
                const r = f(b, a % b);
                return T.ritorna(r, 3, `Il risultato passa invariato: ${r}.`);
            };
            return f(a, b);
        }
    },
    hanoi: {
        nome: 'Torri di Hanoi',
        parametri: [{ k: 'n', min: 1, max: 4, v: 3 }],
        codice: {
            python: [
                'def hanoi(n, da, a, via):',
                '    if n == 0:',
                '        return',
                '    hanoi(n - 1, da, via, a)',
                '    print(da, "->", a)',
                '    hanoi(n - 1, via, a, da)'
            ],
            cpp: [
                'void hanoi(int n, char da, char a, char via) {',
                '    if (n == 0)',
                '        return;',
                '    hanoi(n - 1, da, via, a);',
                '    cout << da << " -> " << a << endl;',
                '    hanoi(n - 1, via, a, da);',
                '}'
            ]
        },
        esegui(T, { n }) {
            let mosse = 0;
            const f = (n, da, a, via) => {
                T.chiama(`h(${n}, ${da}, ${a})`, 0);
                if (!n) return T.ritorna('·', 2, 'Nessun disco da spostare.');
                T.nota(
                    3,
                    n === 1
                        ? 'Sopra il disco 1 la torre è vuota.'
                        : n === 2
                          ? `Il disco sopra va in ${via}, per liberare quello sotto.`
                          : `I ${n - 1} dischi sopra vanno in ${via}, per liberare quello sotto.`
                );
                f(n - 1, da, via, a);
                mosse++;
                T.nota(4, `Mossa ${mosse}: il disco ${n} va da ${da} verso ${a}.`);
                T.nota(
                    5,
                    n === 1
                        ? 'Nessun altro disco da rimettere sopra.'
                        : n === 2
                          ? `Il disco in ${via} torna sopra, in ${a}.`
                          : `I ${n - 1} dischi in ${via} tornano sopra, in ${a}.`
                );
                f(n - 1, via, a, da);
                return T.ritorna('fatto', 5, `h(${n}, ${da}, ${a}) è finita.`);
            };
            f(n, 'A', 'C', 'B');
            return mosse;
        }
    },
    ricerca: {
        nome: 'Ricerca binaria',
        parametri: [{ k: 'x', min: 1, max: 60, v: 37 }],
        dati: [3, 8, 12, 19, 23, 31, 37, 42, 48, 55, 59],
        codice: {
            python: [
                'def cerca(v, x, i, j):',
                '    if i > j:',
                '        return -1',
                '    m = (i + j) // 2',
                '    if v[m] == x:',
                '        return m',
                '    if v[m] < x:',
                '        return cerca(v, x, m + 1, j)',
                '    return cerca(v, x, i, m - 1)'
            ],
            cpp: [
                'int cerca(const vector<int>& v, int x, int i, int j) {',
                '    if (i > j)',
                '        return -1;',
                '    int m = (i + j) / 2;',
                '    if (v[m] == x)',
                '        return m;',
                '    if (v[m] < x)',
                '        return cerca(v, x, m + 1, j);',
                '    return cerca(v, x, i, m - 1);',
                '}'
            ]
        },
        esegui(T, { x }) {
            const v = ALGORITMI.ricerca.dati,
                f = (i, j) => {
                    T.chiama(`cerca(${i}, ${j})`, 0);
                    if (i > j) return T.ritorna(-1, 2, `L’intervallo è vuoto: ${x} manca.`);
                    const m = Math.floor((i + j) / 2);
                    T.nota(3, `Si guarda a metà: v[${m}] = ${v[m]}.`);
                    if (v[m] === x) return T.ritorna(m, 5, `Trovato: ${x} sta in posizione ${m}.`);
                    const destra = v[m] < x;
                    T.nota(
                        destra ? 7 : 8,
                        destra
                            ? `${v[m]} è minore di ${x}: si continua a destra.`
                            : `${v[m]} è maggiore di ${x}: si continua a sinistra.`
                    );
                    const r = destra ? f(m + 1, j) : f(i, m - 1);
                    return T.ritorna(r, destra ? 7 : 8, `Il risultato passa invariato: ${r}.`);
                };
            return f(0, v.length - 1);
        }
    },
    fusione: {
        nome: 'Ordinamento per fusione',
        parametri: [{ k: 'n', min: 2, max: 8, v: 6 }],
        dati: [38, 27, 43, 3, 9, 82, 10, 5],
        codice: {
            python: [
                'def ordina(v):',
                '    if len(v) <= 1:',
                '        return v',
                '    m = len(v) // 2',
                '    s = ordina(v[:m])',
                '    d = ordina(v[m:])',
                '    return fondi(s, d)'
            ],
            cpp: [
                'vector<int> ordina(vector<int> v) {',
                '    if (v.size() <= 1)',
                '        return v;',
                '    int m = v.size() / 2;',
                '    auto s = ordina({v.begin(), v.begin() + m});',
                '    auto d = ordina({v.begin() + m, v.end()});',
                '    return fondi(s, d);',
                '}'
            ]
        },
        esegui(T, { n }) {
            const f = v => {
                T.chiama(lista(v), 0, `Si ordina ${lista(v)}.`);
                if (v.length <= 1) return (T.ritorna(lista(v), 2, 'Un solo elemento è già in ordine.'), v);
                const m = v.length >> 1;
                T.nota(4, `Prima la metà sinistra, ${lista(v.slice(0, m))}.`);
                const s = f(v.slice(0, m));
                T.nota(5, `Poi la metà destra, ${lista(v.slice(m))}.`);
                const d = f(v.slice(m)),
                    o = [];
                let i = 0,
                    j = 0;
                while (i < s.length || j < d.length)
                    o.push(j >= d.length || (i < s.length && s[i] <= d[j]) ? s[i++] : d[j++]);
                T.ritorna(lista(o), 6, `Si fondono ${lista(s)} e ${lista(d)}: ${lista(o)}.`);
                return o;
            };
            return f(ALGORITMI.fusione.dati.slice(0, n));
        }
    }
};
/** Esegue l'algoritmo e restituisce l'albero delle chiamate, le mosse e i conti che servono a confrontarne il costo. */
export function traccia(id, valori = {}) {
    const A = ALGORITMI[id];
    if (!A) throw Error('Algoritmo sconosciuto: ' + id);
    const v = Object.fromEntries(
        A.parametri.map(p => {
            const x = Number(valori[p.k] ?? p.v);
            if (!Number.isInteger(x) || x < p.min || x > p.max)
                throw Error(`Valore fuori intervallo per ${p.k}: da ${p.min} a ${p.max}`);
            return [p.k, x];
        })
    );
    const T = new Traccia(),
        risultato = A.esegui(T, v);
    return {
        id,
        valori: v,
        risultato,
        nodi: T.nodi,
        mosse: T.mosse,
        chiamate: T.nodi.length,
        profondita: Math.max(...T.nodi.map(n => n.profondita)) + 1,
        distinte: new Set(T.nodi.map(n => n.etichetta)).size
    };
}
/** La posizione dei nodi: i figli in ordine, il padre a metà fra il primo e l'ultimo. Unità: una foglia, un livello. */
export function disponi(nodi) {
    const figli = nodi.map(() => []);
    for (const n of nodi) if (n.padre !== null) figli[n.padre].push(n.id);
    const x = new Array(nodi.length);
    let foglie = 0;
    const vai = i => {
        if (!figli[i].length) x[i] = foglie++;
        else {
            figli[i].forEach(vai);
            x[i] = (x[figli[i][0]] + x[figli[i].at(-1)]) / 2;
        }
    };
    if (nodi.length) vai(0);
    return {
        x,
        larghezza: Math.max(1, foglie),
        altezza: nodi.length ? Math.max(...nodi.map(n => n.profondita)) + 1 : 0,
        figli
    };
}
