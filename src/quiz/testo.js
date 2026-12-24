// From the mathematics of the banks to the plain text of the console (2.1.0): the terminal writes in one
// monospaced face, so formulas are rewritten with the symbols of the atlas instead of being typeset.
const SUP = {
    0: '⁰',
    1: '¹',
    2: '²',
    3: '³',
    4: '⁴',
    5: '⁵',
    6: '⁶',
    7: '⁷',
    8: '⁸',
    9: '⁹',
    '+': '⁺',
    '-': '⁻',
    n: 'ⁿ'
};
const SUB = {
    0: '₀',
    1: '₁',
    2: '₂',
    3: '₃',
    4: '₄',
    5: '₅',
    6: '₆',
    7: '₇',
    8: '₈',
    9: '₉',
    n: 'ₙ',
    m: 'ₘ',
    k: 'ₖ',
    i: 'ᵢ',
    '+': '₊',
    '-': '₋'
};
const WORDS = {
    cdot: '·',
    times: '×',
    div: '/',
    pm: '±',
    mp: '∓',
    le: '≤',
    leq: '≤',
    ge: '≥',
    geq: '≥',
    ne: '≠',
    neq: '≠',
    equiv: '≡',
    approx: '≈',
    to: '→',
    rightarrow: '→',
    Rightarrow: '⇒',
    Leftrightarrow: '⇔',
    leftrightarrow: '↔',
    mapsto: '→',
    implies: '⇒',
    infty: '∞',
    ldots: '…',
    dots: '…',
    cdots: '…',
    circ: '°',
    percent: '%',
    ast: '*',
    in: '∈',
    notin: '∉',
    subset: '⊂',
    subseteq: '⊆',
    cap: '∩',
    cup: '∪',
    forall: '∀',
    exists: '∃',
    emptyset: '∅',
    land: '∧',
    lor: '∨',
    lnot: '¬',
    neg: '¬',
    rightleftharpoons: '⇌',
    Delta: 'Δ',
    Sigma: 'Σ',
    Omega: 'Ω',
    Gamma: 'Γ',
    Lambda: 'Λ',
    Phi: 'Φ',
    Psi: 'Ψ',
    Pi: 'Π',
    Theta: 'Θ',
    Xi: 'Ξ',
    alpha: 'α',
    beta: 'β',
    gamma: 'γ',
    delta: 'δ',
    epsilon: 'ε',
    varepsilon: 'ε',
    zeta: 'ζ',
    eta: 'η',
    theta: 'θ',
    iota: 'ι',
    kappa: 'κ',
    lambda: 'λ',
    mu: 'μ',
    nu: 'ν',
    xi: 'ξ',
    rho: 'ρ',
    sigma: 'σ',
    tau: 'τ',
    upsilon: 'υ',
    phi: 'φ',
    chi: 'χ',
    psi: 'ψ',
    omega: 'ω',
    pi: 'π',
    partial: '∂',
    nabla: '∇',
    sum: '∑',
    prod: '∏',
    int: '∫',
    displaystyle: '',
    limits: '',
    left: '',
    right: '',
    quad: ' ',
    qquad: '  ',
    ',': ' ',
    ';': ' ',
    '!': '',
    ' ': ' ',
    '\\': ' · ',
    log: 'log',
    ln: 'ln',
    exp: 'exp',
    sin: 'sin',
    cos: 'cos',
    tan: 'tan',
    arcsin: 'arcsin',
    arccos: 'arccos',
    arctan: 'arctan',
    lim: 'lim',
    max: 'max',
    min: 'min',
    bmod: ' mod ',
    deg: '°',
    angle: '∠',
    perp: '⊥',
    parallel: '∥',
    sqrt: '√',
    // 2.5.0: i comandi delle banche di chimica e della parte avanzata che prima restavano scritti per nome, con
    // il simbolo dell'atlante più vicino quando quello esatto manca.
    simeq: '≈',
    propto: '~',
    hbar: 'ħ',
    vec: '',
    ell: 'l',
    top: 'T',
    // 2.6.0: i comandi delle banche di biologia. Le parentesi angolari della media, ⟨r²⟩, e i simboli della Terra e
    // del Sole mancano all'atlante: diventano < >, T e S, le iniziali usate nei libri italiani (R_T, M_S).
    langle: '<',
    rangle: '>',
    prime: '′',
    ll: '≪',
    gg: '≫',
    oplus: 'T',
    odot: 'S',
    star: '*',
    dot: '',
    tilde: '',
    varphi: 'φ',
    mid: '|'
};
const BLACKBOARD = { N: 'ℕ', Z: 'ℤ', Q: 'ℚ', R: 'ℝ', C: 'ℂ' };
/** I comandi che cambiano soltanto il carattere: in testo semplice resta il loro argomento. */
const FONT_CMD = ['mathrm', 'mathit', 'mathbf', 'text', 'textrm', 'operatorname', 'textit', 'mathcal'];

/** The balanced group that starts at `i` (which points at the brace), with the position after it. */
function group(s, i) {
    if (s[i] !== '{') return { body: s[i] ?? '', end: i + 1 };
    let depth = 0;
    for (let j = i; j < s.length; j++) {
        if (s[j] === '{') depth++;
        else if (s[j] === '}' && !--depth) return { body: s.slice(i + 1, j), end: j + 1 };
    }
    return { body: s.slice(i + 1), end: s.length };
}

/** Parentheses only where the plain form would otherwise lose the grouping. */
function wrap(s) {
    const t = s.trim();
    if (!t) return '';
    if (/^[0-9]+$/.test(t) || /^[A-Za-zα-ω]$/u.test(t)) return t;
    if (/^[-−]?[0-9]+(?:[.,][0-9]+)?$/.test(t)) return t;
    if (/^\(.*\)$/.test(t) && !t.slice(1, -1).includes('(')) return t;
    return '(' + t + ')';
}

function script(body, table, fallback) {
    const chars = [...body];
    if (chars.length && chars.every(c => table[c])) return chars.map(c => table[c]).join('');
    return fallback + wrap(body);
}

/**
 * The plain form of a formula: the symbols of the atlas replace the commands, fractions become quotients and
 * exponents become superscripts, so a question stays readable in a single monospaced line.
 */
export function plain(tex) {
    const s = String(tex ?? '');
    let out = '';
    for (let i = 0; i < s.length;) {
        const c = s[i];
        if (c === '\\') {
            // The delimiters of mathematics carry no meaning in plain text.
            if ('()[]'.includes(s[i + 1])) {
                i += 2;
                continue;
            }
            const m = /^[A-Za-z]+/.exec(s.slice(i + 1));
            const name = m ? m[0] : (s[i + 1] ?? '');
            let j = i + 1 + name.length;
            if (name === 'dfrac' || name === 'frac' || name === 'tfrac') {
                const a = group(s, j),
                    b = group(s, a.end);
                out += wrap(plain(a.body)) + '/' + wrap(plain(b.body));
                i = b.end;
                continue;
            }
            if (name === 'dbinom' || name === 'binom') {
                const a = group(s, j),
                    b = group(s, a.end);
                out += 'C(' + plain(a.body) + ';' + plain(b.body) + ')';
                i = b.end;
                continue;
            }
            if (name === 'sqrt') {
                let index = '';
                if (s[j] === '[') {
                    const k = s.indexOf(']', j);
                    index = plain(s.slice(j + 1, k));
                    j = k + 1;
                }
                const a = group(s, j);
                out += (index ? script(index, SUP, '^') : '') + '√' + wrap(plain(a.body));
                i = a.end;
                continue;
            }
            if (name === 'mathbb') {
                const a = group(s, j);
                out += BLACKBOARD[a.body.trim()] || a.body;
                i = a.end;
                continue;
            }
            // 2.5.0: senza graffe il comando prende il carattere che segue, saltati gli spazi, come fa TeX.
            if (FONT_CMD.includes(name)) {
                while (s[j] === ' ') j++;
                const a = group(s, j);
                out += plain(a.body);
                i = a.end;
                continue;
            }
            if (name === 'bar' || name === 'overline') {
                const a = group(s, j);
                out += 'conj' + wrap(plain(a.body));
                i = a.end;
                continue;
            }
            if (name === 'begin' || name === 'end') {
                const a = group(s, j);
                out += name === 'begin' ? '{ ' : ' }';
                i = a.end;
                continue;
            }
            // A command name is separated from what follows by a space, which belongs to the notation and not to the text.
            if (m && s[j] === ' ') j++;
            if (name in WORDS) {
                out += WORDS[name];
                i = j;
                continue;
            }
            if (!m) {
                out += WORDS[s[i + 1]] ?? s[i + 1] ?? '';
                i += 2;
                continue;
            }
            out += name;
            i = j;
            continue;
        }
        if (c === '^' || c === '_') {
            // An exponent written as a command, such as ^\circ, is read whole instead of one character at a time.
            const cmd = s[i + 1] === '\\' ? /^\\[A-Za-z]+/.exec(s.slice(i + 1)) : null;
            let a = cmd ? { body: cmd[0], end: i + 1 + cmd[0].length } : group(s, i + 1);
            // 2.5.0: un pedice come _\mathrm a porta con sé il suo argomento, che prima restava fuori dopo uno spazio.
            if (cmd && FONT_CMD.includes(cmd[0].slice(1))) {
                let j = a.end;
                while (s[j] === ' ') j++;
                const g = group(s, j);
                a = { body: g.body, end: g.end };
            }
            const body = plain(a.body);
            out += /^[°%]$/.test(body) ? body : script(body, c === '^' ? SUP : SUB, c);
            i = a.end;
            continue;
        }
        if (c === '{' || c === '}') {
            i++;
            continue;
        }
        if (c === '$') {
            i++;
            continue;
        }
        out += c;
        i++;
    }
    // 2.5.0: il grado resta attaccato alla scala, «°C» e «°F», anche quando la formula li separa con uno spazio.
    return out
        .replace(/[ \t]{2,}/g, ' ')
        .replace(/\s+([,;.])/g, '$1')
        .replace(/° (?=[CF]\b)/g, '°')
        .trim();
}

/** A text broken into lines of at most `cols` characters, on spaces where possible. */
export function wrapLines(text, cols) {
    const out = [];
    for (const paragraph of String(text ?? '').split('\n')) {
        let line = '';
        for (const word of paragraph.split(/\s+/).filter(Boolean)) {
            if (!line.length) line = word;
            else if ((line + ' ' + word).length <= cols) line += ' ' + word;
            else {
                out.push(line);
                line = word;
            }
            while (line.length > cols) {
                out.push(line.slice(0, cols));
                line = line.slice(cols);
            }
        }
        out.push(line);
    }
    return out.length ? out : [''];
}
