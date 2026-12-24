/** What the reader is touching and the clock of the frames: written by the events of the browser and by the loop, read
 * by the areas that move with a key, a finger or the pointer. */
import { FrameMeter } from '../../ui/diagnostics.js';

export const input = {
    /** Keys held down, for the explorer on the ground, the ship and the cruiser (1.68.0). */
    held: new Set(),
    /** The joystick of phones (1.68.0): its finger and where it points. */
    stick: null,
    /** Two fingers on the views with a zoom (1.80.0): the fingers and their distance in pixels. */
    pinch: null,
    /** The pointer pressed on the canvas, with the point where the drag began. */
    pointer: null,
    /** The slider being dragged. */
    slider: null,
    /** Where the pointer hovers, null on touch screens. */
    hover: null,
    /** On touch screens the first tap on an object names it, the second opens it. */
    touched: null
};

/** What the accessible layer shows now; an empty value makes semantic.js write it again. */
export const signatures = { buttons: '', text: '' };

/** The clock of the frames and the panel of the measurements (src/ui/diagnostics.js). */
export const frames = { previous: 0, request: 0, count: 0, meter: new FrameMeter(), panel: null, panelAt: 0 };
