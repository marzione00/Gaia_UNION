/** Mouse, pen and fingers on the canvas: buttons, sliders, drags of the view, joystick and pinch. */
import { clamp } from '../../renderer/math.js';
import { pinchFactor } from '../../scene/levels.js';
import { atlas, renderer, scenaFrontiera, ui } from '../core/context.js';
import { canvas } from '../core/dom.js';
import { input } from '../core/input.js';
import { hover, state } from '../core/state.js';
import { activeEducation } from '../core/units.js';
import { covered, mappaFrontiera, pinchable } from '../core/where.js';
import { moveStick, stickZone } from '../exploration/stick.js';
import { changeZoom } from '../navigation/levels.js';
import { scrollDaBarra } from '../screens/console/commands.js';
import { sceneBlocked } from '../screens/system/system.js';
import { tap } from './tap.js';

/** Buttons that act while they are held, each with its own finger: the jump and the jetpack of the explorer (1.76.0),
 * the afterburner and the brake of the flight (1.96.0). The field of the state keeps the finger. */
const HELD_BUTTONS = { 'explore-jump': 'jumpHeld', 'fly-boost': 'boostHeld', 'fly-brake': 'brakeHeld' };

/** Pixels a pointer may move and still count as a tap. */
const TAP_RANGE = 6;

function position(e) {
    const r = canvas.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
}

const inPinch = e => input.pinch && (e.pointerId === input.pinch.a || e.pointerId === input.pinch.b);
const onStick = e => input.stick && e.pointerId === input.stick.id;

function forgetHover() {
    hover.clear();
    state.hoveredTarget = null;
}

/** The joystick of the explorer (1.68.0) has its own finger, so another one can turn the view. */
function takeStick(e, x, y, button) {
    const zone = stickZone();
    if (!zone || button || input.stick || Math.hypot(x - zone.x, y - zone.y) >= zone.r * 1.35) return false;
    input.stick = { id: e.pointerId, v: [0, 0], push: 0, view: state.avatar.cam + (state.chaseOrbit || 0) };
    moveStick(x, y);
    canvas.setPointerCapture(e.pointerId);
    return true;
}

/** A second finger on a view with a zoom starts the pinch (1.80.0): spreading brings the camera closer, closing takes it
 * away and, at the farthest distance, climbs one level. */
function startPinch(e, x, y, button) {
    const first = input.pointer;
    if (first.pointerType !== 'touch' || e.pointerType !== 'touch' || input.pinch || first.blocked) return false;
    if ((button && !mappaFrontiera()) || !pinchable() || covered()) return false;
    input.pinch = {
        a: first.id,
        b: e.pointerId,
        at: { [first.id]: [first.x, first.y], [e.pointerId]: [x, y] },
        d: Math.hypot(first.x - x, first.y - y)
    };
    first.moved = true;
    try {
        canvas.setPointerCapture(e.pointerId);
    } catch {
        /* a pointer the browser no longer tracks */
    }
    return true;
}

function holdButton(e, button) {
    const field = HELD_BUTTONS[button?.id];
    if (!field || (field === 'jumpHeld' && button.disabled)) return false;
    // SALTA jumps as soon as it is pressed and, held, fires the jetpack.
    if (field === 'jumpHeld') state.jumpAsk = true;
    state[field] = e.pointerId;
    canvas.setPointerCapture(e.pointerId);
    return true;
}

export function pointerDown(e) {
    const [x, y] = position(e),
        button = ui.hit(x, y);
    if (e.pointerType === 'touch') state.touch = true;
    if (takeStick(e, x, y, button)) return;
    if (input.pointer && input.pointer.id !== e.pointerId) {
        if (startPinch(e, x, y, button)) return;
        if (input.pointer.pointerType === 'touch') return;
    }
    if (holdButton(e, button)) return;
    const pointer = {
        id: e.pointerId,
        x,
        y,
        startX: x,
        startY: y,
        moved: false,
        pointerType: e.pointerType || 'mouse',
        blocked:
            (!!button && !mappaFrontiera()) ||
            !!state.zoneMap ||
            !!state.chart ||
            (['galaxy', 'system'].includes(state.scene) && sceneBlocked(x, y))
    };
    input.pointer = pointer;
    // On the register of the console a drag scrolls the lines; on the scroll bar it follows the bar (2.5.0).
    if (state.scene === 'terminale' && button) {
        if (button.id === 'term-focus' || button.id.startsWith('term-scelta-')) {
            pointer.registro = true;
            pointer.scrollInizio = state.termScroll;
        }
        if (button.id === 'term-barra') {
            pointer.barra = true;
            scrollDaBarra(y);
        }
    }
    forgetHover();
    input.slider = button?.slider ? button : null;
    if (input.slider) ui.activate(input.slider, x);
    canvas.setPointerCapture(e.pointerId);
}

function movePinch(e, x, y) {
    const { pinch } = input;
    pinch.at[e.pointerId] = [x, y];
    const [p, q] = [pinch.at[pinch.a], pinch.at[pinch.b]],
        d = Math.hypot(p[0] - q[0], p[1] - q[1]);
    if (d <= 0) return;
    changeZoom(pinchFactor(pinch.d, d));
    pinch.d = d;
}

/** Whether a drag turns the camera: the views of the map, and the 3D scene of a guided unit. */
function turnsCamera() {
    if (['galaxy', 'system', 'orbit', 'surface', 'research', 'craft'].includes(state.scene)) return true;
    if (!['mission', 'pilot'].includes(state.scene) || covered()) return false;
    return activeEducation().scene.contains(input.pointer.startX, input.pointer.startY);
}

function dragView(dx, dy) {
    atlas?.cancelFlight();
    if (mappaFrontiera()) scenaFrontiera.gira(dx, dy);
    else if (turnsCamera()) {
        state.yaw += dx * 0.006;
        state.pitch = clamp(state.pitch + dy * 0.003, 0.1, 1.2);
    } else state.scroll = clamp(state.scroll - dy, 0, state.maxScroll);
}

/** The lines of the register follow the finger. */
function dragConsole(y) {
    const { pointer } = input,
        lines = Math.round((y - pointer.startY) / (state.termGrid.riga || 21));
    state.termScroll = clamp(pointer.scrollInizio + lines, 0, state.termGrid.maxScroll);
}

function drag(x, y) {
    const { pointer, slider } = input,
        piloting = (state.flight && state.scene === 'surface') || (state.cruise && state.scene === 'system');
    if (slider) ui.activate(ui.buttons.find(b => b.id === slider.id) || slider, x);
    else if (pointer.barra) scrollDaBarra(y);
    else if (pointer.moved && pointer.registro && state.termGrid) dragConsole(y);
    else if (pointer.moved && !pointer.blocked) {
        // In flight (1.96.0) dragging on the view steers the ship: the farther from where the drag began, the sharper.
        if (piloting)
            state.steer = [
                clamp((x - pointer.startX) / (renderer.w * 0.2), -1, 1),
                clamp((y - pointer.startY) / (renderer.h * 0.2), -1, 1)
            ];
        else dragView(x - pointer.x, y - pointer.y);
    }
}

function cursor() {
    if (ui.hover || (mappaFrontiera() && scenaFrontiera.puntata)) return 'pointer';
    return state.scene === 'galaxy' || mappaFrontiera() ? 'grab' : 'default';
}

export function pointerMoved(e) {
    const [x, y] = position(e);
    if (onStick(e)) return moveStick(x, y);
    if (inPinch(e)) return movePinch(e, x, y);
    const { pointer } = input;
    if (pointer && e.pointerId !== pointer.id) return;
    input.hover = { x, y };
    if (e.pointerType !== 'touch') input.touched = null;
    ui.hover = ui.hit(x, y)?.id || null;
    canvas.style.cursor = cursor();
    if (!pointer) return;
    pointer.moved ||= Math.hypot(x - pointer.startX, y - pointer.startY) > TAP_RANGE;
    drag(x, y);
    pointer.x = x;
    pointer.y = y;
}

/** Lifts the finger of a held button; true when it was one. */
function releaseHeld(e) {
    for (const field of Object.values(HELD_BUTTONS))
        if (state[field] === e.pointerId) {
            state[field] = null;
            return true;
        }
    return false;
}

export function pointerUp(e) {
    const [x, y] = position(e);
    if (releaseHeld(e)) return;
    if (onStick(e)) {
        input.stick = null;
        return;
    }
    // Lifting either finger ends the pinch; the other finger no longer taps.
    if (inPinch(e)) {
        input.pinch = null;
        if (input.pointer) input.pointer.moved = true;
        if (input.pointer?.id === e.pointerId) input.pointer = null;
        return;
    }
    if (input.pointer && e.pointerId !== input.pointer.id) return;
    if (input.pointer && !input.pointer.moved && !input.slider) tap(x, y);
    input.pointer = null;
    input.slider = null;
    state.steer = null;
}

export function pointerCancelled(e) {
    state.steer = null;
    if (state.boostHeld === e.pointerId) state.boostHeld = null;
    if (state.brakeHeld === e.pointerId) state.brakeHeld = null;
    if (inPinch(e)) input.pinch = null;
    if (state.jumpHeld === e.pointerId) {
        state.jumpHeld = null;
        return;
    }
    if (onStick(e)) {
        input.stick = null;
        return;
    }
    input.pointer = null;
    input.slider = null;
    forgetHover();
}

export function pointerLeft() {
    input.hover = null;
    forgetHover();
    ui.hover = null;
}

/** The window lost the focus: nothing stays pressed. */
export function releaseAll() {
    input.held.clear();
    input.stick = null;
    for (const field of Object.values(HELD_BUTTONS)) state[field] = null;
    state.steer = null;
}
