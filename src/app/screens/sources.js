/** FONTI: author, licence, sources and their limits. */
import { LICENCE, LICENCE_ROW } from '../../licenza.js';
import { UNIT_COUNT } from '../../scene/systems.js';
import { palette, caseLabel } from '../../ui/toolkit.js';
import { renderer, ui } from '../core/context.js';
import { state } from '../core/state.js';
import { title } from '../frame/title.js';
import { openPDF, openTheory, route } from '../navigation/routes.js';

/** Entries of the page «FONTI»: author and licence first (1.61.1), then the sources and their limits. */
function sourceRows() {
    return [
        LICENCE_ROW,
        [
            'CONTENUTI DIDATTICI',
            'Dispensa «Matematica di base» di Marzio De Corato e Danilo Liuzzi: 793 pagine, 25 unità. Quattro lezioni narrative e 40 quesiti di Funzioni ripresi dalle versioni precedenti del sito.'
        ],
        [
            'DAISYWORLD',
            'Equazioni di Watson & Lovelock (1983), scelte numeriche documentate. Il modello non è una previsione del clima terrestre e non garantisce autoregolazione universale.'
        ],
        [
            'GEOMETRIA E TEXTURE',
            'Mappe planetarie: NASA Earth Observatory, NASA/GSFC/SVS, NASA/JPL-Caltech/USGS e NASA VTAD. File e risoluzioni originali documentati. Le famiglie di aspetti dei pianeti si ispirano al videogioco Haegemonia. Nessuna texture planetaria inventata o generata con IA.'
        ],
        [
            'COPERTURA',
            UNIT_COUNT +
                ' nuclei guidati: 25 di matematica, 40 di fisica, 25 di chimica e 35 di biologia, orientata all’astrobiologia, con modelli ed esercizi specifici. Non sono manuali integrali: revisione scientifico-didattica umana da completare.'
        ],
        [
            'LE ARTES',
            'Le altre opere dell’autore: Ars Programmandi, Ars Computandi Quantica, Ars Cyberspatii Custodiendi, Ars Inferendi, Ars Cybernetica, Ars Modellandi Mathematica, Ars Fabulandi et Philosophandi, SistemiLab e GeoStat Lab. Stazioni e capitoli indicano la pagina da cui continuare; l’elenco con i collegamenti chiude la pagina «Elenco e laboratori» della frontiera.'
        ],
        [
            'RENDERING',
            'Tutti i pixel visibili del sito sono composti in WebGL 2. Testi matematici e pagine originali sono texture tipografiche su superfici GPU. Il livello semantico non visibile supporta tastiera e lettura assistita.'
        ]
    ];
}

/** The page «FONTI» as text, for the accessible layer. */
export function sourcesText() {
    return (
        'Fonti e limiti. ' +
        sourceRows()
            .map(([a, b]) => caseLabel(a).replace(/ E /g, ' e ') + '. ' + b)
            .join(' ')
    );
}

export function sourcesUI() {
    const w = renderer.w,
        h = renderer.h;
    title(
        'TRACCIABILITÀ / FONTI E LIMITI',
        'CHE COSA STAI OSSERVANDO',
        'Sorgenti, risultati di modelli e ambientazioni illustrative sono distinti.'
    );
    const x = 36,
        ww = w - 72,
        y = 248;
    ui.panel(x, y, ww, h - y - 112, palette.cyan, 0.84);
    const rows = sourceRows();
    // Each entry takes the lines its text needs (1.61.1), at least 145 px, and stays inside the panel; the first
    // one, author and licence, ends with the button to the licence.
    const bottom = h - 112,
        line = 27;
    let yy = y + 22 - state.scroll,
        total = 0,
        shownAny = false;
    rows.forEach(([a, b], k) => {
        const n = renderer.multilineCount(b, ww - 48, 'body', 99),
            extra = k === 0 ? 56 : 0,
            height = Math.max(145, 50 + n * line + extra);
        // An entry is drawn whole; only the first one in view may be cut, on screens too low to hold it.
        if (yy >= y && yy < bottom - 70 && (!shownAny || yy + 38 + n * line + extra <= bottom - 8)) {
            shownAny = true;
            ui.tag(a, x + 24, yy, palette.lime);
            const shown = Math.max(1, Math.min(n, Math.floor((bottom - 12 - extra - yy - 30) / line)));
            // A cut entry ends with an ellipsis on its last line.
            let text = b;
            if (shown < n) {
                const words = b.split(/\s+/);
                let lo = 1,
                    hi = words.length;
                while (lo < hi) {
                    const mid = (lo + hi + 1) >> 1;
                    if (renderer.multilineCount(words.slice(0, mid).join(' ') + ' …', ww - 48, 'body', 99) <= shown)
                        lo = mid;
                    else hi = mid - 1;
                }
                text = words.slice(0, lo).join(' ') + ' …';
            }
            ui.wrap(text, x + 24, yy + 30, ww - 48, palette.pale, line, shown);
            if (extra && yy + 38 + shown * line + 44 <= bottom - 8) {
                ui.button(
                    'source-licence',
                    'LEGGI LA LICENZA',
                    x + 24,
                    yy + 38 + shown * line,
                    220,
                    44,
                    () => window.open(LICENCE.url, '_blank', 'noopener,noreferrer'),
                    { aria: 'Apri la licenza ' + LICENCE.short + ' sul sito di Creative Commons' }
                );
            }
        }
        yy += height;
        total += height;
    });
    state.maxScroll = Math.max(0, total - (h - y - 145));
    // Where the four buttons do not fit side by side (1.61.2), they share the width of the panel with short names;
    // the network of the research (1.106.0) is reached from here too.
    const links = [
        ['source-pdf', 'DISPENSA DI MATEMATICA', 'MATEMATICA', 230, () => openPDF(1)],
        ['source-pdf-fis', 'DISPENSA DI FISICA', 'FISICA', 210, () => openPDF(1, 'fis')],
        ['source-model', 'DOSSIER GAIA', 'DOSSIER', 180, () => openTheory('gaia')],
        ['source-research', 'RETE DELLA RICERCA', 'RETE', 200, () => route('research')]
    ];
    if (x + 844 <= w - 36)
        links.reduce((at, [id, label, , bw, action]) => {
            ui.button(id, label, at, h - 88, bw, 39, action);
            return at + bw + 8;
        }, x);
    else {
        const need = links.map(l => renderer.textWidth(caseLabel(l[2]), 'mini') + 24),
            k = (ww - 16) / need.reduce((a, b) => a + b, 0);
        let at = x;
        links.forEach(([id, label, short, , action], i) => {
            const bw = need[i] * k;
            ui.button(id, short, at, h - 88, bw, 44, action, { aria: caseLabel(label) });
            at += bw + 8;
        });
    }
}
