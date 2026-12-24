/** ARGOMENTI: the units with their search, and the card of a unit. */
import { docOf } from '../../documents.js';
import {
    elenco as elencoArgomenti,
    fatto as fattoUnita,
    quota as quotaUnita,
    sezioni as sezioniArgomenti
} from '../../navigation/argomenti.js';
import { unitStatus } from '../../navigation/atlas-model.js';
import { knownScope } from '../../quiz/banche.js';
import { clamp } from '../../renderer/math.js';
import { areaOf, AREAS, UNIT_COUNT } from '../../scene/systems.js';
import { palette } from '../../ui/toolkit.js';
import { book, catalogue, education, fogli, moduleShelf, renderer, ui } from '../core/context.js';
import { state, store } from '../core/state.js';
import { fitText, wrapClipText } from '../core/text.js';
import { coverage, moduleById, sectorColors, sectors, selected, selectIndex } from '../core/units.js';
import { title } from '../frame/title.js';
import { startEdit } from '../input/editing.js';
import { openChapter, openCourse, openPDF, openTheory, route } from '../navigation/routes.js';
import { banche, openSimulation } from './console/bank.js';
import { planetsState } from './journal/progress.js';

/** Search, paths and console of the simulations on one row. */
function drawSearchRow({ mobile, ww, x, top }) {
    // The console of the simulations sits beside the search, where a student looks for what to do next (2.1.0).
    const pathsW = mobile ? 96 : 150,
        simW = mobile ? 110 : 170,
        searchW = ww - pathsW - simW - 16;
    ui.button(
        'search',
        education.short(
            mobile ? state.query || 'CERCA' : 'CERCA: ' + (state.query || 'argomento o codice'),
            searchW - 18,
            'mini'
        ),
        x,
        top,
        searchW,
        42,
        () => startEdit('search'),
        { active: state.editing === 'search' }
    );
    ui.button('open-paths', 'PERCORSI', x + searchW + 8, top, pathsW, 42, () => route('paths'));
    ui.button(
        'open-terminal',
        mobile ? 'SIMULA' : 'SIMULAZIONI',
        x + searchW + pathsW + 16,
        top,
        simW,
        42,
        () => route('terminale'),
        { aria: 'Apri la console delle simulazioni' }
    );
}

/** One tile for each unit. */
function drawTiles({ items, per, x, cols, tileW, mobile }) {
    items.slice(state.catalogPage * per, (state.catalogPage + 1) * per).forEach((m, i) => {
        const xx = x + (i % cols) * (tileW + 12),
            yy = 348 + Math.floor(i / cols) * 94;
        ui.panel(xx, yy, tileW, 82, sectorColors[m.sector], m.planetIndex === state.selected ? 0.82 : 0.55);
        ui.text(
            /^\d/.test(m.code) ? 'M' + m.code : m.code,
            xx + (mobile ? 12 : 14),
            yy + (mobile ? 12 : 14),
            mobile ? 'body' : 'sub',
            sectorColors[m.sector]
        );
        const tx = mobile ? xx + 56 : xx + 66,
            tw = tileW - (tx - xx) - 54;
        if (mobile) wrapClipText(m.title, tx, yy + 10, tw, 'mini', palette.pale, 2);
        else wrapClipText(m.title, tx, yy + 13, tw, 'body', palette.pale, 1);
        ui.text(
            fitText(
                (sectors[m.sector] + ' · ' + areaOf(m.planetIndex).name).toUpperCase(),
                tw,
                'micro',
                mobile ? 0 : 0.4
            ),
            tx,
            mobile ? yy + 56 : yy + 50,
            'micro',
            palette.muted,
            { track: mobile ? 0 : 0.4 }
        );
        const chapter = !!book?.has(m.id),
            go = () => {
                if (chapter) openChapter(m.id);
                else if (m.curriculum) openCourse(m.id);
                else {
                    selectIndex(m.planetIndex);
                    route('briefing');
                }
            };
        ui.button('catalog-unit-' + m.id, '▸', xx + tileW - 44, yy + 24, 32, 32, go, {
            aria: (chapter ? 'Leggi il capitolo ' : 'Apri l’unità ') + m.title
        });
        ui.buttons.push({
            id: 'catalog-row-' + m.id,
            label: m.title + ', ' + sectors[m.sector] + ', area ' + areaOf(m.planetIndex).name,
            x: xx,
            y: yy,
            w: tileW - 50,
            h: 82,
            action: go
        });
    });
}

export function catalogueUI() {
    const w = renderer.w,
        h = renderer.h,
        mobile = w < 850;
    // 3.1.0: con i fogli l'elenco scorre intero, per aree, e sul telefono i comandi salgono sotto il titolo.
    const list = !!fogli?.attivi,
        x = mobile ? 16 : 34,
        ww = w - 2 * x,
        top = list && mobile ? 176 : 245;
    drawSearchRow({ mobile, ww, x, top });
    const bw = (ww - 20) / 5;
    ['TUTTE', 'MATEMATICA', 'FISICA', 'CHIMICA', 'BIOLOGIA'].forEach((t, i) =>
        ui.button(
            'filter-' + i,
            mobile ? ['TUTTE', 'MAT', 'FIS', 'CHI', 'BIO'][i] : t,
            x + i * (bw + 5),
            top + 53,
            bw,
            32,
            () => {
                state.sector = i - 1;
                state.catalogPage = 0;
            },
            { active: state.sector === i - 1 }
        )
    );
    const items = catalogue.modules.filter(
        m =>
            (state.sector < 0 || m.sector === state.sector) &&
            (m.title + ' ' + m.code + ' ' + sectors[m.sector] + ' ' + m.description)
                .toLocaleLowerCase('it')
                .includes(state.query.toLocaleLowerCase('it'))
    );
    // 1.106.0: the title says what the filter and the search show.
    title(
        'ARGOMENTI',
        state.sector < 0 && !state.query
            ? 'Tutte le ' + UNIT_COUNT + ' unità'
            : `${state.sector < 0 ? 'Tutte le discipline' : sectors[state.sector]}: ${items.length} unità${state.query ? ' per «' + state.query + '»' : ''}`,
        state.sector === 3 && !(list && mobile)
            ? 'Il settore di biologia è un percorso di astrobiologia: completa il programma di scienze naturali e ne tratta soltanto una parte.'
            : list
              ? mobile
                  ? ''
                  : 'Le unità per area, nell’ordine di studio; la barra dice quanto ne hai fatto.'
              : 'Cerca per nome o filtra per disciplina. Ogni scheda indica l’area della mappa a cui appartiene.'
    );
    if (list) {
        topicsSheet(items, { x, y: top + 96, w: ww, h: h - 44 - top - 96 });
        return;
    }
    const cols = mobile ? 1 : w > 1400 ? 3 : 2,
        rows = Math.max(1, Math.floor((h - 449) / 94)),
        per = cols * rows,
        pages = Math.max(1, Math.ceil(items.length / per));
    state.catalogPage = clamp(state.catalogPage, 0, pages - 1);
    const tileW = (ww - (cols - 1) * 12) / cols;
    drawTiles({ items, per, x, cols, tileW, mobile });
    ui.button('catalog-prev', 'PRECEDENTI', x, h - 85, 126, 36, () => state.catalogPage--, {
        disabled: state.catalogPage === 0
    });
    ui.button('catalog-next', 'SUCCESSIVE', w - 160, h - 85, 126, 36, () => state.catalogPage++, {
        disabled: state.catalogPage >= pages - 1
    });
    // On phones the count stands above the two buttons, which it covered (1.104.3).
    ui.text(
        `${items.length} RISULTATI · ${state.catalogPage + 1}/${pages}`,
        w / 2,
        mobile ? h - 106 : h - 72,
        'micro',
        palette.muted,
        { align: 'center' }
    );
}

/** The units grouped by area in a sheet that scrolls (3.1.0). */
function topicsSheet(items, rect) {
    const P = planetsState(),
        wanted = new Map(items.map(m => [m.planetIndex, m]));
    const key = [
        state.sector,
        state.query,
        selected().id,
        store.data.updatedAt,
        store.data.read.length,
        moduleShelf?.index ? 1 : 0
    ].join('|');
    fogli.mostra(
        'argomenti',
        rect,
        key,
        () =>
            elencoArgomenti(
                sezioniArgomenti(AREAS, i => {
                    const m = wanted.get(i);
                    if (!m) return null;
                    const stato = unitStatus(m, store.data).code;
                    return {
                        id: m.id,
                        codice: /^\d/.test(m.code) ? 'M' + m.code : m.code,
                        titolo: m.title,
                        stato,
                        quota: quotaUnita(P[i], stato),
                        fatto: fattoUnita(P[i], stato),
                        capitolo: !!book?.has(m.id)
                    };
                }),
                { discipline: sectors, scelta: selected().id, vuoto: 'Nessuna unità corrisponde alla ricerca.' }
            ),
        {
            classe: 'f-elenco',
            scala: renderer.readingScale || 1,
            etichetta: 'Elenco delle unità',
            azione: d => {
                const m = moduleById(d.unita);
                if (!m) return;
                if (d.azione === 'capitolo') openChapter(m.id);
                else if (m.curriculum) openCourse(m.id);
                else {
                    selectIndex(m.planetIndex);
                    route('briefing');
                }
            }
        }
    );
}

export function briefingUI() {
    const m = selected(),
        w = renderer.w,
        h = renderer.h,
        mobile = w < 850;
    ui.tag('DOSSIER / ' + sectors[m.sector].toUpperCase(), 24, 110, palette.lime);
    ui.wrap(m.title, 24, 139, w - 48, palette.pale, 28, 2, mobile ? 'body' : 'sub');
    ui.text(coverage(m), 24, 207, 'micro', palette.muted);
    const x = mobile ? 18 : Math.max(40, (w - 1050) / 2),
        ww = mobile ? w - 36 : Math.min(1050, w - 80),
        rect = { x, y: 245, w: ww, h: h - 357 - (mobile && h >= 600 ? 48 : 0) };
    ui.panel(rect.x, rect.y, rect.w, rect.h, sectorColors[m.sector], 0.94);
    education.select(m.id);
    const d = education.definition;
    education.readingUI(
        ui,
        [
            d.narrativeStatus,
            ...d.objectives,
            'Ambito: ' + d.scope + '. Nucleo guidato: non esaurisce tutti i sottotemi del programma.',
            'Prerequisiti consigliati: ' +
                (d.prerequisites.map(id => moduleById(id)?.title || id).join('; ') || 'nessuno') +
                '. La navigazione è libera.'
        ],
        rect,
        'OBIETTIVI E COPERTURA'
    );
    // The fourth button appears once the register says this unit has a bank of templates (2.1.0).
    banche.register().catch(() => {});
    const simulabile = knownScope(banche.registerData, m.id),
        cols = simulabile ? 4 : 3;
    const per = mobile && h >= 600 ? 2 : cols,
        bw = (ww - 8 * (per - 1)) / per,
        by = h - 95 - (per < cols ? 48 : 0),
        at = i => [x + (i % per) * (bw + 8), by + Math.floor(i / per) * 48];
    ui.button('brief-course', 'PERCORSO 3D', ...at(0), bw, 40, () => openCourse(m.id), { active: true });
    ui.button('brief-read', m.lesson ? 'TEORIA ORIGINALE' : 'SPIEGAZIONI', ...at(1), bw, 40, () =>
        m.lesson ? openTheory(m.id) : openCourse(m.id, 1)
    );
    ui.button('brief-source', 'DISPENSA PDF', ...at(2), bw, 40, () => openPDF(m.source.pdfPages[0], docOf(m.source)), {
        disabled: !m.source
    });
    // 2.2.0: il pulsante dice che la prova è di questa unità, perché l'altra strada è la disciplina intera.
    if (simulabile) {
        ui.button(
            'brief-sim',
            mobile ? 'PROVA L’UNITÀ' : 'PROVA DI QUESTA UNITÀ',
            ...at(3),
            bw,
            40,
            () => openSimulation(m.id),
            { aria: 'Prova di questa unità: venti quesiti estratti dai suoi modelli' }
        );
    }
}
