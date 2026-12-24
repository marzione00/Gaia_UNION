/** Order of the options shown to the student (1.105.0). The files keep the options in the order they were written,
 * often with the right one first; the student sees them turned so that the right one lands in a position chosen
 * by the key of the question or of the step. The order is the same at every visit and for every student, so the
 * letters of a reviewed answer do not change, and the options that are wrong keep their order among themselves. */
export function hashKey(key) {
    let h = 2166136261;
    for (const ch of String(key)) {
        h ^= ch.codePointAt(0);
        h = Math.imul(h, 16777619);
    }
    h ^= h >>> 15;
    h = Math.imul(h, 2246822519);
    h ^= h >>> 13;
    return h >>> 0;
}
/** For each position shown, the index of the option in the file. */
export function optionOrder(key, n, correct) {
    if (!Number.isInteger(n) || n < 1) return [];
    const c = Number.isInteger(correct) && correct >= 0 && correct < n ? correct : 0,
        target = hashKey(key) % n,
        shift = (target - c + n) % n;
    return Array.from({ length: n }, (_, j) => (j - shift + n) % n);
}
/** The options of a question with letter ids, in the order shown: each keeps its id and gains the letter of its place. */
export function orderedOptions(q) {
    const order = optionOrder(
        q.id,
        q.options.length,
        q.options.findIndex(o => o.id === q.correct)
    );
    return order.map((k, j) => ({ ...q.options[k], letter: 'ABCDEFGH'[j] }));
}
