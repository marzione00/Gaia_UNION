/** Markup written on several lines. The line breaks and the indentation leave no trace in the page: a break inside a
 * sentence or between two attributes becomes a space, a break next to a tag or between two values disappears.
 *
 *     html`
 *         <button type="button" data-va="${id}">
 *             ${escapeHtml(name)}
 *         </button>
 *     `
 *
 * The values are inserted as in any template: a list is joined by the caller, a text goes through escapeHtml(). A space
 * that must stay between two tags is written on one line, or with a plain template. */

/** Takes the place of the values while the breaks around them are judged. */
const VALUE = '\0';

/** Whether a break between these two pieces keeps two attributes apart. */
const partsAttributes = (before, after) => !/^\/?>/.test(after) && !(after[0] === VALUE && /["']$/.test(before));

/** Whether a break between these two pieces falls inside a sentence. */
function partsWords(before, after) {
    const last = before.at(-1);
    if (last === '>' || after.startsWith('</')) return false;
    return last !== VALUE || (after[0] !== VALUE && after[0] !== '<');
}

/** The template on one line, its values marked with VALUE. */
export function onOneLine(markup) {
    let inTag = false,
        out = '',
        at = 0;
    for (const { 0: gap, index } of markup.matchAll(/[ \t]*\n\s*/g)) {
        const piece = markup.slice(at, index);
        out += piece;
        at = index + gap.length;
        const open = piece.lastIndexOf('<'),
            close = piece.lastIndexOf('>');
        if (open !== close) inTag = open > close;
        const after = markup.slice(at, at + 2);
        if (out && after && (inTag ? partsAttributes(out, after) : partsWords(out, after))) out += ' ';
    }
    return out + markup.slice(at);
}

const known = new WeakMap();

export function html(strings, ...values) {
    let parts = known.get(strings);
    if (!parts) known.set(strings, (parts = onOneLine(strings.join(VALUE)).split(VALUE)));
    return parts.reduce((text, part, i) => text + values[i - 1] + part);
}
