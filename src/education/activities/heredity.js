/** Crosses, gametes and the test cross. */

// ---------- Mendelian crosses: one gene, two alleles, complete dominance ----------
export const GENOTYPES = Object.freeze(['AA', 'Aa', 'aa']);

const sorted = g => (g.includes('A') ? (g === 'aA' ? 'Aa' : g) : g);

export function gametes(genotype) {
    if (!GENOTYPES.includes(genotype)) throw Error('Genotipo non valido');
    return [genotype[0], genotype[1]];
}

export function punnett(p1, p2) {
    const rows = gametes(p1),
        cols = gametes(p2),
        cells = rows.map(a => cols.map(b => sorted(a + b)));
    const counts = { AA: 0, Aa: 0, aa: 0 };
    for (const row of cells) for (const g of row) counts[g]++;
    const genotype = Object.fromEntries(GENOTYPES.map(g => [g, counts[g] / 4]));
    return { rows, cols, cells, genotype, phenotype: { viola: genotype.AA + genotype.Aa, bianco: genotype.aa } };
}

export function offspring(p1, p2, rng = Math.random) {
    const a = gametes(p1)[rng() < 0.5 ? 0 : 1],
        b = gametes(p2)[rng() < 0.5 ? 0 : 1];
    return sorted(a + b);
}

export function sow(p1, p2, n, rng = Math.random) {
    if (!Number.isInteger(n) || n < 1 || n > 10000) throw Error('Numero di semi non valido');
    const counts = { AA: 0, Aa: 0, aa: 0 };
    for (let i = 0; i < n; i++) counts[offspring(p1, p2, rng)]++;
    return { n, counts, viola: counts.AA + counts.Aa, bianco: counts.aa };
}

/** Pearson statistic on the two phenotypes; null when a class is not expected at all. */
export function chiSquare(observed, expected) {
    let total = 0;
    for (const k of Object.keys(expected)) {
        if (expected[k] <= 0) return null;
        total += (observed[k] - expected[k]) ** 2 / expected[k];
    }
    return total;
}

export function newMystery(rng = Math.random) {
    return { hidden: rng() < 0.5 ? 'AA' : 'Aa', viola: 0, bianco: 0 };
}

export function testcross(mystery, n, rng = Math.random) {
    const result = sow(mystery.hidden, 'aa', n, rng);
    mystery.viola += result.viola;
    mystery.bianco += result.bianco;
    return result;
}

export const EVIDENCE_SEEDS = 7;

export function judgeMystery(mystery, answer) {
    const total = mystery.viola + mystery.bianco,
        risk = (0.5 ** total).toLocaleString('it-IT', { maximumSignificantDigits: 2 });
    if (!['AA', 'Aa'].includes(answer)) throw Error('Risposta non valida');
    if (total === 0) return { ok: false, message: 'Prima incrocia la pianta con una bianca aa e osserva i figli.' };
    if (answer === 'Aa' && mystery.bianco > 0)
        return {
            ok: true,
            message: `Esatto: ${mystery.bianco} ${mystery.bianco === 1 ? 'figlio bianco basta' : 'figli bianchi bastano'}. Un figlio aa riceve a da entrambi i genitori, quindi la pianta viola porta l’allele a.`
        };
    if (answer === 'Aa')
        return {
            ok: false,
            message: `Senza figli bianchi non c’è prova che la pianta porti a. Se fosse Aa, ${total} figli tutti viola avrebbero probabilità ${risk}: semina ancora.`
        };
    if (mystery.bianco > 0)
        return {
            ok: false,
            message: 'Una pianta AA incrociata con aa dà solo figli Aa, cioè viola. Un figlio bianco esclude AA.'
        };
    if (total < EVIDENCE_SEEDS)
        return {
            ok: false,
            message: `Con ${total} figli tutti viola, una pianta Aa avrebbe dato lo stesso risultato con probabilità ${risk}. Semina almeno ${EVIDENCE_SEEDS} figli prima di decidere.`
        };
    return mystery.hidden === 'AA'
        ? {
              ok: true,
              message: `Esatto. Se la pianta fosse Aa, ${total} figli tutti viola avrebbero probabilità ${risk}: abbastanza piccola per decidere, mai zero.`
          }
        : {
              ok: false,
              message:
                  'Raro ma possibile: la pianta era Aa e tutti i figli sono usciti viola. Anche una decisione ben fondata può sbagliare.'
          };
}
