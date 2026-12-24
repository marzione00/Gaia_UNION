// The banks of templates weigh more than a page should carry at once, so the console reads the register first
// (content/quiz-modelli/index.json, a few kilobytes) and fetches only the files the chosen scope needs (2.1.0).
// The register already holds what the list of scopes prints, so AMBITI answers without downloading a single bank.

import { unitsOf } from './simulazione.js';

/** The scopes drawn from the register alone, in the shape src/quiz/simulazione.js returns from the loaded banks. */
export function scopesFromRegister(register, avanzati = false) {
    const banche = (register?.banche || []).filter(b => avanzati || b.livello !== 'avanzato');
    const units = banche.map(b => ({
        kind: 'unita',
        key: b.unit,
        title: b.title,
        templates: b.modelli,
        livello: b.livello,
        discipline: b.discipline
    }));
    const byDiscipline = new Map();
    for (const b of banche) {
        const d = byDiscipline.get(b.discipline) || {
            kind: 'disciplina',
            key: b.discipline,
            title: b.discipline,
            templates: 0,
            unita: 0
        };
        d.templates += b.modelli;
        d.unita++;
        byDiscipline.set(b.discipline, d);
    }
    return {
        units,
        discipline: [...byDiscipline.values()],
        tutto: {
            kind: 'tutto',
            key: 'tutto',
            title: 'Tutte le discipline',
            templates: banche.reduce((n, b) => n + b.modelli, 0),
            unita: banche.length
        }
    };
}

/** The entries of the register a scope selects: an exact unit id, a list of ids, a discipline, or everything. */
export function entriesFor(register, scope, avanzati = false) {
    const banche = register?.banche || [];
    // 2.3.0: un elenco di unità scritte con la virgola; un codice sconosciuto fa cadere tutta la richiesta.
    const elenco = unitsOf(scope);
    if (elenco) {
        const scelte = elenco.map(u => banche.find(b => b.unit === u));
        return scelte.every(Boolean) ? scelte : [];
    }
    // Un'unità chiesta per nome risponde comunque; una disciplina porta le unità avanzate solo se incluse (2.1.0).
    const unit = banche.filter(b => b.unit === scope);
    if (unit.length) return unit;
    const aperte = avanzati ? banche : banche.filter(b => b.livello !== 'avanzato');
    if (!scope || scope === 'tutto') return aperte;
    const lower = String(scope).toLowerCase();
    return aperte.filter(b => String(b.discipline).toLowerCase() === lower);
}

/** Whether a scope is known without having to read any bank. */
export function knownScope(register, scope) {
    return scope === 'tutto' || entriesFor(register, scope, true).length > 0;
}

/** The reserve of a scope, summed from the register. */
export function reserveFor(register, scope, avanzati = false) {
    return entriesFor(register, scope, avanzati).reduce((n, b) => n + (b.riserva || 0), 0);
}

/**
 * The store of the banks: `register()` reads the index once, `need(scope)` fetches the missing files of that scope,
 * and `loaded()` returns the banks already in memory, which is what the console draws from.
 * @param {(path:string)=>Promise<object>} read how a file of the site is read, injected so a test needs no network.
 */
export function store(read) {
    let reg = null,
        pending = null;
    const banks = new Map();
    return {
        get registerData() {
            return reg;
        },
        // 2.7.0: nell'ordine del registro, qualunque sia quello di arrivo; da quest'ordine dipendono i quesiti di un seme.
        loaded: () => (reg?.banche || []).map(e => banks.get(e.unit)).filter(Boolean),
        /** Le unità di un ambito le cui banche mancano ancora: con una sola di meno il seme darebbe altri quesiti (2.7.0). */
        manca: (scope, avanzati = false) =>
            entriesFor(reg, scope, avanzati)
                .map(e => e.unit)
                .filter(u => !banks.has(u)),
        scopes: (avanzati = false) => scopesFromRegister(reg, avanzati),
        async register() {
            if (reg) return reg;
            pending = pending || read('content/quiz-modelli/index.json');
            reg = await pending;
            return reg;
        },
        async need(scope, avanzati = false) {
            await this.register();
            const wanted = entriesFor(reg, scope, avanzati).filter(e => !banks.has(e.unit));
            const got = await Promise.all(
                wanted.map(e =>
                    read(e.path).then(
                        b => [e.unit, b],
                        () => null
                    )
                )
            );
            for (const g of got) if (g) banks.set(g[0], g[1]);
            return this.loaded();
        }
    };
}
