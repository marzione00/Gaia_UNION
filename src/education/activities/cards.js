/** Cards to sort and to put in order. */
import { plain, slug, words } from './shared.js';

/** Throws when the rounds of a 'cards' activity are malformed. */
export function validateCards(a) {
    if (!plain(a) || a.kind !== 'cards' || !Array.isArray(a.rounds) || a.rounds.length < 1 || a.rounds.length > 8)
        throw Error('Serie di carte non valide');
    const seen = new Set();
    for (const r of a.rounds) {
        if (
            !plain(r) ||
            !slug(r.id) ||
            seen.has(r.id) ||
            !['classify', 'order'].includes(r.type) ||
            !words(r.title, 60) ||
            !words(r.prompt, 400) ||
            !words(r.explain, 700)
        )
            throw Error('Serie non valida: ' + r?.id);
        seen.add(r.id);
        if (!Array.isArray(r.items) || r.items.length < 3 || r.items.length > 10)
            throw Error('Carte non valide: ' + r.id);
        const itemIds = new Set();
        for (const it of r.items) {
            if (!plain(it) || !slug(it.id) || itemIds.has(it.id) || !words(it.text, 120) || !words(it.why, 400))
                throw Error('Carta non valida: ' + r.id);
            itemIds.add(it.id);
        }
        if (r.type === 'classify') {
            if (!Array.isArray(r.categories) || r.categories.length < 2 || r.categories.length > 4)
                throw Error('Categorie non valide: ' + r.id);
            const cats = new Set(r.categories.map(c => c?.id));
            if (
                cats.size !== r.categories.length ||
                r.categories.some(c => !slug(c.id) || !words(c.label, 24)) ||
                r.items.some(it => !cats.has(it.category))
            )
                throw Error('Categorie non valide: ' + r.id);
            if (!Number.isInteger(r.maxErrors) || r.maxErrors < 0 || r.maxErrors > 5)
                throw Error('Soglia non valida: ' + r.id);
        }
    }
    if (!Number.isInteger(a.goal) || a.goal < 1 || a.goal > a.rounds.length) throw Error('Obiettivo non valido');
    return a;
}

export function checkCard(round, index, category) {
    const it = round.items[index];
    if (!it || !round.categories.some(c => c.id === category)) throw Error('Carta non valida');
    const label = round.categories.find(c => c.id === it.category).label;
    return it.category === category
        ? { ok: true, message: 'Giusto. ' + it.why }
        : { ok: false, message: `No: la carta va in «${label}». ${it.why}` };
}

/** A deterministic starting order that never coincides with the solution. */
export function scrambled(round) {
    const ids = round.items.map(it => it.id),
        n = ids.length,
        out = [];
    for (let k = 0; k < n; k++) out.push(ids[(k * 2 + 1) % n === k ? (k + 1) % n : (k * 2 + 1) % n]);
    const unique = [...new Set(out)],
        rest = ids.filter(id => !unique.includes(id)),
        order = [...unique, ...rest];
    return order.every((id, i) => id === ids[i]) ? [...ids].reverse() : order;
}

export function checkOrder(round, order) {
    const ids = round.items.map(it => it.id);
    if (
        !Array.isArray(order) ||
        order.length !== ids.length ||
        new Set(order).size !== ids.length ||
        order.some(id => !ids.includes(id))
    )
        throw Error('Ordine non valido');
    const inPlace = order.filter((id, i) => id === ids[i]).length;
    if (inPlace === ids.length) return { ok: true, inPlace, message: 'Ordine corretto. ' + round.explain };
    // The hint explains the misplaced card, never the card that belongs in that position.
    const first = order.findIndex((id, i) => id !== ids[i]),
        misplaced = round.items.find(it => it.id === order[first]);
    return {
        ok: false,
        inPlace,
        message: `${inPlace} ${inPlace === 1 ? 'carta è' : 'carte sono'} al posto giusto su ${ids.length}. La carta in posizione ${first + 1}, «${misplaced.text}», va spostata. ${misplaced.why}`
    };
}
