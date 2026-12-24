/** The view of a dock at a station or at a port. */
import { stationReport } from '../../craft/economy.js';
import { chainable } from '../../craft/esercizi-catene.js';
import { CRAFT_BY_ID } from '../../craft/registry.js';
import { portTraffic } from '../../scene/porto.js';
import { palette } from '../../ui/toolkit.js';
import { currentShip } from '../../worlds/lander.js';
import { catalogue, renderer, ui, world } from '../core/context.js';
import { CRUISER_NAME } from '../core/names.js';
import { num } from '../core/numbers.js';
import { state, store } from '../core/state.js';
import { fit, wrapClipText } from '../core/text.js';
import { selected } from '../core/units.js';
import { levelTrail, title } from '../frame/title.js';
import { openCraft } from '../navigation/routes.js';
import { openStationDrill } from '../screens/craft/drill.js';
import { followPanel } from '../screens/system/follow.js';
import { leaveDock } from './dock.js';
import { launchShuttle, nextShuttle } from './shuttle.js';

/** The view of a dock (1.101.0): the panel of the cruiser with the station, what it does now and the commands,
 * and the panel «Che cosa succede» of the station, with its numbers, its concept and its exercises. */
export function dockUI(mobile, tint, D) {
    if (D.port != null) {
        portDockUI(mobile, tint, D);
        return;
    }
    const w = renderer.w,
        h = renderer.h,
        CR = state.cruise,
        item = world.craft?.list?.[D.station],
        e = item ? CRAFT_BY_ID.get(item.entry.id) || item.entry : null,
        life = world.craft?.life?.stations?.[D.station];
    const dockState = D.phase === 'attraccato' ? 'docked' : D.phase === 'aggancio' ? 'clamping' : 'releasing',
        report = life ? stationReport(life) : [],
        n = store.data.attracchi.length;
    title(
        levelTrail(selected(), [
            ['CRUISER', null],
            ['DOCK', null]
        ]),
        `${CRUISER_NAME} attraccato a ${D.name}`,
        mobile ? '' : 'La camera gira intorno alla stazione; UNDOCK o Esc per ripartire.'
    );
    const B = (id, label, x, y, bw, bh, act, hint, o = {}) => {
        ui.button(id, label, x, y, bw, bh, act, { ...o, aria: hint });
    };
    const info = state.dockInfo && D.phase === 'attraccato',
        drill = e && chainable(e),
        register = `Registro degli attracchi del taccuino: ${n} ${n === 1 ? 'stazione' : 'stazioni'}.`;
    const cmds = [
        [
            'dock-leave',
            'UNDOCK',
            leaveDock,
            'Il tubo rientra e la nave si allontana di fianco',
            { active: true, disabled: D.phase === 'sgancio' }
        ],
        [
            'dock-info',
            'INFO',
            () => {
                state.dockInfo = !state.dockInfo;
            },
            'Il pannello di quello che succede nella stazione',
            { active: info, disabled: D.phase !== 'attraccato' }
        ],
        drill
            ? [
                  'dock-drill',
                  'ESERCIZI',
                  () => {
                      openCraft(e.id);
                      state.craftModel = e.id;
                      openStationDrill(e);
                  },
                  'Esercizi sulla ricetta di ' + e.name,
                  {}
              ]
            : e
              ? ['dock-catalog', 'CATALOGO', () => openCraft(e.id), 'Apri ' + e.name + ' nel catalogo 3D', {}]
              : null
    ].filter(Boolean);
    if (!mobile) {
        const x = 35,
            hw = Math.min(560, w - 35 - 24 - (info ? 337 : 0)),
            ph = 182,
            y = h - 60 - ph;
        ui.panel(x, y, hw, ph, tint, 0.86);
        ui.tag(`${CRUISER_NAME} · ${dockState}`, x + 18, y + 14, palette.lime);
        wrapClipText(
            e ? `${D.name}, ${(e.typeName || e.name).toLowerCase()}` : D.name,
            x + 18,
            y + 40,
            hw - 36,
            'mini',
            palette.pale,
            1
        );
        [...report, register].forEach((t, i) =>
            wrapClipText(
                t,
                x + 18,
                y + 62 + i * 20,
                hw - 36,
                i < 2 ? 'mini' : 'micro',
                i < 2 ? palette.pale : palette.muted,
                1
            )
        );
        const cw = (hw - 32 - 6 * (cmds.length - 1)) / cmds.length;
        cmds.forEach(([id, label, act, hint, o], i) =>
            B(id, label, x + 16 + i * (cw + 6), y + ph - 50, cw, 36, act, hint, o)
        );
    } else {
        const y = 196;
        ui.panel(18, y, w - 36, 74, tint, 0.84);
        ui.tag(`${CRUISER_NAME} · ${dockState}`, 36, y + 14, palette.lime);
        wrapClipText(report[0] || D.name, 36, y + 32, w - 72, 'micro', palette.pale, 1);
        wrapClipText(report[1] || register, 36, y + 51, w - 72, 'micro', palette.muted, 1);
        const cw = (w - 36 - 4 * (cmds.length - 1)) / cmds.length;
        cmds.forEach(([id, label, act, hint, o], i) => B(id, label, 18 + i * (cw + 4), y + 80, cw, 34, act, hint, o));
    }
    if (info) {
        const F = world.followSubject({ ...state, follow: { kind: 'station', k: D.station } });
        if (F)
            followPanel(
                F,
                tint,
                () => {
                    state.dockInfo = false;
                },
                'Chiudi il pannello della stazione'
            );
    }
}

/** The view of a dock at a polar port (1.102.0): the panel of the cruiser with what the port does now and the
 * commands of the shuttle, and the card of the port, with why it stands over the pole. */
function portDockUI(mobile, tint, D) {
    const w = renderer.w,
        h = renderer.h,
        CR = state.cruise,
        sh = CR.shuttle,
        ship = currentShip(),
        system = world.systems[state.system],
        port = system && world.portsFor(system).find(p => p.slot === D.port);
    const unit = catalogue.modules.find(u => u.planetIndex === D.index),
        ships = port ? portTraffic(port, state.time) : [],
        moored = ships.filter(v => v.phase === 'ormeggio').length,
        planet = ships.filter(v => v.kind === 'navetta' && v.moving).length,
        moving = ships.filter(v => v.moving && v.kind !== 'navetta').length;
    const dockState = sh
            ? sh.mode === 'discesa'
                ? 'shuttle descending'
                : 'shuttle ascending'
            : D.phase === 'attraccato'
              ? 'docked'
              : D.phase === 'aggancio'
                ? 'clamping'
                : 'releasing',
        n = store.data.attracchi.length + store.data.porti.length;
    title(
        levelTrail(selected(), [
            ['CRUISER', null],
            ['PORT', null]
        ]),
        `${CRUISER_NAME} al ${D.name}`,
        mobile
            ? ''
            : sh
              ? 'La camera segue lo shuttle.'
              : 'SHUTTLE porta la nave dell’hangar sul pianeta; UNDOCK o Esc per ripartire.'
    );
    const B = (id, label, x, y, bw, bh, act, hint, o = {}) => {
        ui.button(id, label, x, y, bw, bh, act, { ...o, aria: hint });
    };
    const ready = D.phase === 'attraccato' && !sh,
        info = state.dockInfo && ready;
    const lines = [
        `Sopra il polo nord del pianeta dell’unità ${D.index + 1}${unit ? ', ' + unit.title : ''}`,
        `${moored} navi all’ormeggio · ${moving} in arrivo o in partenza · ${planet} ${planet === 1 ? 'navetta' : 'navette'} verso il pianeta`,
        `Shuttle: ${ship.name} · registro degli attracchi del taccuino: ${n}`
    ];
    const cmds = [
        [
            'dock-leave',
            'UNDOCK',
            leaveDock,
            'Il tubo rientra e la nave si allontana di fianco',
            { active: ready, disabled: !ready && D.phase !== 'aggancio' }
        ],
        [
            'dock-shuttle',
            'SHUTTLE',
            launchShuttle,
            `La nave ${ship.name} scende sul pianeta dalla baia del ${CRUISER_NAME}`,
            { active: ready, disabled: !ready }
        ],
        [
            'dock-ship',
            mobile ? 'SHIP' : 'SHIP · ' + ship.name,
            nextShuttle,
            'La nave seguente dell’hangar per lo shuttle',
            { disabled: !ready }
        ],
        [
            'dock-info',
            'INFO',
            () => {
                state.dockInfo = !state.dockInfo;
            },
            'La scheda del porto',
            { active: info, disabled: !ready }
        ]
    ];
    if (!mobile) {
        const x = 35,
            hw = Math.min(560, w - 35 - 24 - (info ? 337 : 0)),
            ph = 182,
            y = h - 60 - ph;
        ui.panel(x, y, hw, ph, tint, 0.86);
        ui.tag(`${CRUISER_NAME} · ${dockState}`, x + 18, y + 14, palette.lime);
        lines.forEach((t, i) =>
            wrapClipText(
                t,
                x + 18,
                y + 40 + i * 22,
                hw - 36,
                i < 2 ? 'mini' : 'micro',
                i < 2 ? palette.pale : palette.muted,
                1
            )
        );
        const cw = (hw - 32 - 6 * (cmds.length - 1)) / cmds.length;
        cmds.forEach(([id, label, act, hint, o], i) =>
            B(id, label, x + 16 + i * (cw + 6), y + ph - 50, cw, 36, act, hint, o)
        );
    } else {
        const y = 196;
        ui.panel(18, y, w - 36, 74, tint, 0.84);
        ui.tag(`${CRUISER_NAME} · ${dockState}`, 36, y + 14, palette.lime);
        wrapClipText(
            `${moored} all’ormeggio · ${moving} in transito · ${planet} verso il pianeta`,
            36,
            y + 32,
            w - 72,
            'micro',
            palette.pale,
            1
        );
        wrapClipText(`Shuttle: ${ship.name}`, 36, y + 51, w - 72, 'micro', palette.muted, 1);
        const cw = (w - 36 - 4 * (cmds.length - 1)) / cmds.length;
        cmds.forEach(([id, label, act, hint, o], i) => B(id, label, 18 + i * (cw + 4), y + 80, cw, 34, act, hint, o));
    }
    if (info && port) portCard(mobile, tint, D, port, unit, moored);
}

/** The card of a polar port: its numbers and why it stands over the pole. */
function portCard(mobile, tint, D, port, unit, moored) {
    const w = renderer.w,
        h = renderer.h,
        pw = mobile ? w - 36 : 320,
        px = mobile ? 18 : w - 24 - pw,
        py = mobile ? 320 : 110,
        ph = mobile ? h - 320 - 40 : h - 110 - 60;
    ui.panel(px, py, pw, ph, tint, 0.92);
    ui.tag('Portus Polaris', px + 18, py + 19, tint);
    ui.button(
        'port-close',
        'CHIUDI',
        px + pw - 16 - 78,
        py + 11,
        78,
        28,
        () => {
            state.dockInfo = false;
        },
        { aria: 'Chiudi la scheda del porto' }
    );
    let y = py + 50;
    ui.text(fit(D.name, pw - 36, 'sub'), px + 18, y, 'sub', palette.pale);
    y += 34;
    for (const [l, v] of [
        ['Pianeta', unit ? `Unità ${D.index + 1}, ${unit.title}` : `Unità ${D.index + 1}`],
        ['Altezza sul centro', `${num(port.height, 1)} unità, ${num(port.height / port.planetRadius, 1)} raggi`],
        ['Ormeggi', `10 e il molo del ${CRUISER_NAME}`],
        ['All’ormeggio', `${moored} ${moored === 1 ? 'nave' : 'navi'}`]
    ]) {
        ui.text(l, px + 18, y, 'micro', palette.muted);
        wrapClipText(v, px + 18 + (pw - 36) * 0.42, y, (pw - 36) * 0.58, 'micro', palette.pale, 2);
        y += 34;
    }
    ui.tag('Perché sopra il polo', px + 18, y + 6, palette.lime);
    y += 32;
    ui.wrap(
        'Un corpo in orbita gira in un piano che passa per il centro del pianeta, e così taglia due volte a ogni giro il piano dell’equatore, dove girano le stazioni del pianeta. Il porto resta invece sopra il polo nord: la spinta continua dei suoi motori bilancia l’attrazione del pianeta.',
        px + 18,
        y,
        pw - 36,
        palette.muted,
        21,
        9,
        'mini'
    );
}
