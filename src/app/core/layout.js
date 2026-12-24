/** Measures of the page shared by the canvas and by the HTML pages over it. */
import { renderer } from './context.js';

/** Height of the top bar, below which every page starts: on narrow screens it has two rows. */
export const barHeight = () => (renderer.w < 850 ? 98 : 82);
