/** The card of a species or of a place. */
import { fittedRows } from '../../education/course-ui.js';
import { moduleKey } from '../../moduli/vista.js';
import { color } from '../../renderer.js';
import { FIND_TINT, RARE_TINT } from '../../scene/world/constants.js';
import { C, T } from '../../ui/toolkit.js';
import { BIOME } from '../../worlds/biomes/catalogue.js';
import { METRE } from '../../worlds/explorer.js';
import { FIND_KINDS } from '../../worlds/finds.js';
import { RADIUS as GLOBE_RADIUS } from '../../worlds/globe.js';
import { LANDER_METRES } from '../../worlds/lander.js';
import { SITE_KINDS, STATES } from '../../worlds/sites.js';
import { lifelessReason } from '../../worlds/species.js';
import { RARE_KINDS } from '../../worlds/wonders/kinds.js';
import { moduleShelf, renderer, ui, world } from '../core/context.js';
import { state } from '../core/state.js';
import { wrapClipText } from '../core/text.js';
import { sectorColors } from '../core/units.js';
import { wildRegion } from '../core/where.js';
import { chartUI } from '../flight/chart.js';
import { pilotHUD } from '../flight/hud.js';
import { flightLabels } from '../flight/labels.js';
import { levelTrail, title } from '../frame/title.js';
import { flightHUD } from '../lander/hud.js';
import { shipAction, shipLabel } from '../lander/lander.js';
import { openCraft, route } from '../navigation/routes.js';
import { followPanel } from '../screens/system/follow.js';
import { compassHUD } from './compass.js';
import { followGround, jumpSubject, register, selectEntry, stopExplore, stopGround } from './explorer.js';
import { explorerHUD } from './hud.js';
import { distanceTo, entryModel, exploreEntries, exploreRecord, isRegistered } from './record.js';
import { PLACE_KINDS, signalBeacons } from './signals.js';
import { PLANCIA_H } from './stick.js';
import { fadeUI } from './travel.js';
import { zoneMapUI } from './zone-map-ui.js';

/** Exploration panel: one species or place at a time, with its explanation and the diary button. */
export function exploreUI(m, mobile) {
    const w = renderer.w,
        h = renderer.h,
        tint = sectorColors[m.sector],
        list = exploreEntries(),
        rec = exploreRecord(state.selected);
    // On phones the card of the entry and the controls of the explorer take turns (1.68.0).
    const card = !mobile || state.exploreCard || !!state.groundFollow;
    // In flight (1.96.0) the trail ends with the flight, and ← leaves for the orbit.
    if (state.flight)
        title(
            levelTrail(m, [['VOLO', null]]),
            m.title,
            mobile
                ? ''
                : 'Trascina sulla vista per virare e salire; Esc o il pulsante in alto a sinistra riportano in orbita.'
        );
    else
        title(
            levelTrail(m, [
                ['SUPERFICIE', stopExplore],
                ['ESPLORAZIONE', null]
            ]),
            m.title,
            mobile
                ? card
                    ? 'Tocca il terreno per andarci, trascina per ruotare.'
                    : ''
                : 'Clic sul terreno per andarci, trascina per ruotare; H elenca i tasti.'
        );
    const px = mobile ? 18 : w - 353,
        pw = mobile ? w - 36 : 320,
        ph = mobile ? 300 : Math.min(520, h - 368),
        py = mobile ? h - 384 : 258;
    // On board the ship (1.75.0) its numbers take the place of those of the explorer.
    const aboard = !!state.avatar?.aboard;
    if (state.flight) pilotHUD(mobile, tint);
    else if (aboard) flightHUD(mobile, tint);
    else explorerHUD(mobile, card, tint);
    if (!state.groundFollow && !aboard) compassHUD(mobile, card);
    // «Che cosa succede» on the ground (1.65.0) takes the place of the exploration panel.
    const ground = state.groundFollow
        ? state.groundFollow.k === 'salto'
            ? jumpSubject()
            : state.groundFollow.k === 'meteo'
              ? world.weatherSubject()
              : world.groundSubject(state.groundFollow)
        : null;
    if (ground) followPanel({ subject: ground }, tint, stopGround);
    else if (card && !aboard) {
        ui.panel(px, py, pw, ph, tint, 0.84);
        const ns = list.filter(e => e.type === 'species').length,
            np = list.filter(e => e.type !== 'species' && e.type !== 'ship').length,
            e = list[state.exploreEntry] || list[0];
        if (e) {
            const ship = e.type === 'ship',
                done = !ship && isRegistered(e, rec),
                species = e.type === 'species';
            const site = e.type === 'site',
                rare = e.type === 'rare',
                find = e.type === 'find';
            ui.tag(
                (species
                    ? 'Specie '
                    : site
                      ? 'Sito '
                      : rare
                        ? 'Luogo raro '
                        : find
                          ? 'Luogo minore '
                          : ship
                            ? 'Nave '
                            : 'Luogo ') +
                    (state.exploreEntry + 1) +
                    ' di ' +
                    list.length +
                    (done && !world.sunNow ? ' · nel diario' : ''),
                px + 18,
                py + 18,
                species ? C.lime : ship ? C.amber : tint
            );
            wrapClipText(e.data.name, px + 18, py + 44, pw - 36, 'sub', C.pale, 1);
            ui.text(
                species
                    ? (e.data.kind === 'plant' ? 'Pianta' : e.data.kind === 'fungus' ? 'Fungo' : 'Animale') +
                          ' · ' +
                          e.data.label +
                          ' · ' +
                          e.data.habitatName
                    : site
                      ? STATES[e.data.state] + ' · ' + SITE_KINDS[e.data.kind].label + distanceTo(e.at)
                      : rare
                        ? 'Luogo raro · ' +
                          RARE_KINDS[e.data.kind].label +
                          ' · ' +
                          BIOME[e.data.biome].name +
                          distanceTo(e.at)
                        : find
                          ? 'Luogo minore · ' +
                            FIND_KINDS[e.data.kind].label +
                            ' · ' +
                            BIOME[e.data.biome].name +
                            distanceTo(e.at)
                          : ship
                            ? `Nave dell’esploratore · ${LANDER_METRES} m` + distanceTo(e.at)
                            : PLACE_KINDS[e.data.kind],
                px + 18,
                py + 76,
                'micro',
                species ? C.lime : rare ? RARE_TINT : find ? FIND_TINT : ship ? C.amber : tint
            );
            // Phones show one trait at a time; wide screens show them all. A site shows its story (1.73.0).
            const parts =
                    species || e.type === 'settlement'
                        ? e.data.traits
                        : site || rare || find || ship
                          ? e.data.story
                          : ns
                            ? [e.data.text]
                            : [e.data.text, lifelessReason(world.surface.genome)],
                bottom = py + ph - 104;
            let y = py + 102;
            if (mobile) {
                const k = Math.min(state.exploreTrait, parts.length - 1);
                ui.wrap(parts[k], px + 18, y, pw - 36, C.pale, 19, 5, 'micro');
                if (parts.length > 1) {
                    ui.button(
                        'explore-trait',
                        'Caratteristica ' + (k + 1) + ' di ' + parts.length + ' ▸',
                        px + 16,
                        bottom - 8,
                        pw - 32,
                        28,
                        () => {
                            state.exploreTrait = (k + 1) % parts.length;
                        },
                        { small: true }
                    );
                }
            } else {
                // Wide screens show all the parts; when they do not fit, as the longer stories of the sites (1.73.0), they
                // go in pages of whole parts, with a button for the next page.
                const rowsOf = parts.map(t => fittedRows(renderer, [t], pw - 36, 'mini').filter(Boolean)),
                    tall = r => r.length * 21 + 9;
                const fits = rowsOf.reduce((a, r) => a + tall(r), 0) - 9 <= bottom - y,
                    pages = [];
                if (fits) pages.push(rowsOf.map((_, i) => i));
                else {
                    let page = [],
                        used = 0;
                    rowsOf.forEach((r, i) => {
                        if (page.length && used + tall(r) - 9 > bottom - 34 - y) {
                            pages.push(page);
                            page = [];
                            used = 0;
                        }
                        page.push(i);
                        used += tall(r);
                    });
                    pages.push(page);
                }
                const k = state.exploreTrait % pages.length,
                    end = fits ? bottom : bottom - 34;
                for (const i of pages[k]) {
                    const rows = rowsOf[i],
                        n = Math.min(rows.length, Math.floor((end - y) / 21));
                    rows.slice(0, n).forEach((row, j) => ui.text(row, px + 18, y + j * 21, 'mini', C.pale));
                    y += n * 21 + 9;
                    if (y > end - 21) break;
                }
                if (pages.length > 1)
                    ui.button(
                        'explore-trait',
                        'Pagina ' + (k + 1) + ' di ' + pages.length + ' ▸',
                        px + 16,
                        bottom - 8,
                        pw - 32,
                        28,
                        () => {
                            state.exploreTrait = (k + 1) % pages.length;
                        },
                        { small: true }
                    );
            }
            const by = py + ph - 92;
            ui.button('explore-prev', '◂', px + 16, by + 20, 44, 36, () => selectEntry(state.exploreEntry - 1));
            ui.buttons.at(-1).label = 'Voce precedente';
            ui.button('explore-next', '▸', px + 66, by + 20, 44, 36, () => selectEntry(state.exploreEntry + 1));
            ui.buttons.at(-1).label = 'Voce successiva';
            // The model of the species or of the settlement in the 3D catalogue (1.69.0).
            const model = entryModel(e);
            if (ship) {
                const label = shipLabel();
                ui.button(
                    'explore-register',
                    label === 'TAKE OFF' ? 'DECOLLA PER L’ORBITA' : 'TORNA ALLA NAVE',
                    px + 118,
                    by + 20,
                    pw - 134,
                    36,
                    shipAction,
                    { active: true }
                );
                ui.buttons.at(-1).label =
                    label === 'TAKE OFF'
                        ? 'Sali a bordo e decolla verso l’orbita'
                        : 'Torna alla nave con un viaggio rapido';
            } else
                ui.button(
                    'explore-register',
                    done ? 'NEL DIARIO ✓' : 'REGISTRA NEL DIARIO',
                    px + 118,
                    by + 20,
                    pw - 134 - (model ? 50 : 0),
                    36,
                    () => register(e),
                    { active: !done, disabled: done }
                );
            if (model) {
                ui.button('explore-model', '3D', px + pw - 60, by + 20, 44, 36, () => openCraft(model));
                ui.buttons.at(-1).label = 'Apri il modello 3D di ' + e.data.name + ' nel catalogo';
            }
        } else wrapClipText(lifelessReason(world.surface.genome), px + 18, py + 52, pw - 36, 'body', C.pale, 6);
        const sun = world.sunNow,
            hour = sun
                ? ` · ore ${String(Math.floor(sun.hour)).padStart(2, '0')}:${String(Math.floor((sun.hour % 1) * 60)).padStart(2, '0')}`
                : '';
        ui.text(
            `Diario: ${rec.s.length} specie su ${ns} · ${rec.l.length + (rec.r?.length || 0) + (rec.n?.length || 0) + (rec.f?.length || 0)} luoghi su ${np}${hour}`,
            px + 18,
            py + ph - 26,
            'micro',
            C.muted
        );
        // The sun of the landing site and, for an animal, its group: both open «Che cosa succede».
        if (sun) {
            ui.button('ground-sun', 'SOLE', px + pw - 16 - 62, py + 10, 62, 26, () => followGround(null), {
                small: true
            });
            ui.buttons.at(-1).label = 'Il sole e il giorno del sito: che cosa succede';
        }
        // The teaching module that stands at this place (1.82.0).
        const lesson = e && moduleShelf?.at(m.id, e.type, e.index);
        if (lesson) {
            ui.button(
                'explore-module',
                'MODULO',
                px + pw - 16 - 84 - (sun ? 68 : 0),
                py + 10,
                84,
                26,
                () => moduleShelf.openModule(moduleKey(m.id, lesson.id)),
                { small: true, active: true }
            );
            ui.buttons.at(-1).label = `Apri il modulo «${lesson.titolo}»`;
        }
        if (e?.type === 'species' && e.data.kind === 'animal' && world.eco) {
            ui.button('ground-follow', 'SEGUI', px + pw - 16 - 62 - 68, py + 10, 62, 26, () => followGround(e.index), {
                small: true
            });
            ui.buttons.at(-1).label = 'Segui ' + e.data.name + ' e guarda che cosa succede';
        }
        if (mobile) {
            ui.button(
                'explore-play',
                'CONTROLLI',
                px + pw - 132,
                py - 40,
                132,
                30,
                () => {
                    state.exploreCard = false;
                },
                { small: true }
            );
            ui.buttons.at(-1).label = 'Chiudi la scheda e mostra i controlli dell’esploratore';
        }
    }
    if (!mobile) {
        ui.text(
            state.flight
                ? `Ipotesi illustrative: il pianeta è in scala ridotta, con ${Math.round((2 * Math.PI * GLOBE_RADIUS) / METRE / 1000)} km di circonferenza; il volo segue la gravità e l’aria della sua carta.`
                : 'Ipotesi illustrative ricavate dalla carta d’identità del pianeta.',
            35,
            h - 112,
            'micro',
            C.muted
        );
        for (const p of world.projections) {
            if (
                !['place', 'settlement', 'site', 'rare', 'find', 'ship'].includes(p.type) ||
                !Number.isFinite(p.x) ||
                p.depth <= 0 ||
                (p.type === 'ship' && aboard)
            )
                continue;
            // In flight (1.97.0) the sites and rare places have their names over their columns (flightLabels).
            if (state.flight && ['site', 'rare', 'find'].includes(p.type)) continue;
            const place =
                    p.type === 'ship'
                        ? { id: 'nave', name: p.name }
                        : (p.type === 'place'
                              ? world.surface.places
                              : p.type === 'site'
                                ? world.surface.sites
                                : p.type === 'rare'
                                  ? world.surface.rares
                                  : p.type === 'find'
                                    ? world.surface.finds
                                    : world.surface.settlements)[p.index],
                on = state.exploreTarget?.type === p.type && state.exploreTarget.index === p.index,
                label =
                    (p.type !== 'ship' && isRegistered({ type: p.type, id: place.id }, exploreRecord(state.selected))
                        ? '✓ '
                        : '') + place.name,
                tw = renderer.textWidth(label, 'mini') + 24,
                x = p.x - tw / 2,
                y = p.y - 34;
            if (
                x < 20 ||
                x + tw > w - 370 ||
                y < 96 ||
                (y < 250 && x < 760) ||
                y > h - 120 ||
                (state.flight && x < 620 && y + 26 > h - 126 - PLANCIA_H)
            )
                continue;
            renderer.roundRect(x, y, tw, 26, 13, color(T.bg, 0.88), on ? tint : color(T.line, 1));
            ui.text(label, x + 12, y + 6, 'mini', on ? C.pale : C.muted);
        }
    }
    signalBeacons(mobile);
    if (state.flight) flightLabels(mobile);
    // In flight (1.96.0) the panel of the ship has its own ways out: ATTERRA and ORBITA.
    if (!state.flight) {
        ui.button(
            'explore-stop',
            mobile ? 'STAZIONI' : wildRegion() ? 'TORNA ALLA BASE' : 'TORNA ALLE STAZIONI',
            35,
            h - 86,
            mobile ? 120 : 220,
            36,
            stopExplore,
            { small: mobile }
        );
        ui.button(
            'back-planet',
            mobile ? 'ORBITA' : 'TORNA AL PIANETA',
            mobile ? w - 140 : 267,
            h - 86,
            mobile ? 105 : 190,
            36,
            () => route('orbit'),
            { small: mobile }
        );
    }
    chartUI(mobile);
    zoneMapUI(mobile);
    fadeUI();
}
