/** The dashboard of the explorer. */
import { color } from '../../renderer.js';
import { palette, caseLabel, theme } from '../../ui/toolkit.js';
import { pointOf } from '../../worlds/compass.js';
import { jumpOf, METRE, PACK } from '../../worlds/explorer.js';
import { strengthWord, WEATHER_KINDS } from '../../worlds/weather.js';
import { atlas, moduleShelf, renderer, ui, world } from '../core/context.js';
import { input, signatures } from '../core/input.js';
import { state, WORLD_SCENES } from '../core/state.js';
import { wrapClipText } from '../core/text.js';
import { selected } from '../core/units.js';
import { pilotAction } from '../flight/pilot.js';
import { dockButton } from '../frame/icons.js';
import { shipAction, shipLabel } from '../lander/lander.js';
import { followGround, goBase, roverToggle } from './explorer.js';
import { baseOf, exploreEntries, exploreRecord, explorerTotals } from './record.js';
import { impulse, scan } from './scanner.js';
import { MODULE_TINT } from './signals.js';
import { PLANCIA_H, stickZone } from './stick.js';
import { openZoneMap } from './zone-map.js';

/** Lines of the explorer: how it moves, its jump against the Earth's, the scanner and the walk to a goal. */
function explorerLines(mobile) {
    const A = state.avatar,
        J = jumpOf(world.surface.genome.gravity),
        one = v => v.toFixed(1).replace('.', ','),
        cm = v => Math.round(v * 100) + ' cm',
        v = Math.abs(A.speed) / METRE;
    const how =
        A.mode === 'rover'
            ? 'Rover'
            : !A.grounded
              ? A.boosting
                  ? 'Zaino acceso'
                  : 'In salto'
              : v > 2.5
                ? 'Di corsa'
                : v > 0.05
                  ? 'A piedi'
                  : 'Fermo';
    // The jetpack (1.76.0): its charge and, after a flight, the height reached with it.
    const fuel = Math.round(((A.fuel ?? PACK.burn) / PACK.burn) * 100),
        up = A.y - A.take,
        flight =
            !A.grounded && A.packed
                ? ` · quota ${one(Math.max(0, up) / METRE)} m`
                : A.packLast > 0
                  ? ` · zaino ${one(A.packLast)} m`
                  : '';
    const jump =
        A.mode === 'rover'
            ? 'Per saltare scendi dal rover'
            : `Salto ${cm(J.height)}, sulla Terra ${cm(J.earth)}` +
              (A.last > 0 ? ` · ultimo ${cm(A.last)}` : '') +
              ` · zaino ${fuel} %` +
              flight;
    const I = state.scanInfo,
        scanner = I
            ? I.name
                ? `Scanner: ${I.name}, ${Math.round(I.metres)} m ${I.where}`
                : 'Scanner: nulla entro circa 40 metri'
            : mobile
              ? 'Scanner: tocca SCANNER vicino a specie e luoghi'
              : 'Scanner: premi F vicino a specie e luoghi';
    const goal = state.exploreGoal
        ? `Verso la meta: ${Math.round(Math.hypot(state.exploreGoal[0] - A.x, state.exploreGoal[1] - A.z) / METRE)} m`
        : null;
    const b = baseOf(),
        far = (world.surface.region ? world.surface.fromBase(A.x, A.z) : Math.hypot(A.x - b[0], A.z - b[1])) / METRE,
        home =
            far > 50
                ? ` · base a ${far >= 1000 ? (far / 1000).toFixed(2).replace('.', ',') + ' km' : Math.round(far) + ' m'}`
                : '';
    // The biome where the explorer stands (1.71.0): in the title on large screens, at the start of the line of
    // motion on phones, where the title has no room for it.
    const biome = world.surface.field?.biomeAt?.(A.x, A.z)?.name,
        g = world.surface.genome.gravity.toFixed(2).replace('.', ',');
    // The weather (1.79.0): its kind and strength, and on large screens the wind.
    const M = world.weatherNow,
        sky =
            M && M.kind !== 'sereno' && M.strength > 0.05
                ? WEATHER_KINDS[M.kind].label +
                  (strengthWord(M.kind, M.strength) ? ' ' + strengthWord(M.kind, M.strength) : '')
                : !mobile && M?.wind > 0
                  ? WEATHER_KINDS.sereno.label
                  : '';
    const meteo = sky
        ? ' · ' + sky + (!mobile && M.wind > 0 ? `, vento ${Math.round(M.wind)} m/s da ${pointOf(M.from)}` : '')
        : '';
    const motion =
        (mobile && biome ? `${biome} · ${how} · ${one(v)} m/s · ${g} g` : `${how} · ${one(v)} m/s · gravità ${g} g`) +
        meteo;
    return {
        tag:
            'Esploratore · ' +
            (A.mode === 'rover' ? 'rover' : 'a piedi') +
            (biome && !mobile ? ' · ' + biome : '') +
            home,
        motion,
        jump,
        scanner,
        goal
    };
}

/** A phone held sideways (1.104.3): the views of the map are laid out for a phone held upright, so a small note
 * suggests turning it, without covering the commands. */
export function sidewaysHint() {
    const w = renderer.w,
        h = renderer.h;
    if (
        !(state.touch || w < 850) ||
        h >= 460 ||
        w <= h ||
        !WORLD_SCENES.includes(state.scene) ||
        state.menu ||
        state.settings ||
        atlas?.sheet === 'welcome'
    )
        return;
    const t = 'Meglio in verticale: ruota il telefono',
        tw = renderer.textWidth(t, 'micro') + 28,
        x = Math.round(w / 2 - tw / 2);
    renderer.roundRect(x, 100, tw, 26, 13, color(theme.bg, 0.9), color(theme.line, 1));
    ui.text(t, w / 2, 106, 'micro', palette.pale, { align: 'center' });
}

const KEY_LINES = [
    'W A S D o frecce per camminare · Maiusc per correre · Spazio per saltare, tenuto per lo zaino',
    'R rover · F scanner · Q impulso · B base · N ship · V pilot · M mappa della zona',
    'Clic sul terreno per andarci · trascina per ruotare · H guida dei tasti · / cerca nel sito'
];

const ROVER_LINES = [
    'W A S D o frecce per guidare il rover · R per scendere',
    'F scanner · Q impulso · B base · N ship · V pilot · M mappa della zona',
    'Clic sul terreno per andarci · trascina per ruotare · H guida dei tasti · / cerca nel sito'
];

/** The tab DIARIO of the dashboard: what the diary holds of this planet. */
function diaryLines() {
    const rec = exploreRecord(state.selected),
        list = exploreEntries(),
        ns = list.filter(e => e.type === 'species').length,
        np = list.filter(e => e.type !== 'species' && e.type !== 'ship').length;
    const p = explorerTotals() || rec.p || { w: 0, d: 0, j: 0 },
        n = v => Math.round(v || 0).toLocaleString('it-IT'),
        places = rec.l.length + (rec.r?.length || 0) + (rec.n?.length || 0) + (rec.f?.length || 0);
    return [
        `Nel diario ${rec.s.length} specie su ${ns} e ${places} luoghi su ${np}`,
        `Percorsi ${n(p.w)} m a piedi e ${n(p.d)} m in rover · salto migliore ${n(p.j)} cm`,
        `Biomi attraversati ${rec.b?.length || 0} · meteo osservati ${rec.e?.length || 0} · atterraggi della nave ${rec.t || 0}`
    ];
}

/** The explorer on the ground (1.68.0), as a dashboard since 1.93.0 («plancia di bordo»). On wide screens a panel
 * with three tabs, STATO (motion, jump, scanner), TASTI and DIARIO, and ten instruments in two rows, each with an
 * icon coloured by group: moving (green), instruments (blue), travel (violet) and study (gold). On phones the jump,
 * the rover and the scanner stand at the right, under the thumb, and the other instruments in two rows of icons
 * below the panel; the card of the entry closes to show them. */
export function explorerHUD(mobile, card, tint) {
    const A = state.avatar;
    if (!A || !world.surface?.genome) return;
    const w = renderer.w,
        h = renderer.h,
        L = explorerLines(mobile),
        rover = A.mode === 'rover',
        ship = shipLabel(),
        shelf = moduleShelf?.planet(selected().id);
    const G = { moto: palette.lime, strumenti: palette.cyan, viaggio: palette.purple, studio: MODULE_TINT };
    const fuel = (x, y, bw, bh) => {
        if (rover) return;
        const f = Math.max(0, Math.min(1, (A.fuel ?? PACK.burn) / PACK.burn));
        renderer.rect(x + 8, y + bh - 6, bw - 16, 3, color(theme.ink, 0.35));
        renderer.rect(x + 8, y + bh - 6, (bw - 16) * f, 3, A.boosting ? palette.amber : color(theme.ink, 0.85));
    };
    const jumpHint = 'Salta con la gravità del pianeta; tieni premuto per accendere lo zaino a reazione';
    const shipHint =
        ship === 'TAKE OFF' ? 'Sali a bordo e decolla verso l’orbita' : 'Torna alla nave con un viaggio rapido';
    const tools = [
        [
            'explore-pulse',
            'IMPULSO',
            'impulso',
            impulse,
            'strumenti',
            'Impulso dello scanner: rileva siti e luoghi rari entro 1,3 km'
        ],
        [
            'explore-weather',
            'METEO',
            'meteo',
            () => followGround('meteo'),
            'strumenti',
            'Il meteo della zona e la sua fisica'
        ],
        [
            'explore-physics',
            'FISICA',
            'fisica',
            () => followGround('salto'),
            'strumenti',
            'La fisica del salto su questo pianeta'
        ],
        ['explore-base', 'BASE', 'base', goBase, 'viaggio', 'Torna alla base con un viaggio rapido'],
        ['explore-ship', ship === 'TAKE OFF' ? 'TAKE OFF' : 'SHIP', 'nave', shipAction, 'viaggio', shipHint],
        [
            'explore-fly',
            'PILOT',
            'volo',
            pilotAction,
            'viaggio',
            'Sali a bordo e pilota la nave sopra tutto il pianeta'
        ],
        ['zone-map', 'MAPPA', 'mappa', openZoneMap, 'viaggio', 'Apri la mappa della zona e scegli dove atterrare'],
        ...(shelf
            ? [
                  [
                      'explore-modules',
                      'MODULI',
                      'moduli',
                      () => moduleShelf.showList(selected().id),
                      'studio',
                      `Apri l’elenco dei ${shelf.moduli.length} moduli didattici del pianeta`
                  ]
              ]
            : [])
    ];
    if (!mobile) {
        const x = 35,
            hw = Math.min(700, w - 35 - 353 - 24),
            y = h - 126 - PLANCIA_H,
            tab = state.plancia || 'stato';
        ui.panel(x, y, hw, PLANCIA_H, tint, 0.86);
        ui.tag(L.tag, x + 18, y + 14, palette.lime);
        [
            ['stato', 'STATO'],
            ['tasti', 'TASTI'],
            ['diario', 'DIARIO']
        ].forEach(([k, label], i) => {
            ui.button(
                'plancia-' + k,
                label,
                x + 16 + i * 90,
                y + 34,
                84,
                26,
                () => {
                    state.plancia = k;
                    signatures.buttons = '';
                },
                { active: tab === k, aria: 'Plancia: ' + caseLabel(label) }
            );
        });
        const lines =
            tab === 'tasti'
                ? rover
                    ? ROVER_LINES
                    : KEY_LINES
                : tab === 'diario'
                  ? diaryLines()
                  : [L.motion, L.goal || L.jump, L.scanner];
        lines.forEach((s, i) =>
            wrapClipText(
                s,
                x + 18,
                y + 70 + i * 18,
                hw - 36,
                'micro',
                tab === 'stato' && i === 2 ? (state.scanInfo?.name ? palette.lime : palette.muted) : palette.pale,
                1
            )
        );
        // Six buttons a row since 1.96.0, for PILOTA.
        const bw = (hw - 32 - 5 * 6) / 6,
            bh = 34,
            r1 = y + 130,
            r2 = y + 170,
            at = i => x + 16 + i * (bw + 6);
        dockButton(
            'explore-jump',
            'SALTA',
            'salta',
            at(0),
            r1,
            bw,
            bh,
            () => {
                state.jumpAsk = true;
            },
            { tint: G.moto, active: !rover, disabled: rover, hint: jumpHint }
        );
        fuel(at(0), r1, bw, bh);
        dockButton('explore-rover', rover ? 'SCENDI' : 'ROVER', 'rover', at(1), r1, bw, bh, roverToggle, {
            tint: G.moto,
            hint: rover ? 'Scendi dal rover' : 'Sali sul rover'
        });
        dockButton('explore-scan', 'SCANNER', 'scanner', at(2), r1, bw, bh, scan, {
            tint: G.strumenti,
            hint: 'Scanner: registra nel diario la specie o il luogo più vicino'
        });
        tools.forEach(([id, label, kind, act, group, hint], i) => {
            const k = i + 3;
            dockButton(id, label, kind, at(k % 6), k < 6 ? r1 : r2, bw, bh, act, {
                tint: G[group],
                hint,
                active: id === 'explore-ship' && ship === 'TAKE OFF'
            });
        });
    } else if (!card) {
        const y = 196;
        ui.panel(18, y, w - 36, 74, tint, 0.84);
        ui.tag(L.tag, 36, y + 14, palette.lime);
        wrapClipText(L.motion, 36, y + 32, w - 72, 'micro', palette.pale, 1);
        wrapClipText(
            state.scanInfo || !L.goal ? L.scanner : L.goal,
            36,
            y + 51,
            w - 72,
            'micro',
            state.scanInfo?.name ? palette.lime : palette.muted,
            1
        );
        // The other instruments in two rows of icons below the panel, the card of the entry first.
        // On short phones the icons share one row, without their words.
        const items = [
                [
                    'explore-card',
                    'SCHEDA',
                    'scheda',
                    () => {
                        state.exploreCard = true;
                    },
                    'studio',
                    'Apri la scheda della voce scelta'
                ],
                ...tools
            ],
            per = h < 700 ? items.length : Math.ceil(items.length / 2),
            sw = (w - 36 - (per - 1) * 4) / per;
        items.forEach(([id, label, kind, act, group, hint], i) =>
            dockButton(id, label, kind, 18 + (i % per) * (sw + 4), y + 80 + Math.floor(i / per) * 38, sw, 34, act, {
                tint: G[group],
                hint,
                active: id === 'explore-ship' && ship === 'TAKE OFF'
            })
        );
        // The jump, the rover and the scanner at the right, under the thumb, above the buttons at the bottom.
        const bx = w - 134,
            jh = h < 700 ? 40 : 48,
            sy = h - 130,
            ry = sy - 42,
            jy = ry - 6 - jh;
        ui.button(
            'explore-jump',
            'SALTA',
            bx,
            jy,
            116,
            jh,
            () => {
                state.jumpAsk = true;
            },
            { active: !rover, disabled: rover, aria: jumpHint }
        );
        fuel(bx, jy, 116, jh);
        ui.button('explore-rover', rover ? 'SCENDI' : 'ROVER', bx, ry, 116, 36, roverToggle, {
            aria: rover ? 'Scendi dal rover' : 'Sali sul rover'
        });
        ui.button('explore-scan', 'SCANNER', bx, sy, 116, 36, scan, {
            aria: 'Scanner: registra nel diario la specie o il luogo più vicino'
        });
    }
    const z = stickZone();
    if (z) {
        renderer.roundRect(z.x - z.r, z.y - z.r, 2 * z.r, 2 * z.r, z.r, color(theme.bg, 0.55), color(theme.line, 1));
        const v = input.stick?.v || [0, 0],
            kx = z.x + v[0] * z.r * 0.6,
            ky = z.y + v[1] * z.r * 0.6;
        renderer.roundRect(
            kx - 24,
            ky - 24,
            48,
            48,
            24,
            input.stick ? palette.cyan : color(theme.raised, 0.95),
            color(theme.line, 1)
        );
    }
}
