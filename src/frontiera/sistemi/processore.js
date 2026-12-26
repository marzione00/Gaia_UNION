/** Un processore x86-64 ridotto (3.9.0): legge un programma in sintassi Intel e lo esegue un'istruzione alla volta, con
 * registri, segnalatori, memoria e pila. I registri sono BigInt di 64 bit senza segno. I codici macchina mancano: ogni
 * istruzione occupa quattro byte, mentre in un processore vero la lunghezza varia da uno a quindici. */

export const REGISTRI = 'rax rbx rcx rdx rsi rdi rbp rsp r8 r9 r10 r11 r12 r13 r14 r15'.split(' ');
export const INIZIO_CODICE = 0x401000n,
    INIZIO_DATI = 0x404000n,
    CIMA_PILA = 0x7ffff000n;

/** Ogni nome di registro con il registro intero che lo contiene e quanti byte ne vede. */
const NOMI = Object.fromEntries(
    REGISTRI.flatMap(r => {
        const x = r.slice(1),
            nuovo = /^r\d/.test(r),
            corti = nuovo ? [r + 'd', r + 'w', r + 'b'] : ['e' + x, x, x.endsWith('x') ? x[0] + 'l' : x + 'l'];
        return [[r, { r, byte: 8 }], ...corti.map((n, k) => [n, { r, byte: [4, 2, 1][k] }])];
    })
);
const MISURE = { qword: 8, dword: 4, word: 2, byte: 1 },
    DATI = { '.quad': 8, '.long': 4, '.word': 2, '.byte': 1 };
export const taglia = (v, byte) => BigInt.asUintN(8 * byte, v);
export const conSegno = (v, byte = 8) => BigInt.asIntN(8 * byte, v);

/** Le condizioni dei salti, dai segnalatori: `l` e `g` leggono i numeri con il segno, `b` e `a` senza. */
export const CONDIZIONI = {
    e: f => f.ZF,
    ne: f => !f.ZF,
    l: f => f.SF !== f.OF,
    ge: f => f.SF === f.OF,
    le: f => f.ZF || f.SF !== f.OF,
    g: f => !f.ZF && f.SF === f.OF,
    b: f => f.CF,
    ae: f => !f.CF,
    be: f => f.CF || f.ZF,
    a: f => !f.CF && !f.ZF,
    s: f => f.SF,
    ns: f => !f.SF
};
const SINONIMI = { z: 'e', nz: 'ne', nge: 'l', nl: 'ge', ng: 'le', nle: 'g', c: 'b', nae: 'b', nb: 'ae', nc: 'ae' },
    condizione = c => (CONDIZIONI[c] ? c : SINONIMI[c]);

const DUE = 'mov movzx movsx lea add sub imul and or xor cmp test shl sal shr sar'.split(' '),
    UNO = 'inc dec neg not push pop call jmp mul div idiv'.split(' '),
    ZERO = 'ret nop cqo syscall leave'.split(' ');

class Sbaglio extends Error {}
const intero = s => {
    const m = s.replace(/_/g, '').match(/^([+-]?)(0x[0-9a-f]+|0b[01]+|\d+)$/i);
    if (m) return (m[1] === '-' ? -1n : 1n) * BigInt(m[2]);
    const c = s.match(/^'(.)'$/u);
    return c ? BigInt(c[1].codePointAt(0)) : null;
};
/** Un operando: registro, numero, memoria o etichetta. */
function operando(testo, simboli) {
    const s = testo.trim(),
        basso = s.toLowerCase(),
        numero = intero(s);
    if (NOMI[basso]) return { tipo: 'registro', nome: basso, ...NOMI[basso] };
    if (numero !== null) return { tipo: 'numero', valore: numero };
    const m = s.match(/^(?:(qword|dword|word|byte)\s+(?:ptr\s+)?)?(\w+)?\[([^\]]+)\]$/i);
    if (m) {
        const o = {
            tipo: 'memoria',
            byte: MISURE[m[1]?.toLowerCase()],
            base: null,
            indice: null,
            scala: 1,
            scarto: 0n
        };
        const pezzi = [m[2], ...m[3].replace(/-/g, '+-').split('+')].map(x => x?.trim()).filter(Boolean);
        for (const p of pezzi) {
            const [a, b] = p.split('*').map(x => x.trim()),
                n = intero(p.replace(/\s/g, ''));
            if (p.toLowerCase() === 'rip') continue;
            if (b !== undefined) {
                const [r, k] = NOMI[a] ? [a, b] : [b, a];
                if (!NOMI[r] || !['1', '2', '4', '8'].includes(k)) throw new Sbaglio(`indirizzo da rivedere, ${s}`);
                Object.assign(o, { indice: NOMI[r].r, scala: Number(k) });
            } else if (NOMI[p.toLowerCase()]) {
                if (o.base) o.indice = NOMI[p.toLowerCase()].r;
                else o.base = NOMI[p.toLowerCase()].r;
            } else if (n !== null) o.scarto += n;
            else if (simboli[p] !== undefined) {
                o.scarto += simboli[p];
                o.simbolo = p;
            } else throw new Sbaglio(`nome sconosciuto, ${p}`);
        }
        return o;
    }
    if (simboli[s] !== undefined) return { tipo: 'etichetta', nome: s, valore: simboli[s] };
    throw new Sbaglio(`operando sconosciuto, ${s}`);
}
/** Divide gli operandi alle virgole, lasciando intere le parentesi quadre e i caratteri fra apici. */
const separa = s => s.match(/(?:'.'|\[[^\]]*\]|[^,[])+/gu)?.map(x => x.trim()) || [];

/** Legge il programma. Restituisce le istruzioni, ciascuna con la riga del testo da cui viene, e i dati iniziali. */
export function assembla(testo) {
    const righe = Array.isArray(testo) ? testo : testo.split('\n'),
        simboli = {},
        memoria = [],
        istruzioni = [];
    let dove = INIZIO_DATI,
        inDati = false;
    const pronte = righe.map(r => r.replace(/("[^"]*"|'.')|[#;].*$/gu, (_, stringa) => stringa || '').trim());
    const sbaglia = (riga, e) => {
        throw new Sbaglio(`riga ${riga + 1}, ${e.message || e}`);
    };
    // primo giro: dove finiscono etichette e dati
    pronte.forEach((r, riga) => {
        const e = r.match(/^([A-Za-z_.]\w*)\s*:\s*(.*)$/u);
        if (/^\.(data|text)\b/.test(r)) return void (inDati = r.startsWith('.data'));
        if (/^\.(globl|global|intel_syntax|section)\b/.test(r)) return;
        const corpo = e ? e[2] : r;
        if (e) simboli[e[1]] = inDati ? dove : INIZIO_CODICE + 4n * BigInt(istruzioni.length);
        if (!corpo) return;
        const [nome, resto = ''] = [corpo.split(/\s/)[0].toLowerCase(), corpo.replace(/^\S+\s*/, '')];
        if (DATI[nome]) {
            for (const v of separa(resto)) {
                const n = intero(v);
                if (n === null) sbaglia(riga, `dato da rivedere, ${v}`);
                memoria.push({ dove, valore: n, byte: DATI[nome] });
                dove += BigInt(DATI[nome]);
            }
        } else if (nome === '.asciz' || nome === '.ascii') {
            const lettere = new TextEncoder().encode(JSON.parse(resto));
            for (const b of nome === '.asciz' ? [...lettere, 0] : lettere)
                memoria.push({ dove: dove++, valore: BigInt(b), byte: 1 });
        } else istruzioni.push({ riga, nome, resto, testo: corpo });
    });
    // secondo giro: gli operandi, ora che ogni nome ha un indirizzo
    for (const i of istruzioni)
        try {
            Object.assign(
                i,
                controlla(
                    i,
                    separa(i.resto).map(o => operando(o, simboli))
                )
            );
        } catch (e) {
            sbaglia(i.riga, e);
        }
    return { righe, istruzioni, memoria, simboli };
}
/** Il numero e la misura degli operandi. */
function controlla({ nome, testo }, op) {
    const salto = nome.match(/^j(\w+)$/),
        cc = condizione(salto?.[1] ?? nome.match(/^(?:cmov|set)(\w+)$/)?.[1]);
    const atteso = salto && nome !== 'jmp' ? 1 : nome.startsWith('cmov') ? 2 : nome.startsWith('set') ? 1 : null;
    const quanti = atteso ?? (DUE.includes(nome) ? 2 : UNO.includes(nome) ? 1 : ZERO.includes(nome) ? 0 : null);
    if (quanti === null || (atteso && !cc)) throw new Sbaglio(`istruzione sconosciuta, ${nome}`);
    if (op.length !== quanti && !(nome === 'imul' && op.length === 1))
        throw new Sbaglio(`operandi da rivedere, ${testo}`);
    if (nome === 'lea' && op[1].tipo === 'etichetta')
        op[1] = { tipo: 'memoria', base: null, indice: null, scala: 1, scarto: op[1].valore, simbolo: op[1].nome };
    if (!salto && nome !== 'call' && op.some(o => o.tipo === 'etichetta'))
        throw new Sbaglio('un nome da solo, scrivi [nome] per il valore e lea per l’indirizzo');
    if (op.filter(o => o.tipo === 'memoria').length > 1) throw new Sbaglio('due indirizzi di memoria insieme');
    if (quanti && op[0].tipo === 'numero' && nome !== 'push') throw new Sbaglio('la destinazione è un numero');
    const misura = op.find(o => o.tipo === 'registro')?.byte ?? op.find(o => o.byte)?.byte;
    for (const o of op)
        if (o.tipo === 'memoria' && !o.byte)
            o.byte = nome.startsWith('movz') || nome.startsWith('movs') ? null : misura;
    if (op.some(o => o.tipo === 'memoria' && !o.byte) && !['lea', 'call', 'jmp', 'push', 'pop'].includes(nome))
        throw new Sbaglio(`misura mancante, scrivi QWORD PTR o BYTE PTR davanti a [ ]`);
    return { operandi: op, cc };
}

/** Lo stato della macchina e le sue mosse. */
export class Macchina {
    constructor(programma, registri = {}) {
        this.p = programma;
        this.r = Object.fromEntries(REGISTRI.map(n => [n, taglia(BigInt(registri[n] ?? 0), 8)]));
        this.r.rsp = CIMA_PILA;
        this.f = { ZF: false, SF: false, CF: false, OF: false };
        this.m = new Map();
        this.uscita = '';
        this.i = 0;
        this.profondita = 0;
        this.finito = !programma.istruzioni.length;
        this.scritti = [];
        for (const { dove, valore, byte } of programma.memoria) this.scrivi(dove, valore, byte);
        this.scritti = [];
    }
    leggi(dove, byte) {
        let v = 0n;
        for (let k = byte - 1; k >= 0; k--) v = (v << 8n) | BigInt(this.m.get(dove + BigInt(k)) ?? 0);
        return v;
    }
    scrivi(dove, valore, byte) {
        let v = taglia(valore, byte);
        for (let k = 0; k < byte; k++, v >>= 8n) this.m.set(dove + BigInt(k), Number(v & 255n));
        this.scritti.push({ dove, byte });
    }
    indirizzo(o) {
        return taglia(
            (o.base ? this.r[o.base] : 0n) + (o.indice ? this.r[o.indice] * BigInt(o.scala) : 0n) + o.scarto,
            8
        );
    }
    valore(o, byte = 8) {
        if (o.tipo === 'registro') return taglia(this.r[o.r], o.byte);
        if (o.tipo === 'memoria') return this.leggi(this.indirizzo(o), o.byte || byte);
        return taglia(o.valore, byte);
    }
    metti(o, v) {
        if (o.tipo === 'memoria') return this.scrivi(this.indirizzo(o), v, o.byte || 8);
        // scrivere metà registro azzera l'altra metà; scriverne un pezzo più corto lascia il resto com'era
        const { r, byte } = o;
        this.r[r] = byte >= 4 ? taglia(v, byte) : (this.r[r] & ~((1n << BigInt(8 * byte)) - 1n)) | taglia(v, byte);
    }
    segna(v, byte, altri = {}) {
        this.f = { ...this.f, ZF: taglia(v, byte) === 0n, SF: conSegno(v, byte) < 0n, ...altri };
    }
    spingi(v) {
        this.r.rsp -= 8n;
        this.scrivi(this.r.rsp, v, 8);
    }
    togli() {
        const v = this.leggi(this.r.rsp, 8);
        this.r.rsp += 8n;
        return v;
    }
    /** Esegue un'istruzione e restituisce ciò che serve a raccontarla. */
    passo() {
        const ist = this.p.istruzioni[this.i],
            prima = { ...this.r };
        this.scritti = [];
        const racconto = this.esegui(ist, ist.operandi) || {};
        if (racconto.salta === undefined) this.i++;
        else this.i = racconto.salta;
        if (this.i >= this.p.istruzioni.length || this.i < 0) this.finito = true;
        return { ist, cambiati: REGISTRI.filter(n => prima[n] !== this.r[n]), scritti: this.scritti, ...racconto };
    }
    vai(o) {
        const v = o.tipo === 'etichetta' ? o.valore : this.valore(o);
        return Number((v - INIZIO_CODICE) / 4n);
    }
    esegui({ nome, cc }, [a, b]) {
        const byte = a?.byte || b?.byte || 8,
            { r } = this;
        if (cc && nome[0] === 'j') {
            const preso = CONDIZIONI[cc](this.f);
            return { preso, ...(preso && { salta: this.vai(a) }) };
        }
        if (cc && nome.startsWith('set')) return this.metti(a, CONDIZIONI[cc](this.f) ? 1n : 0n);
        if (cc) {
            const preso = CONDIZIONI[cc](this.f);
            if (preso) this.metti(a, this.valore(b, byte));
            return { preso };
        }
        if (CONTI[nome]) return this.conto(nome, a, b, byte);
        switch (nome) {
            case 'mov':
                return this.metti(a, this.valore(b, byte));
            case 'movzx':
                return this.metti(a, this.valore(b, b.byte));
            case 'movsx':
                return this.metti(a, conSegno(this.valore(b, b.byte), b.byte));
            case 'lea':
                return this.metti(a, this.indirizzo(b));
            case 'not':
                return this.metti(a, ~this.valore(a, byte));
            case 'push':
                return this.spingi(this.valore(a));
            case 'pop':
                return this.metti(a, this.togli());
            case 'leave':
                r.rsp = r.rbp;
                r.rbp = this.togli();
                return;
            case 'jmp':
                return { salta: this.vai(a) };
            case 'call':
                this.spingi(INIZIO_CODICE + 4n * BigInt(this.i + 1));
                this.profondita++;
                return { salta: this.vai(a) };
            case 'ret':
                if (!this.profondita) return { salta: -1 };
                this.profondita--;
                return { salta: Number((this.togli() - INIZIO_CODICE) / 4n) };
            case 'cqo':
                r.rdx = conSegno(r.rax) < 0n ? taglia(-1n, 8) : 0n;
                return;
            case 'mul': {
                const p = r.rax * this.valore(a);
                r.rax = taglia(p, 8);
                r.rdx = p >> 64n;
                this.f = { ...this.f, CF: r.rdx !== 0n, OF: r.rdx !== 0n };
                return;
            }
            case 'div':
            case 'idiv':
                return this.dividi(nome === 'idiv', this.valore(a));
            case 'syscall':
                return this.sistema();
            case 'nop':
                return;
            default:
                throw new Sbaglio(`istruzione sconosciuta, ${nome}`);
        }
    }
    dividi(segno, d) {
        const { r } = this,
            n = (r.rdx << 64n) | r.rax,
            [N, D] = segno ? [BigInt.asIntN(128, n), conSegno(d)] : [n, d];
        if (D === 0n) throw new Sbaglio('divisione per zero');
        r.rax = taglia(N / D, 8);
        r.rdx = taglia(N % D, 8);
    }
    conto(nome, a, b, byte) {
        const x = this.valore(a, byte),
            y = b ? this.valore(b, byte) : null,
            { v, tieni = true, segna = true, ...f } = CONTI[nome](x, y, byte);
        if (segna) this.segna(v, byte, f);
        if (tieni) this.metti(a, v);
    }
    /** Le due richieste al sistema che bastano per cominciare: scrivere e finire. */
    sistema() {
        const { rax, rsi, rdx } = this.r;
        if (rax === 1n) {
            const byte = Array.from({ length: Number(rdx) }, (_, k) => Number(this.leggi(rsi + BigInt(k), 1)));
            this.uscita += new TextDecoder().decode(Uint8Array.from(byte));
            this.r.rax = rdx;
            return { servizio: 'scrivi' };
        }
        if (rax === 60n) return { servizio: 'esci', salta: -1 };
        throw new Sbaglio(`servizio sconosciuto, rax vale ${rax}`);
    }
}
const piu = (x, y, byte) => {
        const v = x + y,
            s = conSegno(v, byte);
        return { v, CF: v >> BigInt(8 * byte) !== 0n, OF: s !== conSegno(x, byte) + conSegno(y, byte) };
    },
    meno = (x, y, byte) => ({
        v: x - y,
        CF: x < y,
        OF: conSegno(x - y, byte) !== conSegno(x, byte) - conSegno(y, byte)
    }),
    LOGICO = { CF: false, OF: false },
    alto = (x, byte) => (x >> BigInt(8 * byte - 1)) & 1n,
    quanti = (y, byte) => y & (byte === 8 ? 63n : 31n);
/** I conti dell'unità aritmetica: il risultato e i due segnalatori di errore. */
const CONTI = {
    add: piu,
    sub: meno,
    cmp: (x, y, byte) => ({ ...meno(x, y, byte), tieni: false }),
    test: (x, y) => ({ v: x & y, ...LOGICO, tieni: false }),
    and: (x, y) => ({ v: x & y, ...LOGICO }),
    or: (x, y) => ({ v: x | y, ...LOGICO }),
    xor: (x, y) => ({ v: x ^ y, ...LOGICO }),
    inc: (x, _, byte) => ({ v: x + 1n, OF: conSegno(x + 1n, byte) < conSegno(x, byte) }),
    dec: (x, _, byte) => ({ v: x - 1n, OF: conSegno(x - 1n, byte) > conSegno(x, byte) }),
    neg: (x, _, byte) => ({ v: -x, CF: x !== 0n, OF: x !== 0n && taglia(-x, byte) === x }),
    imul(x, y, byte) {
        const p = conSegno(x, byte) * conSegno(y, byte),
            troppo = conSegno(p, byte) !== p;
        return { v: p, CF: troppo, OF: troppo };
    },
    // OF ha un significato soltanto per lo scorrimento di un posto: dice se il segno è cambiato
    shl(x, y, byte) {
        const k = quanti(y, byte);
        if (!k) return { v: x, segna: false };
        const CF = alto(x << (k - 1n), byte) === 1n;
        return { v: x << k, CF, OF: (alto(x << k, byte) === 1n) !== CF };
    },
    shr(x, y, byte) {
        const k = quanti(y, byte);
        return k ? { v: x >> k, CF: (x >> (k - 1n)) % 2n === 1n, OF: alto(x, byte) === 1n } : { v: x, segna: false };
    },
    sar(x, y, byte) {
        const k = quanti(y, byte),
            s = conSegno(x, byte);
        return k ? { v: s >> k, CF: ((s >> (k - 1n)) & 1n) === 1n, OF: false } : { v: x, segna: false };
    }
};
CONTI.sal = CONTI.shl;

/** Esegue un programma e restituisce i suoi passi: lo stato prima della prima istruzione, poi dopo ciascuna. */
export function esegui(testo, { registri = {}, massimo = 400 } = {}) {
    const programma = assembla(testo),
        M = new Macchina(programma, registri),
        foto = racconto => ({
            ...racconto,
            r: { ...M.r },
            f: { ...M.f },
            pila: Array.from({ length: Number((CIMA_PILA - M.r.rsp) / 8n) }, (_, k) => {
                const dove = M.r.rsp + 8n * BigInt(k);
                return { dove, valore: M.leggi(dove, 8) };
            }),
            memoria: new Map(M.m),
            prossima: M.finito ? null : programma.istruzioni[M.i].riga,
            uscita: M.uscita
        }),
        passi = [foto({ ist: null, cambiati: [], scritti: [] })];
    let guasto = null;
    while (!M.finito && passi.length <= massimo)
        try {
            passi.push(foto(M.passo()));
        } catch (e) {
            if (!(e instanceof Sbaglio)) throw e;
            guasto = `riga ${programma.istruzioni[M.i].riga + 1}, ${e.message}`;
            break;
        }
    return { programma, passi, guasto, sospeso: !M.finito && !guasto, finale: passi.at(-1) };
}
