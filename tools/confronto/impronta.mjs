/** Il registro di una prova di confronto: valori scritti in forma stabile (chiavi in ordine, numeri arrotondati, elenchi
 * lunghi ridotti a un'impronta) e un ambiente senza caso e senza orologio, uguale a ogni esecuzione. */
import crypto from 'node:crypto';
import fs from 'node:fs';

const LUNGO = 30,
    PROFONDITA = 7;

export const sigla = testo => crypto.createHash('md5').update(testo).digest('base64').slice(0, 10);

const siglaDiNumeri = v =>
    `b${v.length}:${crypto
        .createHash('md5')
        .update(Buffer.from(v.buffer, v.byteOffset, v.byteLength))
        .digest('base64')
        .slice(0, 10)}`;

/** Lo zero negativo e quello positivo sono lo stesso numero, ma hanno byte diversi. */
const senzaZeriNegativi = v => (v instanceof Float32Array && v.length <= 64 ? v.map(x => x + 0) : v);

const numero = v => (Number.isFinite(v) ? String(Math.round(v * 1e5) / 1e5 + 0) : String(v));

/** Un valore qualsiasi in forma di testo. */
export function impronta(v, livello = 0, visti = new Set()) {
    if (v === null || v === undefined || typeof v === 'boolean') return String(v);
    if (typeof v === 'number') return numero(v);
    if (typeof v === 'string') return JSON.stringify(v);
    if (typeof v === 'function') return 'ƒ';
    if (typeof v !== 'object') return String(v);
    if (ArrayBuffer.isView(v)) return siglaDiNumeri(senzaZeriNegativi(v));
    if (livello >= PROFONDITA) return '…';
    if (visti.has(v)) return '°';
    visti.add(v);
    const dentro = x => impronta(x, livello + 1, visti),
        testo = Array.isArray(v) ? elenco(v, dentro) : oggetto(v, dentro);
    visti.delete(v);
    return testo;
}

function elenco(v, dentro) {
    const voci = v.map(dentro).join();
    return v.length > LUNGO ? `a${v.length}:${sigla(voci)}` : `[${voci}]`;
}

function oggetto(v, dentro) {
    if (v instanceof Map) return `M${v.size}`;
    if (v instanceof Set) return `S${v.size}`;
    const nome = v.constructor?.name;
    if (nome && !['Object', 'Flow'].includes(nome)) return `<${nome}>`;
    return `{${Object.keys(v)
        .sort()
        .map(k => k + ':' + dentro(v[k]))
        .join()}}`;
}

/** Numeri casuali, data e semi fissi: due esecuzioni della stessa versione scrivono lo stesso registro. */
export function fermaIlCaso() {
    let seme = 1,
        ora = 1.7e12;
    const Data = globalThis.Date;
    Object.defineProperty(globalThis, 'crypto', {
        value: { getRandomValues: a => a.fill(20261122) },
        configurable: true
    });
    Math.random = () => {
        seme = (seme * 16807) % 2147483647;
        return seme / 2147483647;
    };
    globalThis.Date = class extends Data {
        constructor(...a) {
            super(...(a.length ? a : [ora]));
        }
        static now() {
            return ora;
        }
    };
    return { avanti: ms => (ora += ms), adesso: () => ora };
}

/** Un file di registro scritto a blocchi. */
export class Registro {
    constructor(file) {
        this.file = fs.openSync(file, 'w');
        this.righe = 0;
        this.attesa = [];
        process.on('exit', () => this.svuota());
    }
    scrivi(...parti) {
        this.righe++;
        this.attesa.push(parti.join(' ') + '\n');
        if (this.attesa.length > 2000) this.svuota();
    }
    svuota() {
        fs.writeSync(this.file, this.attesa.join(''));
        this.attesa = [];
    }
}
