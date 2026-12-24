/** The progress along the arm of a discipline. */
import { fittedRows } from '../../education/course-ui.js';
import { ARM_NAMES, regionReport } from '../../navigation/regions.js';
import { color } from '../../renderer.js';
import { AREAS } from '../../scene/systems.js';
import { C, T } from '../../ui/toolkit.js';
import { chapterSections, expeditionLists, passages, renderer, ui } from '../core/context.js';
import { state, store } from '../core/state.js';
import { modulesByPlanet, sectorColors } from '../core/units.js';
import { pagedTabs, textBlocks } from '../frame/pages.js';
import { title } from '../frame/title.js';
import { enterSystem, route } from '../navigation/routes.js';

/** Regions of the galaxy (src/navigation/regions.js): the progress along one discipline arm. */
const regionOf = sector =>
    regionReport(sector, modulesByPlanet(), store.data, {
        lists: expeditionLists,
        sections: chapterSections,
        passages
    });

function regionSummary(r) {
    const t = r.totals;
    return (
        `Il braccio della ${r.name} ha ${t.areas} aree e ${t.units} unità, disposte dal nucleo verso l’esterno nell’ordine di studio. Avamposti costruiti: ${t.built} di ${t.areas}. Spedizioni completate: ${t.done} di ${t.available}.` +
        (t.sections ? ` Sezioni lette: ${t.sectionsRead} di ${t.sections}.` : '') +
        ` Percorsi guidati completati: ${t.paths} di ${t.units}.`
    );
}

const areaLine = a =>
    (a.built ? 'Avamposto costruito' : 'Cantiere') +
    `; spedizioni ${a.totals.done} di ${a.totals.available}` +
    (a.totals.sections ? `; sezioni lette ${a.totals.sectionsRead} di ${a.totals.sections}` : '');

const cloudShare = r =>
    `Stelle brillanti aggiunte intorno alla nube del braccio: ${Math.round(r.cloud.share * 100)}% di quelle che arricchiscono le cinque nubi della galassia.`;

function regionBlocks(r, tab, x, ww, mobile) {
    const tx = x + 16,
        tw = ww - 32,
        blocks = [];
    if (tab === 'aree') {
        blocks.push(...textBlocks(regionSummary(r), C.pale, tx, tw));
        r.areas.forEach((a, k) => {
            const head = fittedRows(renderer, [k + 1 + '. ' + a.name], tw, 'micro').filter(Boolean),
                line = fittedRows(renderer, [areaLine(a)], tw, 'micro').filter(Boolean),
                bw = Math.min(150, (tw - 8) / 2);
            const T0 = a.totals,
                share =
                    (T0.available ? T0.done / T0.available : 0) * (T0.sections ? 0.5 : 1) +
                    (T0.sections ? (0.5 * T0.sectionsRead) / T0.sections : 0);
            blocks.push({
                h: (head.length + line.length) * 18 + 56,
                draw: y => {
                    head.forEach((row, i) => ui.text(row, tx, y + i * 18, 'micro', C.pale));
                    // The bar of the area (3.1.0): expeditions and sections read, half each.
                    renderer.roundRect(tx, y + (head.length + line.length) * 18 + 2, tw, 4, 2, color(T.line, 1));
                    if (share > 0)
                        renderer.roundRect(
                            tx,
                            y + (head.length + line.length) * 18 + 2,
                            Math.max(4, tw * share),
                            4,
                            2,
                            sectorColors[r.sector ?? AREAS[a.area].sector]
                        );
                    line.forEach((row, i) =>
                        ui.text(row, tx, y + (head.length + i) * 18, 'micro', a.built ? C.lime : C.muted)
                    );
                    const yy = y + (head.length + line.length) * 18 + 14;
                    ui.button('region-system-' + a.area, 'SISTEMA', tx, yy, bw, 34, () => enterSystem(a.area), {
                        small: true
                    });
                    ui.buttons.at(-1).label = 'Vai al sistema «' + a.name + '»';
                    ui.button(
                        'region-outpost-' + a.area,
                        a.built ? 'AVAMPOSTO' : 'CANTIERE',
                        tx + bw + 8,
                        yy,
                        bw,
                        34,
                        () => route('outpost', { selected: AREAS[a.area].units[0] }),
                        { small: true, active: a.built }
                    );
                    ui.buttons.at(-1).label =
                        (a.built ? 'Entra nell’avamposto' : 'Apri il cantiere') + ' dell’area «' + a.name + '»';
                }
            });
        });
    } else if (tab === 'rotte') {
        blocks.push(
            ...textBlocks(
                `Corsie fra le aree del braccio: ${r.lanes.open} aperte su ${r.lanes.total}. Porte di salto verso gli altri bracci: ${r.jumps.open.length} aperte su ${r.jumps.total}.` +
                    (r.jumps.open.length
                        ? ''
                        : ' Le porte si aprono leggendo le sezioni con rimandi ad altre discipline e completando i percorsi.'),
                C.pale,
                tx,
                tw
            )
        );
        for (const p of r.jumps.open) {
            const rows = fittedRows(
                renderer,
                [`Porta di salto verso «${p.name}», braccio della ${ARM_NAMES[p.sector]}`],
                tw - 104,
                'micro'
            ).filter(Boolean);
            blocks.push({
                h: Math.max(rows.length * 18, 32) + 10,
                draw: y => {
                    rows.forEach((row, i) => ui.text(row, tx, y + i * 18, 'micro', sectorColors[p.sector]));
                    ui.button('region-jump-' + p.id, 'VAI', x + ww - 16 - 92, y - 4, 92, 32, () => enterSystem(p.to), {
                        small: true
                    });
                    ui.buttons.at(-1).label = 'Vai al sistema «' + p.name + '»';
                }
            });
        }
    } else {
        blocks.push(
            ...textBlocks(`La nube del braccio: ${r.cloud.family.toLowerCase()}.`, C.pale, tx, tw),
            ...textBlocks(r.sky, C.muted, tx, tw),
            ...textBlocks(cloudShare(r), C.muted, tx, tw)
        );
        blocks.push(
            ...textBlocks(
                'Le nubi sono volumi calcolati dal motore grafico del sito, senza immagini: ogni braccio ha la propria, con il colore della sua famiglia, e una nube più tenue segna la periferia della galassia in fondo al braccio della Fisica.',
                C.dim,
                tx,
                tw
            )
        );
    }
    return blocks;
}

export function regionUI() {
    const w = renderer.w,
        h = renderer.h,
        mobile = w < 850,
        short = h < 700,
        sector = AREAS[state.system].sector,
        r = regionOf(sector),
        tint = sectorColors[sector];
    title(
        [
            ['GALASSIA', () => route('galaxy')],
            [r.name.toUpperCase(), null],
            ['REGIONE', null]
        ],
        'Braccio della ' + r.name,
        short
            ? ''
            : mobile
              ? r.cloud.family + '.'
              : `${r.cloud.family}: ${r.totals.areas} aree, ${r.totals.built} avamposti costruiti.`
    );
    pagedTabs(
        'region',
        'della regione',
        [
            ['aree', 'AREE DEL BRACCIO', 'AREE'],
            ['rotte', 'ROTTE'],
            ['cielo', 'CIELO DEL BRACCIO', 'CIELO']
        ],
        'regionTab',
        'regionPage',
        (tab, x, ww, mob) => regionBlocks(r, tab, x, ww, mob),
        tint
    );
    const bw = mobile ? (w - 48) / 2 : 220;
    ui.button(
        'region-map',
        mobile ? 'MAPPA' : 'TORNA ALLA MAPPA',
        mobile ? 18 : 35,
        h - 88,
        bw,
        39,
        () => {
            route('galaxy');
            state.sector = sector;
        },
        { small: mobile }
    );
    ui.buttons.at(-1).label = 'Torna alla mappa con il braccio della ' + r.name + ' evidenziato';
    ui.button(
        'region-outpost',
        mobile ? 'AVAMPOSTO' : 'AVAMPOSTO DELL’AREA',
        mobile ? 30 + bw : 267,
        h - 88,
        bw,
        39,
        () => route('outpost'),
        { small: mobile }
    );
}

export function regionText() {
    const r = regionOf(AREAS[state.system].sector);
    return [
        `Braccio della ${r.name}. ${regionSummary(r)}`,
        ...r.areas.map((a, k) => `${k + 1}. ${a.name}: ${areaLine(a).toLowerCase()}.`),
        `Corsie aperte: ${r.lanes.open} su ${r.lanes.total}. Porte di salto aperte: ${r.jumps.open.length} su ${r.jumps.total}` +
            (r.jumps.open.length ? ', verso ' + r.jumps.open.map(p => '«' + p.name + '»').join(', ') : '') +
            '.',
        `La nube del braccio: ${r.cloud.family.toLowerCase()}. ${r.sky} ${cloudShare(r)}`
    ].join(' ');
}
