/** La memoria virtuale (3.9.0): tradurre un indirizzo con la tabella delle pagine, e scegliere quale pagina mandare via. */

/** Traduce un indirizzo virtuale. `tabella` dà a ogni pagina il suo quadro, o null se manca; più livelli si leggono dal
 * più alto, ciascuno con `bit` bit di indice. */
export function traduci(indirizzo, tabella, scarto) {
    const pagina = Math.floor(indirizzo / 2 ** scarto),
        dentro = indirizzo % 2 ** scarto,
        quadro = tabella[pagina] ?? null;
    return { pagina, dentro, quadro, fisico: quadro === null ? null : quadro * 2 ** scarto + dentro };
}
/** Gli indici di un indirizzo in una tabella a più livelli: `bit` dal livello più alto, poi lo scarto. */
export function indici(indirizzo, bit, scarto) {
    let resto = BigInt(indirizzo) >> BigInt(scarto);
    const via = [];
    for (const b of bit.toReversed()) {
        via.unshift(Number(resto & ((1n << BigInt(b)) - 1n)));
        resto >>= BigInt(b);
    }
    return { indici: via, scarto: Number(BigInt(indirizzo) & ((1n << BigInt(scarto)) - 1n)) };
}

/** Chi esce quando i quadri sono pieni. Ogni regola riceve i quadri, ciascuno con la pagina, quando è entrata, quando è
 * servita l'ultima volta e il segno `visto`, e le richieste future. */
const ESCE = {
    fifo: q => q.reduce((m, x, i) => (x.entrata < q[m].entrata ? i : m), 0),
    lru: q => q.reduce((m, x, i) => (x.usata < q[m].usata ? i : m), 0),
    ottima(q, futuro) {
        const quando = q.map(x => {
            const k = futuro.indexOf(x.pagina);
            return k < 0 ? Infinity : k;
        });
        return quando.reduce((m, v, i) => (v > quando[m] ? i : m), 0);
    }
};
export const REGOLE_PAGINE = [...Object.keys(ESCE), 'orologio'];

/** Segue le richieste di pagine con `quanti` quadri. Con `orologio` una lancetta gira sui quadri, perdona chi è stato visto da
 * poco cancellandogli il segno, e caccia il primo senza segno. */
export function sostituisci(richieste, quanti, regola = 'lru') {
    const quadri = [];
    let lancetta = 0,
        mancate = 0;
    return richieste.map((pagina, k) => {
        const qui = quadri.findIndex(x => x.pagina === pagina);
        let esce = null,
            posto = qui;
        if (qui >= 0) Object.assign(quadri[qui], { usata: k, visto: true });
        else {
            mancate++;
            if (quadri.length < quanti) posto = quadri.length;
            else if (regola === 'orologio') {
                while (quadri[lancetta].visto) {
                    quadri[lancetta].visto = false;
                    lancetta = (lancetta + 1) % quanti;
                }
                posto = lancetta;
                lancetta = (lancetta + 1) % quanti;
            } else posto = ESCE[regola](quadri, richieste.slice(k + 1));
            esce = quadri[posto]?.pagina ?? null;
            quadri[posto] = { pagina, entrata: k, usata: k, visto: true };
        }
        return {
            pagina,
            manca: qui < 0,
            posto,
            esce,
            lancetta,
            mancate,
            quadri: quadri.map(x => x.pagina),
            visti: quadri.map(x => x.visto)
        };
    });
}
export const mancate = (richieste, quanti, regola) => sostituisci(richieste, quanti, regola).at(-1)?.mancate ?? 0;
