/** TACCUINO: milestones, passport of the planets and plates of the species. */
import { CRAFT_BY_ID } from '../../../craft/registry.js';
import { pathProgress } from '../../../moduli/biblioteca.js';
import { milestones, passport } from '../../../navigation/taccuino.js';
import {
    conta as contaPadronanza,
    deboli as concettiDeboli,
    moduloPer,
    nomeConcetto
} from '../../../quiz/padronanza.js';
import { scopeLabel } from '../../../quiz/simulazione.js';
import { clamp, color } from '../../../renderer/math.js';
import { portName } from '../../../scene/porto.js';
import { AREAS } from '../../../scene/systems.js';
import { palette, theme } from '../../../ui/toolkit.js';
import { planetEndemics, planetGenomes, planetSpecies } from '../../../worlds/surface.js';
import { catalogue, library, moduleShelf, renderer, ui } from '../../core/context.js';
import { state, store } from '../../core/state.js';
import { fit, wrapClipText } from '../../core/text.js';
import { moduleById, sectorColors } from '../../core/units.js';
import { MODULE_TINT } from '../../exploration/signals.js';
import { lifeGlyph, stamp } from '../../frame/icons.js';
import { planetsState } from './progress.js';

/** The numbers of the milestones of the notebook. */
function notebookStats() {
    const P = planetsState().filter(Boolean),
        recs = Object.values(store.data.explore);
    const paths = (library?.paths || []).filter(
        p => pathProgress(p, e => library.state(e) === 'letto').next === null
    ).length;
    return {
        modules: P.reduce((a, p) => a + p.read, 0),
        planets: P.filter(p => p.total && p.read === p.total).length,
        paths,
        disciplines: new Set(P.filter(p => p.read).map(p => p.discipline)).size,
        book: store.data.read.filter(k => k.startsWith('libro:')).length,
        solved: store.data.solved.length,
        landings: recs.filter(r => r.v === 1 || r.t > 0 || r.s?.length).length,
        species: recs.reduce((a, r) => a + (r.s?.length || 0), 0),
        biomes: recs.reduce((a, r) => a + (r.b?.length || 0), 0),
        walked: recs.reduce((a, r) => a + (r.p?.w || 0), 0),
        docks: store.data.attracchi.length + store.data.porti.length
    };
}

/** The register of the docks: stations, then the polar ports (1.102.0) with the unit of their planet. */
function drawDocks(head, note, grid) {
    // The register of the docks (1.101.0): the stations where the Airone has docked, with their system.
    // The polar ports (1.102.0) follow, with the unit of their planet.
    const docks = [
        ...store.data.attracchi
            .map(id => CRAFT_BY_ID.get(id))
            .filter(Boolean)
            .map(e => ({ name: e.name, sub: AREAS[e.system]?.name || '' })),
        ...store.data.porti.map(i => ({
            name: portName(i),
            sub: `Unità ${i + 1}, ${catalogue.modules.find(u => u.planetIndex === i)?.title || ''}`
        }))
    ];
    head(`Registro degli attracchi · ${docks.length} ${docks.length === 1 ? 'attracco' : 'attracchi'}`);
    if (!docks.length) note('Le stazioni e i porti dove il Viator attracca, dalla vista di un sistema, entrano qui.');
    else
        grid(docks, 236, 62, (e, cx, y) => {
            renderer.roundRect(cx, y + 4, 224, 50, 10, color(theme.raised, 0.7), color(theme.line, 1));
            ui.text(fit(e.name, 200, 'mini'), cx + 12, y + 11, 'mini', palette.pale);
            ui.text(fit(e.sub, 200, 'micro'), cx + 12, y + 32, 'micro', palette.muted);
        });
}

/** The living things met, drawn as on the plates of a naturalist. */
function drawPlates({ species, endemics, head, note, grid, genomes }) {
    const plates = [];
    for (const [k, rec] of Object.entries(store.data.explore)) {
        const i = Number(k);
        for (const sp of [...(species[i] || []), ...(endemics[i] || [])])
            if (rec.s?.includes(sp.id)) plates.push({ sp, i });
    }
    head(`Tavole naturalistiche · ${plates.length} specie`);
    if (!plates.length)
        note('Le specie registrate con lo scanner durante l’esplorazione diventano qui tavole da naturalista.');
    else
        grid(plates, 236, 86, ({ sp, i }, cx, y) => {
            renderer.roundRect(cx, y + 4, 224, 74, 10, color(theme.raised, 0.7), color(theme.line, 1));
            lifeGlyph(sp.kind, cx + 34, y + 40, [...sp.color.map(v => Math.min(1, v * 1.35)), 1]);
            ui.text(fit(sp.name, 150, 'mini'), cx + 66, y + 14, 'mini', palette.pale);
            ui.text(fit(sp.label, 150, 'micro'), cx + 66, y + 36, 'micro', palette.muted);
            ui.text(
                fit(
                    `pianeta ${i + 1} · ${genomes[i] ? catalogue.modules.find(u => u.planetIndex === i)?.title || '' : ''}`,
                    150,
                    'micro'
                ),
                cx + 66,
                y + 54,
                'micro',
                palette.dim
            );
        });
}

/** The tab TACCUINO of the diary (1.94.0): milestones, passport of the planets and plates of the species. */
export function notebookUI(x, by, ww, hh) {
    const P = planetsState(),
        list = milestones(notebookStats()),
        genomes = planetGenomes(),
        species = planetSpecies(),
        endemics = planetEndemics();
    const blocks = [],
        head = t => blocks.push({ h: 40, draw: y => ui.tag(t, x + 22, y + 14, palette.lime) }),
        note = t =>
            blocks.push({ h: 30, draw: y => wrapClipText(t, x + 22, y + 4, ww - 44, 'mini', palette.muted, 1) });
    const grid = (items, cw, ch, draw) => {
        const cols = Math.max(1, Math.floor((ww - 44) / cw));
        for (let i = 0; i < items.length; i += cols) {
            const row = items.slice(i, i + cols);
            blocks.push({ h: ch, draw: y => row.forEach((it, j) => draw(it, x + 22 + j * cw, y)) });
        }
    };
    head(`Traguardi · ${list.filter(m => m.done).length} di ${list.length}`);
    grid(list, 124, 132, (m, cx, y) => {
        stamp(cx + 52, y + 40, 34, m.mark, MODULE_TINT, m.done, m.share);
        wrapClipText(m.title, cx, y + 82, 112, 'micro', m.done ? palette.pale : palette.muted, 1);
        wrapClipText(m.text, cx, y + 100, 112, 'micro', palette.dim, 2);
    });
    const pass = passport(P);
    head(`Passaporto dei pianeti · ${pass.length} di ${P.filter(Boolean).length}`);
    if (!pass.length)
        note('Ogni pianeta di cui leggi un modulo, completi l’unità o esplori la superficie riceve qui il suo timbro.');
    else
        grid(pass, 70, 86, (s, cx, y) => {
            const m = catalogue.modules.find(u => u.planetIndex === s.index);
            stamp(cx + 28, y + 30, 24, String(s.index + 1), sectorColors[m?.sector ?? 0], s.light >= 0.5, s.light);
            ui.text(fit(m?.title || '', 60, 'micro'), cx + 28, y + 60, 'micro', palette.muted, { align: 'center' });
        });
    drawDocks(head, note, grid);
    drawPlates({ species, endemics, head, note, grid, genomes });
    // The results of the console of the simulations (2.1.0), most recent first, with the seed that repeats the prova.
    const prove = [...store.data.simulazioni].reverse();
    // 2.7.0: la padronanza dei concetti, misurata sugli ultimi esiti di ciascuno.
    const pn = contaPadronanza(store.data.padronanza),
        pd = concettiDeboli(store.data.padronanza);
    head(`Padronanza dei concetti · ${pn.debole} da riprendere · ${pn.avviato} avviati · ${pn.saldo} acquisiti`);
    if (!pd.length)
        note(
            pn.avviato + pn.saldo
                ? 'Nessun concetto debole: gli ultimi esiti reggono.'
                : 'Ogni prova consegnata misura qui i concetti delle sue unità.'
        );
    else
        grid(pd.slice(0, 12), 236, 62, (c, cx, y) => {
            renderer.roundRect(cx, y + 4, 224, 50, 10, color(theme.raised, 0.7), color(theme.line, 1));
            ui.text(fit(nomeConcetto(c.concetto), 200, 'mini'), cx + 12, y + 11, 'mini', palette.pale);
            ui.text(
                fit(
                    `${moduleById(c.unita)?.title || c.unita} · ${Math.round(c.quota * c.esiti)}/${c.esiti}`,
                    200,
                    'micro'
                ),
                cx + 12,
                y + 32,
                'micro',
                palette.amber
            );
            const m = moduloPer(moduleShelf?.index, c.unita, c.concetto);
            if (m)
                ui.buttons.push({
                    id: 'studia-' + c.unita + '-' + c.concetto,
                    label: 'Studia ' + c.concetto,
                    x: cx,
                    y: y + 4,
                    w: 224,
                    h: 50,
                    action: () => moduleShelf.openModule(m.key, { from: 'ricerca' })
                });
        });
    head(`Simulazioni · ${prove.length ? prove.length + (prove.length === 1 ? ' prova' : ' prove') : 'nessuna prova'}`);
    if (!prove.length)
        note('Le simulazioni consegnate nella console (pagina SIMULAZIONI del catalogo) lasciano qui il loro esito.');
    else
        grid(prove, 236, 86, (p, cx, y) => {
            renderer.roundRect(cx, y + 4, 224, 74, 10, color(theme.raised, 0.7), color(theme.line, 1));
            ui.text(fit(scopeLabel(p.scope, true), 150, 'mini'), cx + 14, y + 12, 'mini', palette.pale);
            ui.text(
                String(p.centesimi).replace('.', ',') + '/100',
                cx + 210,
                y + 10,
                'mini',
                p.centesimi >= 60 ? palette.lime : palette.amber,
                { align: 'right' }
            );
            ui.text(
                fit(`${p.correct} corrette · ${p.wrong} errate · ${p.unanswered} omesse`, 200, 'micro'),
                cx + 14,
                y + 36,
                'micro',
                palette.muted
            );
            ui.text(fit(`${p.at || ''} · seme ${p.seed}`, 200, 'micro'), cx + 14, y + 54, 'micro', palette.dim);
        });
    const total = blocks.reduce((a, b) => a + b.h, 0) + 16;
    state.maxScroll = Math.max(0, total - hh);
    state.scroll = clamp(state.scroll, 0, state.maxScroll);
    let y = by + 8 - state.scroll;
    for (const b of blocks) {
        if (y >= by + 2 && y + b.h <= by + hh - 2) b.draw(y);
        y += b.h;
    }
}
