/** Le pagine scritte come file PDF. */
import { COLORE, FONT, PAGINA, pezzi } from './misure.js';

const ascii = s => new TextEncoder().encode(s);

const fisso = v => (Math.round(v * 100) / 100).toFixed(2).replace(/\.?0+$/, '') || '0';

/** Un colore esadecimale nei tre numeri da zero a uno del PDF. */
const rgb = h => {
    const n = parseInt(String(h).slice(1), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255].map(x => fisso(x / 255)).join(' ');
};

/** Il percorso di un rettangolo, con gli angoli arrotondati quando `r` è maggiore di zero; `y` conta dall'alto. */
function rettangolo(x, y, w, h, r, H) {
    const b = H - y - h;
    if (!r) return `${fisso(x)} ${fisso(b)} ${fisso(w)} ${fisso(h)} re`;
    const q = Math.min(r, w / 2, h / 2),
        k = q * 0.5523,
        t = b + h,
        d = x + w;
    return [
        `${fisso(x + q)} ${fisso(b)} m`,
        `${fisso(d - q)} ${fisso(b)} l`,
        `${fisso(d - q + k)} ${fisso(b)} ${fisso(d)} ${fisso(b + q - k)} ${fisso(d)} ${fisso(b + q)} c`,
        `${fisso(d)} ${fisso(t - q)} l`,
        `${fisso(d)} ${fisso(t - q + k)} ${fisso(d - q + k)} ${fisso(t)} ${fisso(d - q)} ${fisso(t)} c`,
        `${fisso(x + q)} ${fisso(t)} l`,
        `${fisso(x + q - k)} ${fisso(t)} ${fisso(x)} ${fisso(t - q + k)} ${fisso(x)} ${fisso(t - q)} c`,
        `${fisso(x)} ${fisso(b + q)} l`,
        `${fisso(x)} ${fisso(b + q - k)} ${fisso(x + q - k)} ${fisso(b)} ${fisso(x + q)} ${fisso(b)} c`,
        'h'
    ].join(' ');
}

/** I byte di una stringa letterale del PDF, con le parentesi, la barra rovescia e i byte fuori dall'ASCII in ottale. */
const letterale = byte =>
    '(' +
    byte
        .map(b =>
            b < 32 || b > 126 || b === 40 || b === 41 || b === 92
                ? '\\' + b.toString(8).padStart(3, '0')
                : String.fromCharCode(b)
        )
        .join('') +
    ')';

/** I collegamenti di una pagina, per le annotazioni del PDF. */
export const collegamenti = pagina => pagina.ops.filter(o => o.t === 'link');

/** Il flusso di disegno di una pagina: rettangoli pieni o filettati e righe di testo nei caratteri standard. */
export function flusso(pagina, P = PAGINA) {
    const out = [];
    for (const o of pagina.ops) {
        if (o.t === 'rett') {
            const via = rettangolo(o.x, o.y, o.w, o.h, o.r || 0, P.h);
            if (o.fill && o.stroke) out.push(`${rgb(o.fill)} rg ${rgb(o.stroke)} RG 0.8 w ${via} B`);
            else if (o.fill) out.push(`${rgb(o.fill)} rg ${via} f`);
            else if (o.stroke) out.push(`${rgb(o.stroke)} RG 0.8 w ${via} S`);
        } else if (o.t === 'via') {
            const via = o.pts.map(([x, y], i) => `${fisso(x)} ${fisso(P.h - y - o.y)} ${i ? 'l' : 'm'}`).join(' ');
            out.push(o.fill ? `${rgb(o.fill)} rg ${via} h f` : `${rgb(o.stroke)} RG ${fisso(o.spessore)} w ${via} S`);
        } else if (o.t === 'testo') {
            const r = FONT[o.f] || FONT.testo,
                lista = pezzi(o.s, r.peso);
            const largo = (lista.reduce((s, p) => s + p.w, 0) * r.size) / 1000;
            const x = o.align === 'right' ? o.x - largo : o.align === 'center' ? o.x - largo / 2 : o.x;
            const corpo = lista
                .map(
                    p => `/${p.font} ${fisso(r.size * p.scala)} Tf ${fisso(p.alza * r.size)} Ts ${letterale(p.byte)} Tj`
                )
                .join(' ');
            out.push(
                `BT ${rgb(o.c || COLORE.inchiostro)} rg 1 0 0 1 ${fisso(x)} ${fisso(P.h - o.y)} Tm ${corpo} 0 Ts ET`
            );
        }
    }
    return out.join('\n');
}

/** Una stringa di testo del PDF in UTF-16 con il segno d'ordine, così le lettere accentate restano intatte. */
export function stringaPdf(s) {
    let h = 'FEFF';
    for (const ch of String(s)) {
        const c = ch.codePointAt(0);
        if (c > 0xffff) {
            const v = c - 0x10000;
            h +=
                (0xd800 + (v >> 10)).toString(16).padStart(4, '0') +
                (0xdc00 + (v & 0x3ff)).toString(16).padStart(4, '0');
        } else h += c.toString(16).padStart(4, '0');
    }
    return '<' + h.toUpperCase() + '>';
}

const uri = s => {
    let u = String(s);
    try {
        u = encodeURI(decodeURI(u));
    } catch {
        u = encodeURI(u);
    }
    return '(' + u.replace(/[\\()]/g, m => '\\' + m) + ')';
};

/** Un flusso compresso con deflate, quando il sistema lo sa fare; altrimenti null e il flusso resta in chiaro. */
async function comprimi(bytes) {
    if (typeof CompressionStream === 'undefined') return null;
    try {
        const s = new Blob([bytes]).stream().pipeThrough(new CompressionStream('deflate'));
        return new Uint8Array(await new Response(s).arrayBuffer());
    } catch {
        return null;
    }
}

/**
 * Il file PDF delle pagine impaginate: i caratteri standard per riferimento, i flussi di disegno compressi quando il
 * sistema lo sa fare, i collegamenti come annotazioni e le informazioni del documento.
 */
export async function pdf(pagine, { titolo = 'Risultato della simulazione', quando = new Date() } = {}, P = PAGINA) {
    const parti = [],
        offset = [];
    let lunghezza = 0;
    const metti = x => {
        const b = typeof x === 'string' ? ascii(x) : x;
        parti.push(b);
        lunghezza += b.length;
    };
    const oggetto = (n, corpo, dati = null) => {
        offset[n] = lunghezza;
        metti(`${n} 0 obj\n${corpo}\n`);
        if (dati) {
            metti('stream\n');
            metti(dati);
            metti('\nendstream\n');
        }
        metti('endobj\n');
    };
    // La seconda riga porta quattro byte oltre 127, come chiede il formato per dire che il file è binario.
    metti('%PDF-1.4\n');
    metti(new Uint8Array([0x25, 0xe2, 0xe3, 0xcf, 0xd3, 0x0a]));
    // Numeri degli oggetti: 1 catalogo, 2 pagine, 3 informazioni, 4-6 i caratteri, poi due oggetti per pagina.
    const primaPagina = 7,
        kids = pagine.map((_, i) => `${primaPagina + i * 2} 0 R`).join(' ');
    oggetto(1, '<< /Type /Catalog /Pages 2 0 R >>');
    oggetto(2, `<< /Type /Pages /Kids [${kids}] /Count ${pagine.length} >>`);
    const d = quando,
        due = v => String(v).padStart(2, '0');
    const stamp = `D:${d.getFullYear()}${due(d.getMonth() + 1)}${due(d.getDate())}${due(d.getHours())}${due(d.getMinutes())}${due(d.getSeconds())}`;
    oggetto(
        3,
        `<< /Title ${stringaPdf(titolo)} /Producer ${stringaPdf('GAIA · Atlante scientifico')} /CreationDate (${stamp}) >>`
    );
    oggetto(4, '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');
    oggetto(5, '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');
    oggetto(6, '<< /Type /Font /Subtype /Type1 /BaseFont /Symbol >>');
    for (let i = 0; i < pagine.length; i++) {
        const n = primaPagina + i * 2;
        const annot = collegamenti(pagine[i])
            .map(
                l =>
                    `<< /Type /Annot /Subtype /Link /Rect [${fisso(l.x)} ${fisso(P.h - l.y - l.h)} ${fisso(l.x + l.w)} ${fisso(P.h - l.y)}] /Border [0 0 0] /A << /S /URI /URI ${uri(l.uri)} >> >>`
            )
            .join(' ');
        oggetto(
            n,
            `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${fisso(P.w)} ${fisso(P.h)}] /Resources << /Font << /F1 4 0 R /F2 5 0 R /F3 6 0 R >> >> /Contents ${n + 1} 0 R${annot ? ` /Annots [${annot}]` : ''} >>`
        );
        const dati = ascii(flusso(pagine[i], P)),
            z = await comprimi(dati);
        oggetto(n + 1, `<< /Length ${(z || dati).length}${z ? ' /Filter /FlateDecode' : ''} >>`, z || dati);
    }
    const quanti = primaPagina + pagine.length * 2,
        xref = lunghezza;
    metti(`xref\n0 ${quanti}\n0000000000 65535 f \n`);
    for (let n = 1; n < quanti; n++) metti(`${String(offset[n]).padStart(10, '0')} 00000 n \n`);
    metti(`trailer\n<< /Size ${quanti} /Root 1 0 R /Info 3 0 R >>\nstartxref\n${xref}\n%%EOF\n`);
    const out = new Uint8Array(lunghezza);
    let at = 0;
    for (const b of parti) {
        out.set(b, at);
        at += b.length;
    }
    return out;
}

/** Il nome del file: ambito e seme, con i soli caratteri che ogni sistema accetta. */
export const nomeFile = c =>
    `GAIA-risultato-${String(c.ambito.split(' (')[0])
        .replace(/[^A-Za-z0-9-]+/g, '-')
        .replace(/^-+|-+$/g, '')}-seme-${c.seme}.pdf`;
