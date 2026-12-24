/** The card of what the pointer is over. */
import { clamp, color } from '../../../renderer.js';
import { unitPlace } from '../../../scene/systems.js';
import { followKey } from '../../../scene/world/follow.js';
import { palette, fmtNum } from '../../../ui/toolkit.js';
import { catalogue, renderer, ui, world } from '../../core/context.js';
import { canvas } from '../../core/dom.js';
import { input } from '../../core/input.js';
import { hover, state } from '../../core/state.js';
import { wrapClipText } from '../../core/text.js';
import { sectorColors } from '../../core/units.js';
import { CRAFT_STYLE } from '../craft/craft.js';
import { sceneBlocked } from './system.js';

export function drawHover() {
    // The cruiser (1.100.0) has its own marks in the view.
    if (state.scene === 'galaxy' || state.cruise) return;
    if (!['galaxy', 'system'].includes(state.scene)) {
        state.hoveredTarget = null;
        hover.clear();
        return;
    }
    const focus = /^scene-(system|planet)-(\d+)$/.exec(ui.focus || '');
    let hit = null;
    if (focus && focus[1] === (state.scene === 'galaxy' ? 'system' : 'planet') && !state.menu && !state.settings) {
        const index = Number(focus[2]);
        hit = world.projections.find(p => p.type === focus[1] && p.index === index) || {
            type: focus[1],
            index,
            x: renderer.w * 0.5,
            y: renderer.h * 0.45,
            depth: 1,
            r: 14
        };
    } else if (input.touched)
        hit =
            world.projections.find(p => p.type === input.touched.type && p.index === input.touched.index) ||
            input.touched;
    else if (input.hover) {
        const { x, y } = input.hover;
        hit = hover.update(
            world.pick(x, y, state),
            performance.now(),
            !!input.pointer || sceneBlocked(x, y) || !!ui.hit(x, y) || world.cameraProgress < 1
        );
    } else hover.clear();
    if (world.cameraProgress < 1 || state.menu || state.settings) hit = null;
    // The followed object has its panel: no hover card on it (1.58.0).
    if (
        hit &&
        state.scene === 'system' &&
        state.follow &&
        (hit.type === 'star'
            ? state.follow.kind === 'star'
            : hit.type === 'belt'
              ? state.follow.kind === 'belt' && state.follow.k === hit.index
              : hit.type === 'ambient'
                ? state.follow.kind === 'planet' && state.follow.slot === hit.body?.slot
                : hit.follow && followKey(hit.follow) === followKey(state.follow))
    )
        hit = null;
    state.hoveredTarget = hit;
    if (input.hover) canvas.style.cursor = ui.hit(input.hover.x, input.hover.y) ? 'pointer' : hit ? 'pointer' : 'grab';
    if (!hit) return;
    const p = world.projections.find(p => p.index === hit.index && p.type === hit.type) || hit;
    if (p.depth > 0 && p.x >= 0 && p.x < renderer.w && p.y >= 235 && p.y < renderer.h - 115) {
        renderer.hexagon(p.x, p.y, Math.max(13, p.r + 4), color('#061f28', 0.05), palette.lime);
    }
    if (renderer.w < 850) return;
    const pw = 336,
        ph = 190;
    let x = (p.x || renderer.w * 0.5) + 22,
        y = (p.y || renderer.h * 0.45) - 60;
    if (x + pw > renderer.w - 25) x = (p.x || renderer.w * 0.5) - pw - 22;
    x = clamp(x, 20, renderer.w - pw - 20);
    y = clamp(y, 238, renderer.h - ph - 118);
    // Beside the panel «Che cosa succede», never over it (1.58.0).
    if (state.scene === 'system' && state.follow && x + pw > renderer.w - 345)
        x = Math.max(20, (p.x || renderer.w * 0.5) - pw - 22);
    ui.panel(x, y, pw, ph, palette.lime, 0.97);
    if (hit.type === 'system') {
        const system = world.systems[hit.index];
        ui.tag(system.discipline + ' · ' + system.name, x + 16, y + 16, sectorColors[system.sector]);
        ui.text(system.planets.length + ' unità in ordine di studio', x + 16, y + 45, 'mini', palette.pale);
        wrapClipText(system.description, x + 16, y + 73, pw - 32, 'mini', palette.muted, 4);
        ui.text('CLIC PER SCEGLIERE L’AREA', x + 16, y + ph - 26, 'micro', palette.lime);
    } else if (hit.type === 'craft') {
        const e = p.entry || hit.entry,
            lines = p.lines || hit.lines || [],
            [tint, label] = CRAFT_STYLE[e.style];
        ui.tag(
            (e.kind === 'nave'
                ? 'NAVE'
                : e.kind === 'minaccia'
                  ? 'MINACCIA'
                  : e.kind === 'servizio'
                    ? 'SERVIZIO'
                    : 'STAZIONE') +
                ' · ' +
                label.toUpperCase(),
            x + 16,
            y + 16,
            tint
        );
        ui.text(e.name, x + 16, y + 45, 'mini', palette.pale);
        lines.forEach((t, k) => ui.text(t, x + 16, y + 71 + k * 20, 'micro', k ? palette.muted : palette.amber));
        wrapClipText(
            e.about || e.typeName + ', lunga ' + e.size + '.',
            x + 16,
            y + 71 + lines.length * 20 + 6,
            pw - 32,
            'micro',
            palette.muted,
            2
        );
        ui.text(
            p.follow ? 'CLIC PER SEGUIRLO DA VICINO' : e.typeName.toUpperCase(),
            x + 16,
            y + ph - 26,
            'micro',
            p.follow ? palette.lime : palette.dim
        );
    } else if (hit.type === 'ambient') {
        const body = world.systems[state.system].bodies[hit.index];
        ui.tag(
            'CORPO ' + String(body.slot + 1).padStart(2, '0') + ' / ' + body.profile.name.toUpperCase(),
            x + 16,
            y + 16,
            palette.muted
        );
        ui.text('Pianeta di contorno', x + 16, y + 45, 'mini', palette.pale);
        wrapClipText(
            body.profile.name +
                ' con ' +
                body.moons +
                ' lune' +
                (body.rings ? ' e anelli' : '') +
                ', a ' +
                fmtNum(body.a, 2) +
                ' UA dalla stella. Non contiene unità di studio.',
            x + 16,
            y + 73,
            pw - 32,
            'mini',
            palette.muted,
            4
        );
        ui.text('CLIC PER SEGUIRLO DA VICINO', x + 16, y + ph - 26, 'micro', palette.lime);
    } else if (hit.type === 'comet') {
        ui.tag('COMETA', x + 16, y + 16, palette.cyan);
        ui.text(hit.name, x + 16, y + 45, 'mini', palette.pale);
        hit.lines.forEach((t, k) => wrapClipText(t, x + 16, y + 73 + k * 20, pw - 32, 'micro', palette.muted, 1));
        ui.text('CLIC PER SEGUIRLA DA VICINO', x + 16, y + ph - 26, 'micro', palette.lime);
    } else if (hit.type === 'belt') {
        const b = hit.belt;
        ui.tag('CINTURA', x + 16, y + 16, palette.amber);
        ui.text(b.name, x + 16, y + 45, 'mini', palette.pale);
        wrapClipText(
            `${b.count} rocce disegnate, ${b.kind === 'ghiacciata' ? 'ghiaccio e roccia oltre i pianeti' : 'roccia e metalli fra i pianeti'}; ogni anello gira con la sua velocità.`,
            x + 16,
            y + 73,
            pw - 32,
            'mini',
            palette.muted,
            3
        );
        ui.text('CLIC PER SEGUIRLA DA VICINO', x + 16, y + ph - 26, 'micro', palette.lime);
    } else if (hit.type === 'star') {
        const sub = world.followSubject({ follow: { kind: 'star' }, system: state.system, time: state.time })?.subject;
        ui.tag('STELLA DEL SISTEMA', x + 16, y + 16, palette.amber);
        ui.text(sub?.name || 'Stella', x + 16, y + 45, 'mini', palette.pale);
        if (sub)
            wrapClipText(
                `Nana di tipo ${sub.spt}, ${Math.round(sub.teff)} K, ${fmtNum(sub.L, 3)} volte la luminosità del Sole.`,
                x + 16,
                y + 73,
                pw - 32,
                'mini',
                palette.muted,
                3
            );
        ui.text('CLIC PER SEGUIRLA DA VICINO', x + 16, y + ph - 26, 'micro', palette.lime);
    } else {
        const m = catalogue.modules[hit.index],
            place = unitPlace(hit.index);
        ui.tag('UNITÀ ' + place.position + ' DI ' + place.count, x + 16, y + 16, sectorColors[m.sector]);
        ui.text(m.title, x + 16, y + 45, 'mini', palette.pale);
        wrapClipText(m.description, x + 16, y + 73, pw - 32, 'mini', palette.muted, 4);
        ui.text('CLIC PER AVVICINARTI AL PIANETA', x + 16, y + ph - 26, 'micro', palette.lime);
    }
}
