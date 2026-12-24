/** The research outpost of an area: what has been done and what is left. */
import { fittedRows } from '../../education/course-ui.js';
import { LAB_STAGE, outpostReport, PATH_STEPS } from '../../navigation/outposts.js';
import { ARM_NAMES } from '../../navigation/regions.js';
import { C } from '../../ui/toolkit.js';
import { chapterSections, expeditionLists, passages, renderer, ui } from '../core/context.js';
import { capital } from '../core/numbers.js';
import { state, store } from '../core/state.js';
import { modulesByPlanet, sectorColors, selected } from '../core/units.js';
import { pagedTabs, textBlocks } from '../frame/pages.js';
import { levelTrail, title } from '../frame/title.js';
import { enterPlanet, enterSystem, openChapter, openCourse, route } from '../navigation/routes.js';
import { expeditionStatus } from './orbit/expeditions.js';

export const outpostOf = area =>
    outpostReport(area, modulesByPlanet(), store.data, { lists: expeditionLists, sections: chapterSections, passages });

const pathLine = u =>
    u.path.completed ? 'Percorso guidato completato' : `Percorso guidato: tappa ${u.path.stage + 1} di ${PATH_STEPS}`;

const chapterLine = u =>
    u.chapter ? `Capitolo: ${u.chapter.read} di ${u.chapter.total} sezioni lette` : 'Senza capitolo nel libro';

function outpostIntro(r) {
    const t = r.totals;
    return (
        (r.built
            ? `Avamposto costruito: ${t.done === 1 ? 'una spedizione completata' : t.done + ' spedizioni completate'} su ${t.available} nell’area.`
            : 'Cantiere: l’avamposto si costruisce completando la prima spedizione di un pianeta dell’area. Il riepilogo è già consultabile.') +
        ` L’area «${r.name}» ha ${r.units.length} unità.`
    );
}

function outpostBlocks(r, tab, x, ww, mobile) {
    // The status of the outpost opens the first tab; the other tabs start with their own totals.
    const tx = x + 16,
        tw = ww - 32,
        t = r.totals,
        blocks = tab === 'unita' ? textBlocks(outpostIntro(r), r.built ? C.lime : C.pale, tx, tw) : [];
    if (tab === 'unita') {
        blocks.push(
            ...textBlocks(
                `Sezioni lette nei capitoli dell’area: ${t.sectionsRead} di ${t.sections}. Percorsi guidati completati: ${t.paths} di ${r.units.length}. Ogni percorso ha il suo laboratorio alla terza tappa.`,
                C.muted,
                tx,
                tw
            )
        );
        r.units.forEach((u, k) => {
            const head = fittedRows(renderer, [k + 1 + '. ' + u.title], tw, 'micro')
                    .filter(Boolean)
                    .slice(0, 2),
                bw = Math.min(150, (tw - 16) / 3);
            blocks.push({
                h: head.length * 18 + 36 + 46,
                draw: y => {
                    head.forEach((row, i) => ui.text(row, tx, y + i * 18, 'micro', C.pale));
                    const yy = y + head.length * 18;
                    ui.text(
                        chapterLine(u),
                        tx,
                        yy,
                        'micro',
                        u.chapter && u.chapter.read === u.chapter.total ? C.lime : C.muted
                    );
                    ui.text(pathLine(u), tx, yy + 18, 'micro', u.path.completed ? C.lime : C.muted);
                    if (u.chapter) {
                        ui.button('outpost-book-' + u.index, 'LIBRO', tx, yy + 40, bw, 34, () => openChapter(u.unit), {
                            small: true
                        });
                        ui.buttons.at(-1).label = 'Leggi il capitolo «' + u.title + '»';
                    }
                    ui.button(
                        'outpost-lab-' + u.index,
                        'LABORATORIO',
                        tx + bw + 8,
                        yy + 40,
                        bw,
                        34,
                        () => openCourse(u.unit, LAB_STAGE),
                        { small: true }
                    );
                    ui.buttons.at(-1).label = 'Apri il laboratorio del percorso «' + u.title + '»';
                    ui.button(
                        'outpost-planet-' + u.index,
                        'PIANETA',
                        tx + 2 * (bw + 8),
                        yy + 40,
                        bw,
                        34,
                        () => enterPlanet(u.index),
                        { small: true }
                    );
                    ui.buttons.at(-1).label = 'Vai in orbita al pianeta «' + u.title + '»';
                }
            });
        });
    } else if (tab === 'spedizioni') {
        blocks.push(
            ...textBlocks(
                `Spedizioni completate nell’area: ${t.done} di ${t.available}. Esercizi del libro e domande dei percorsi risolti: ${t.solved} di ${t.exercises}.` +
                    (r.built ? '' : ' La prima spedizione completata costruisce l’avamposto.'),
                r.built ? C.lime : C.pale,
                tx,
                tw
            )
        );
        r.units.forEach((u, k) => {
            const head = fittedRows(renderer, [k + 1 + '. ' + u.title], tw - 104, 'micro').filter(Boolean);
            blocks.push({
                h: Math.max(head.length * 18, 32) + u.expeditions.length * 18 + 12,
                draw: y => {
                    head.forEach((row, i) => ui.text(row, tx, y + i * 18, 'micro', C.pale));
                    ui.button(
                        'outpost-exp-' + u.index,
                        'APRI',
                        x + ww - 16 - 92,
                        y - 4,
                        92,
                        32,
                        () => {
                            enterPlanet(u.index);
                            state.expeditionsFor = u.index;
                            state.physicsFor = null;
                        },
                        { small: true }
                    );
                    ui.buttons.at(-1).label = 'Apri le spedizioni del pianeta «' + u.title + '»';
                    const yy = y + Math.max(head.length * 18, 32);
                    u.expeditions.forEach((e, i) =>
                        ui.text(
                            capital(e.place) + ': ' + expeditionStatus(e),
                            tx + 12,
                            yy + i * 18,
                            'micro',
                            e.done ? C.lime : e.kind === 'attesa' ? C.dim : C.muted
                        )
                    );
                }
            });
        });
    } else {
        blocks.push(
            ...textBlocks(
                `Pianeti misurati con gli strumenti di bordo: ${t.measured} di ${r.units.length}. Pianeti visitati in superficie: ${t.landed}. Specie registrate: ${t.species}.`,
                C.pale,
                tx,
                tw
            )
        );
        blocks.push(
            ...textBlocks(
                r.routes.length
                    ? `Passaggi aperti verso altre aree: ${r.routes.length}; ancora chiusi: ${r.closed}.`
                    : `Nessun passaggio aperto verso altre aree; passaggi ancora chiusi: ${r.closed}. Si aprono leggendo le sezioni con i rimandi e completando i percorsi.`,
                C.muted,
                tx,
                tw
            )
        );
        for (const p of r.routes) {
            const label = (p.kind === 'salto' ? 'Porta di salto verso «' : 'Corsia verso «') + p.name + '»',
                rows = fittedRows(renderer, [label], tw - 104, 'micro')
                    .filter(Boolean)
                    .slice(0, 2);
            blocks.push({
                h: Math.max(rows.length * 18, 32) + 10,
                draw: y => {
                    rows.forEach((row, i) =>
                        ui.text(row, tx, y + i * 18, 'micro', p.kind === 'salto' ? C.amber : C.cyan)
                    );
                    ui.button(
                        'outpost-route-' + p.to,
                        'VAI',
                        x + ww - 16 - 92,
                        y - 4,
                        92,
                        32,
                        () => enterSystem(p.to),
                        {
                            small: true
                        }
                    );
                    ui.buttons.at(-1).label = 'Vai al sistema «' + p.name + '»';
                }
            });
        }
    }
    return blocks;
}

export function outpostUI() {
    const w = renderer.w,
        h = renderer.h,
        mobile = w < 850,
        short = h < 700,
        r = outpostOf(state.system),
        m = selected(),
        tint = sectorColors[r.sector];
    title(
        levelTrail(m, [['AVAMPOSTO', null]]),
        r.built ? 'Avamposto di ricerca' : 'Cantiere dell’avamposto',
        short ? '' : mobile ? r.name + '.' : `«${r.name}»: capitoli, laboratori, spedizioni e rotte dell’area.`
    );
    pagedTabs(
        'outpost',
        'dell’avamposto',
        [
            ['unita', 'UNITÀ DELL’AREA', 'UNITÀ'],
            ['spedizioni', 'SPEDIZIONI'],
            ['rotte', 'ESPLORAZIONE', 'ROTTE']
        ],
        'outpostTab',
        'outpostPage',
        (tab, x, ww, mob) => outpostBlocks(r, tab, x, ww, mob),
        tint
    );
    const bw = mobile ? (w - 60) / 3 : 220;
    ui.button(
        'outpost-system',
        mobile ? 'SISTEMA' : 'TORNA AL SISTEMA',
        mobile ? 18 : 35,
        h - 88,
        bw,
        39,
        () => enterSystem(state.system),
        { small: mobile }
    );
    ui.button(
        'outpost-region',
        mobile ? 'REGIONE' : 'REGIONE DEL BRACCIO',
        mobile ? 30 + bw : 267,
        h - 88,
        bw,
        39,
        () => route('region'),
        { small: mobile }
    );
    ui.buttons.at(-1).label = 'Apri la regione del braccio della ' + ARM_NAMES[r.sector];
    ui.button(
        'outpost-journal',
        mobile ? 'DIARIO' : 'DIARIO DI ESPLORAZIONE',
        mobile ? 42 + 2 * bw : 499,
        h - 88,
        bw,
        39,
        () => {
            state.journalTab = 'explore';
            state.scroll = 0;
            route('journal');
        },
        { small: mobile }
    );
}

export function outpostText() {
    const r = outpostOf(state.system),
        t = r.totals;
    return [
        `${r.built ? 'Avamposto di ricerca' : 'Cantiere dell’avamposto'} dell’area «${r.name}». ${outpostIntro(r)}`,
        `Sezioni lette: ${t.sectionsRead} di ${t.sections}; percorsi guidati completati: ${t.paths} di ${r.units.length}.`,
        ...r.units.map(
            (u, k) =>
                `${k + 1}. ${u.title}: ${chapterLine(u).toLowerCase()}; ${pathLine(u).toLowerCase()}; spedizioni ${u.expeditions.map(e => e.place + ' ' + expeditionStatus(e)).join(', ')}.`
        ),
        `Esercizi e domande risolti: ${t.solved} di ${t.exercises}. Pianeti misurati: ${t.measured}; visitati in superficie: ${t.landed}; specie registrate: ${t.species}.`,
        r.routes.length
            ? 'Passaggi aperti: ' +
              r.routes
                  .map(p => (p.kind === 'salto' ? 'porta di salto verso «' : 'corsia verso «') + p.name + '»')
                  .join(', ') +
              `. Ancora chiusi: ${r.closed}.`
            : `Nessun passaggio aperto; ancora chiusi: ${r.closed}.`
    ].join(' ');
}
