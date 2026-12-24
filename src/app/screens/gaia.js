/** Nucleo di Gaia: the diagnosis of the planets and the worlds of synthesis. */
import { fittedRows } from '../../education/course-ui.js';
import { explorerMode } from '../../navigation/instruments.js';
import { color } from '../../renderer.js';
import { areaOf, UNIT_COUNT } from '../../scene/systems.js';
import { palette, theme } from '../../ui/toolkit.js';
import {
    diagnosis,
    OUTCOMES,
    REFERENCE_WORLDS,
    SIGNATURES,
    SOURCES as GAIA_SOURCES,
    VERDICTS
} from '../../worlds/biosignatures.js';
import { it as italian, planetPhysics, speciesCount } from '../../worlds/planet-physics.js';
import { modelText, SYNTHESIS_WORLDS } from '../../worlds/synthesis.js';
import { catalogue, renderer, ui } from '../core/context.js';
import { capital } from '../core/numbers.js';
import { state, store } from '../core/state.js';
import { moduleById } from '../core/units.js';
import { pagedTabs } from '../frame/pages.js';
import { title } from '../frame/title.js';
import { openChapter, route } from '../navigation/routes.js';
import { landed } from './orbit/physics.js';

/** Nucleo di Gaia: Lovelock's diagnosis of the planets the analyser of biosignatures has measured, beside
 * the Solar System worlds that calibrate it (src/worlds/biosignatures.js). With the explorer mode off every
 * planet is diagnosed and its surface is known. */
function gaiaDiagnoses() {
    const archive = !explorerMode(store.data),
        physics = planetPhysics(),
        out = [];
    for (let i = 0; i < UNIT_COUNT; i++) {
        const m = catalogue.modules[i];
        if (m && (archive || store.data.explore[String(i)]?.m?.includes('biofirme')))
            out.push({
                index: i,
                title: m.title,
                area: areaOf(i).name,
                ...diagnosis(physics[i], speciesCount(i), archive || landed(i))
            });
    }
    return out;
}

const OUTCOME_COLOR = {
    confermata: palette.lime,
    'nessuna-vita': palette.lime,
    superficie: palette.amber,
    'falso-negativo': palette.red,
    'falso-positivo': palette.red,
    'da-verificare': palette.muted
};

const VERDICT_COLOR = { probabile: palette.lime, incerta: palette.amber, assente: palette.dim };

/** Outcomes counted in the summary of the diagnosis. */
const OUTCOME_COUNTS = {
    confermata: n => n + (n === 1 ? ' diagnosi confermata' : ' diagnosi confermate'),
    superficie: n => n + ' con vita trovata oltre la diagnosi aperta',
    'falso-negativo': n => n + (n === 1 ? ' falso negativo' : ' falsi negativi'),
    'falso-positivo': n => n + (n === 1 ? ' falso positivo' : ' falsi positivi'),
    'nessuna-vita': n => n + ' senza vita in superficie'
};

const jmol = x => italian(x, x >= 100 ? 4 : 2) + ' J/mol';

const GAIA_INTRO =
    'Un pianeta abitato mantiene nella sua atmosfera gas che senza la vita reagirebbero fino all’equilibrio. Lovelock propose nel 1965 di cercare la vita misurando questo squilibrio chimico, che si esprime come energia libera disponibile per mole di atmosfera.';

const GAIA_WORLDS_NOTE =
    'Con l’oceano la Terra supera Marte di circa 17 volte. La sua sola atmosfera, con 1,5 J/mol, resta sotto Marte, il cui squilibrio è prodotto dalla luce ultravioletta: per riconoscere la vita conta quali gas coesistono, oltre a quanto vale lo squilibrio. Valori di Krissansen-Totton, Bergsman e Catling (2016).';

function gaiaSummary(list) {
    const count = f => list.filter(f).length,
        done = list.filter(d => d.outcome !== 'da-verificare');
    if (!list.length)
        return 'Nessun pianeta analizzato. Porta a bordo l’analizzatore di biofirme e apri i dati fisici di un pianeta in orbita: la sua firma atmosferica entra in questa diagnosi. Scendendo in superficie la diagnosi si confronta con le specie che vivono sul pianeta.';
    const head = explorerMode(store.data)
        ? `Pianeti analizzati con l’analizzatore di biofirme: ${list.length} su ${UNIT_COUNT}.`
        : `Modalità esploratore disattivata: la diagnosi riguarda tutti i ${list.length} pianeti e la loro superficie è già nota.`;
    const verdicts = Object.keys(VERDICTS)
        .map(v => `${VERDICTS[v]} ${count(d => d.verdict === v)}`)
        .join(', ');
    const outcomes = Object.entries(OUTCOME_COUNTS)
        .map(([o, f]) => [count(d => d.outcome === o), f])
        .filter(([n]) => n)
        .map(([n, f]) => f(n));
    return `${head} Verdetti dell’atmosfera: ${verdicts}. Confrontati con la superficie: ${done.length}${outcomes.length ? ' (' + outcomes.join(', ') + ')' : ''}.`;
}

/** The scale of the disequilibrium of the reference worlds, one bar each. */
function worldsBlocks({ mobile, tx, tw, para, blocks, x, ww }) {
    const nameW = mobile ? 0 : 230,
        barX = tx + nameW + (mobile ? 0 : 14),
        valueW = 110,
        barW = tw - nameW - (mobile ? 0 : 14) - valueW,
        lo = -4,
        hi = 4;
    para(
        'Scala logaritmica da 0,0001 a 10.000 J/mol: ogni tacca è un fattore 10.',
        palette.dim,
        mobile ? tx : barX,
        mobile ? tw : tw - nameW - 14,
        6
    );
    for (const r of REFERENCE_WORLDS) {
        const top = mobile ? 22 : 0;
        blocks.push({
            h: top + 22,
            keep: true,
            draw: y => {
                ui.text(r.name, tx, y + 2, mobile ? 'micro' : 'mini', r.life ? palette.lime : palette.pale);
                const by = y + top + 4,
                    frac = (Math.log10(r.phi) - lo) / (hi - lo);
                renderer.rect(barX, by, barW, 10, color(theme.line, 0.9));
                for (let k = 1; k < hi - lo; k++)
                    renderer.rect(barX + (barW * k) / (hi - lo), by - 2, 1, 14, color(theme.hover, 1));
                renderer.rect(barX, by, Math.max(3, barW * frac), 10, r.life ? palette.lime : palette.cyan);
                ui.text(jmol(r.phi), x + ww - 16, y + top + 1, 'micro', palette.pale, { align: 'right' });
            }
        });
        para('Causa: ' + r.cause + '.', palette.muted, mobile ? tx : barX, mobile ? tw : tw - nameW - 14, 12);
    }
}

/** The five signatures, each with its criterion and the planets where it was read. */
function signatureBlocks({ list, blocks, tx, x, ww, para, tw }) {
    for (const [id, sg] of Object.entries(SIGNATURES)) {
        const n = list.filter(d => d.signature === id).length;
        blocks.push({
            h: 24,
            keep: true,
            draw: y => {
                ui.text(sg.name, tx, y, 'mini', palette.pale);
                ui.text(VERDICTS[sg.verdict].toUpperCase(), x + ww - 16, y + 1, 'micro', VERDICT_COLOR[sg.verdict], {
                    align: 'right'
                });
            }
        });
        para(capital(sg.gases) + '. ' + sg.reading, palette.muted, tx, tw, 0);
        para('Fonte: ' + sg.source + '. Pianeti analizzati con questa firma: ' + n + '.', palette.dim, tx, tw, 14);
    }
}

/** The three worlds of synthesis; the world shown is recorded as visited (gaiaUI). */
function synthesisBlocks({ tw, para, blocks, mobile, tx, x, ww }) {
    // The three worlds of synthesis; the world shown is recorded as visited (gaiaUI).
    const chosen = SYNTHESIS_WORLDS.find(v => v.id === state.gaiaWorld) || SYNTHESIS_WORLDS[0],
        visited = store.data.atlas.core || [],
        bw = Math.min(200, (tw - 16) / 3);
    para(
        `Tre mondi di sintesi, dove il modello fisico del sito e la diagnosi di Lovelock si incontrano. Visitati: ${visited.length} di ${SYNTHESIS_WORLDS.length}.`,
        palette.pale
    );
    blocks.push({
        h: 48,
        draw: y =>
            SYNTHESIS_WORLDS.forEach((v, k) => {
                ui.button(
                    'gaia-world-' + v.id,
                    v.id === 'archeano' ? (mobile ? 'ARCHEANO' : 'TERRA ARCHEANA') : v.name.toUpperCase(),
                    tx + k * (bw + 8),
                    y,
                    bw,
                    36,
                    () => {
                        state.gaiaWorld = v.id;
                        state.gaiaPage = 0;
                    },
                    { active: chosen.id === v.id, aria: 'Visita ' + v.name }
                );
            })
    });
    blocks.push({
        h: 26,
        keep: true,
        draw: y => ui.text(chosen.name + ' · ' + chosen.era, tx, y, 'mini', palette.lime)
    });
    for (const [label, value] of chosen.rows) para(label + ': ' + value + '.', palette.muted, tx, tw, 2);
    const heading = t => blocks.push({ h: 30, keep: true, draw: y => ui.text(t, tx, y + 8, 'micro', palette.pale) });
    heading('IL MODELLO DEL SITO');
    para(modelText(chosen.id));
    heading('LA LETTURA DI LOVELOCK');
    para(chosen.reading);
    heading('CAPITOLI COLLEGATI');
    for (const id of chosen.units) {
        const m = moduleById(id);
        if (!m) continue;
        const rows = fittedRows(renderer, [m.title], tw - 104, 'micro').filter(Boolean);
        blocks.push({
            h: Math.max(rows.length * 18, 32) + 8,
            draw: y => {
                rows.forEach((row, i) => ui.text(row, tx, y + i * 18, 'micro', palette.muted));
                ui.button('gaia-chapter-' + id, 'LIBRO', x + ww - 16 - 92, y - 4, 92, 32, () => openChapter(id), {
                    aria: 'Leggi il capitolo «' + m.title + '»'
                });
            }
        });
    }
    para('Fonti: ' + chosen.source + '.', palette.dim);
}

/** The planets measured so far, with the verdict of the diagnosis. */
function diagnosisBlocks({ list, mobile, lines, tw, blocks, line, tx, x, ww }) {
    for (const d of list) {
        const verdictW = mobile ? 0 : 200,
            head = lines(d.title + ' · ' + d.area, tw - verdictW),
            text = lines(SIGNATURES[d.signature].name + '. ' + capital(OUTCOMES[d.outcome]) + '.');
        // One planet is one block: its name, the verdict of the atmosphere and the outcome at the surface.
        blocks.push({
            h: (head.length + text.length + (mobile ? 1 : 0)) * line + 10,
            draw: y => {
                head.forEach((r, k) => ui.text(r, tx, y + k * line, 'micro', palette.pale));
                let yy = y + head.length * line;
                if (mobile) {
                    ui.text(VERDICTS[d.verdict], tx, yy, 'micro', VERDICT_COLOR[d.verdict]);
                    yy += line;
                } else
                    ui.text(VERDICTS[d.verdict], x + ww - 16, y, 'micro', VERDICT_COLOR[d.verdict], {
                        align: 'right'
                    });
                text.forEach((r, k) => ui.text(r, tx, yy + k * line, 'micro', OUTCOME_COLOR[d.outcome]));
            }
        });
    }
}

/** Blocks of the current tab, each with its height and a draw function. Text is split into lines, so a
 * page can end inside a paragraph on short screens; a block marked `keep` stays with the next one. */
function gaiaBlocks(tab, list, x, ww, mobile) {
    const line = 18,
        blocks = [],
        tx = x + 16,
        tw = ww - 32;
    const lines = (t, w = tw) => fittedRows(renderer, [t], w, 'micro').filter(Boolean);
    const para = (t, c = palette.muted, at = tx, w = tw, gap = 10) => {
        const rows = lines(t, w);
        rows.forEach((r, k) =>
            blocks.push({ h: line + (k === rows.length - 1 ? gap : 0), draw: y => ui.text(r, at, y, 'micro', c) })
        );
    };
    if (tab === 'mondi') {
        para(GAIA_INTRO, palette.pale);
        worldsBlocks({ mobile, tx, tw, para, blocks, x, ww });
        para(GAIA_WORLDS_NOTE);
    } else if (tab === 'firme') {
        para(
            'Cinque firme atmosferiche, ognuna con il criterio pubblicato che la interpreta. Il verdetto viene dalla sola atmosfera; la discesa in superficie dice se era giusto.',
            palette.pale
        );
        signatureBlocks({ list, blocks, tx, x, ww, para, tw });
    } else if (tab === 'sintesi') {
        synthesisBlocks({ tw, para, blocks, mobile, tx, x, ww });
    } else {
        para(gaiaSummary(list), palette.pale);
        diagnosisBlocks({ list, mobile, lines, tw, blocks, line, tx, x, ww });
    }
    return blocks;
}

export function gaiaUI() {
    const w = renderer.w,
        h = renderer.h,
        mobile = w < 850,
        short = h < 700,
        list = gaiaDiagnoses();
    title(
        'DIARIO ▸ NAVE ▸ NUCLEO DI GAIA',
        'Il Nucleo di Gaia',
        short
            ? ''
            : mobile
              ? 'La diagnosi di Lovelock.'
              : 'La diagnosi di Lovelock, dall’atmosfera alla superficie dei pianeti.'
    );
    // A world of synthesis counts as visited once it is shown.
    if (state.gaiaTab === 'sintesi') {
        const id = (state.gaiaWorld ||= SYNTHESIS_WORLDS[0].id),
            core = (store.data.atlas.core ||= []);
        if (!core.includes(id)) {
            core.push(id);
            store.save();
        }
    }
    pagedTabs(
        'gaia',
        'del Nucleo di Gaia',
        [
            ['mondi', 'MONDI DI RIFERIMENTO', 'MONDI'],
            ['firme', 'FIRME ATMOSFERICHE', 'FIRME'],
            ['diagnosi', 'DIAGNOSI'],
            ['sintesi', 'MONDI DI SINTESI', 'SINTESI']
        ],
        'gaiaTab',
        'gaiaPage',
        (tab, x, ww, mobile) => gaiaBlocks(tab, list, x, ww, mobile)
    );
    const bw = mobile ? (w - 48) / 2 : 220;
    ui.button('gaia-ship', mobile ? 'NAVE' : 'TORNA ALLA NAVE', mobile ? 18 : 35, h - 88, bw, 39, () => route('ship'));
    ui.button(
        'gaia-journal',
        mobile ? 'DIARIO' : 'DIARIO DI ESPLORAZIONE',
        mobile ? 30 + bw : 267,
        h - 88,
        bw,
        39,
        () => {
            state.journalTab = 'explore';
            state.scroll = 0;
            route('journal');
        }
    );
}

export function gaiaText() {
    const list = gaiaDiagnoses();
    return [
        'Il Nucleo di Gaia. ' + GAIA_INTRO,
        'Mondi di riferimento, energia libera disponibile: ' +
            REFERENCE_WORLDS.map(r => `${r.name} ${jmol(r.phi)}, per ${r.cause}`).join('; ') +
            '. ' +
            GAIA_WORLDS_NOTE,
        'Firme atmosferiche: ' +
            Object.values(SIGNATURES)
                .map(sg => `${sg.name}, ${VERDICTS[sg.verdict]}: ${sg.gases}. ${sg.reading} Fonte: ${sg.source}.`)
                .join(' '),
        'Diagnosi. ' +
            gaiaSummary(list) +
            ' ' +
            list
                .map(
                    d =>
                        `${d.title}: ${SIGNATURES[d.signature].name.toLowerCase()}, ${VERDICTS[d.verdict]}, ${OUTCOMES[d.outcome]}.`
                )
                .join(' '),
        'Mondi di sintesi, visitati ' +
            (store.data.atlas.core || []).length +
            ' di ' +
            SYNTHESIS_WORLDS.length +
            '. ' +
            SYNTHESIS_WORLDS.map(
                v =>
                    `${v.name}, ${v.era}: ${v.rows.map(([a, b]) => a + ' ' + b).join('; ')}. ${modelText(v.id)} ${v.reading}`
            ).join(' '),
        'Fonti: ' + GAIA_SOURCES.join(' ')
    ].join(' ');
}
