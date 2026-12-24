/** The card of what the pointer is over. */
import { clamp, color } from '../../../renderer/math.js';
import { unitPlace } from '../../../scene/systems.js';
import { followKey } from '../../../scene/world/follow.js';
import { fmtNum, palette } from '../../../ui/toolkit.js';
import { catalogue, renderer, ui, world } from '../../core/context.js';
import { canvas } from '../../core/dom.js';
import { input } from '../../core/input.js';
import { hover, state } from '../../core/state.js';
import { wrapClipText } from '../../core/text.js';
import { sectorColors } from '../../core/units.js';
import { covered } from '../../core/where.js';
import { CRAFT_STYLE } from '../craft/craft.js';
import { sceneBlocked } from './system.js';

/** The lines of every card: a tag, the name, a text and what a click does. */
function drawLines({ x, y, w, h }, { tag, tint, name, text, rows = 4, click }) {
    ui.tag(tag, x + 16, y + 16, tint);
    ui.text(name, x + 16, y + 45, 'mini', palette.pale);
    if (text) wrapClipText(text, x + 16, y + 73, w - 32, 'mini', palette.muted, rows);
    ui.text(click, x + 16, y + h - 26, 'micro', palette.lime);
}

const CRAFT_WORDS = { nave: 'NAVE', minaccia: 'MINACCIA', servizio: 'SERVIZIO' };

/** The cards, one for each kind of object of the scene. */
const CARDS = {
    system(hit, box) {
        const system = world.systems[hit.index];
        drawLines(box, {
            tag: system.discipline + ' · ' + system.name,
            tint: sectorColors[system.sector],
            name: system.planets.length + ' unità in ordine di studio',
            text: system.description,
            click: 'CLIC PER SCEGLIERE L’AREA'
        });
    },
    craft(hit, { x, y, w, h }, mark) {
        const e = mark.entry || hit.entry,
            lines = mark.lines || hit.lines || [],
            [tint, label] = CRAFT_STYLE[e.style];
        ui.tag((CRAFT_WORDS[e.kind] || 'STAZIONE') + ' · ' + label.toUpperCase(), x + 16, y + 16, tint);
        ui.text(e.name, x + 16, y + 45, 'mini', palette.pale);
        lines.forEach((t, k) => ui.text(t, x + 16, y + 71 + k * 20, 'micro', k ? palette.muted : palette.amber));
        wrapClipText(
            e.about || e.typeName + ', lunga ' + e.size + '.',
            x + 16,
            y + 77 + lines.length * 20,
            w - 32,
            'micro',
            palette.muted,
            2
        );
        const [click, colour] = mark.follow
            ? ['CLIC PER SEGUIRLO DA VICINO', palette.lime]
            : [e.typeName.toUpperCase(), palette.dim];
        ui.text(click, x + 16, y + h - 26, 'micro', colour);
    },
    ambient(hit, box) {
        const body = world.systems[state.system].bodies[hit.index],
            { profile } = body;
        drawLines(box, {
            tag: 'CORPO ' + String(body.slot + 1).padStart(2, '0') + ' / ' + profile.name.toUpperCase(),
            tint: palette.muted,
            name: 'Pianeta di contorno',
            text:
                profile.name +
                ' con ' +
                body.moons +
                ' lune' +
                (body.rings ? ' e anelli' : '') +
                ', a ' +
                fmtNum(body.a, 2) +
                ' UA dalla stella. Non contiene unità di studio.',
            click: 'CLIC PER SEGUIRLO DA VICINO'
        });
    },
    comet(hit, box) {
        drawLines(box, { tag: 'COMETA', tint: palette.cyan, name: hit.name, click: 'CLIC PER SEGUIRLA DA VICINO' });
        hit.lines.forEach((t, k) =>
            wrapClipText(t, box.x + 16, box.y + 73 + k * 20, box.w - 32, 'micro', palette.muted, 1)
        );
    },
    belt({ belt }, box) {
        drawLines(box, {
            tag: 'CINTURA',
            tint: palette.amber,
            name: belt.name,
            text: `${belt.count} rocce disegnate, ${belt.kind === 'ghiacciata' ? 'ghiaccio e roccia oltre i pianeti' : 'roccia e metalli fra i pianeti'}; ogni anello gira con la sua velocità.`,
            rows: 3,
            click: 'CLIC PER SEGUIRLA DA VICINO'
        });
    },
    star(hit, box) {
        const star = world.followSubject({ follow: { kind: 'star' }, system: state.system, time: state.time })?.subject;
        drawLines(box, {
            tag: 'STELLA DEL SISTEMA',
            tint: palette.amber,
            name: star?.name || 'Stella',
            text:
                star &&
                `Nana di tipo ${star.spt}, ${Math.round(star.teff)} K, ${fmtNum(star.L, 3)} volte la luminosità del Sole.`,
            rows: 3,
            click: 'CLIC PER SEGUIRLA DA VICINO'
        });
    }
};

/** A planet with a unit. */
function drawUnitCard(hit, box) {
    const m = catalogue.modules[hit.index],
        place = unitPlace(hit.index);
    drawLines(box, {
        tag: 'UNITÀ ' + place.position + ' DI ' + place.count,
        tint: sectorColors[m.sector],
        name: m.title,
        text: m.description,
        click: 'CLIC PER AVVICINARTI AL PIANETA'
    });
}

/** What the reader points at: the button with the focus, the object tapped, or the one under the pointer. */
function pointedAt() {
    const focus = /^scene-planet-(\d+)$/.exec(ui.focus || ''),
        projection = (type, index) => world.projections.find(p => p.type === type && p.index === index);
    if (focus && !covered()) {
        const index = Number(focus[1]),
            middle = { type: 'planet', index, x: renderer.w * 0.5, y: renderer.h * 0.45, depth: 1, r: 14 };
        return projection('planet', index) || middle;
    }
    if (input.touched) return projection(input.touched.type, input.touched.index) || input.touched;
    if (input.hover) {
        const { x, y } = input.hover,
            busy = !!input.pointer || sceneBlocked(x, y) || !!ui.hit(x, y) || world.cameraProgress < 1;
        return hover.update(world.pick(x, y, state), performance.now(), busy);
    }
    hover.clear();
    return null;
}

/** Whether the object is the one followed by the camera, which has its own panel (1.58.0). */
function followed(hit) {
    const { follow } = state;
    if (state.scene !== 'system' || !follow) return false;
    if (hit.type === 'star') return follow.kind === 'star';
    if (hit.type === 'belt') return follow.kind === 'belt' && follow.k === hit.index;
    if (hit.type === 'ambient') return follow.kind === 'planet' && follow.slot === hit.body?.slot;
    return hit.follow && followKey(hit.follow) === followKey(follow);
}

/** The place of the card: beside the object, inside the screen and never over the panel «Che cosa succede» (1.58.0). */
function cardBox(mark) {
    const w = 336,
        h = 190,
        px = mark.x || renderer.w * 0.5,
        left = px - w - 22;
    let x = px + 22;
    if (x + w > renderer.w - 25) x = left;
    x = clamp(x, 20, renderer.w - w - 20);
    if (state.scene === 'system' && state.follow && x + w > renderer.w - 345) x = Math.max(20, left);
    return { x, y: clamp((mark.y || renderer.h * 0.45) - 60, 238, renderer.h - h - 118), w, h };
}

export function drawHover() {
    // The cruiser (1.100.0) has its own marks in the view.
    if (state.scene === 'galaxy' || state.cruise) return;
    if (state.scene !== 'system') {
        state.hoveredTarget = null;
        hover.clear();
        return;
    }
    const pointed = pointedAt(),
        hidden = !pointed || world.cameraProgress < 1 || covered() || followed(pointed),
        hit = hidden ? null : pointed;
    state.hoveredTarget = hit;
    if (input.hover) canvas.style.cursor = hit || ui.hit(input.hover.x, input.hover.y) ? 'pointer' : 'grab';
    if (!hit) return;
    const mark = world.projections.find(p => p.index === hit.index && p.type === hit.type) || hit,
        inView = mark.depth > 0 && mark.x >= 0 && mark.x < renderer.w && mark.y >= 235 && mark.y < renderer.h - 115;
    if (inView) renderer.hexagon(mark.x, mark.y, Math.max(13, mark.r + 4), color('#061f28', 0.05), palette.lime);
    if (renderer.w < 850) return;
    const box = cardBox(mark);
    ui.panel(box.x, box.y, box.w, box.h, palette.lime, 0.97);
    (CARDS[hit.type] || drawUnitCard)(hit, box, mark);
}
