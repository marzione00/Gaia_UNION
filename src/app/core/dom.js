/** The elements of index.html the application works with. */
const element = selector => globalThis.document?.querySelector(selector) ?? null;

/** The canvas where the scene and the interface are drawn. */
export const canvas = element('#gaia');
/** The page shown when the site cannot go on (frame/failure.js). */
export const error = element('#error');
/** The hidden field that receives what the reader types on the canvas (input/editing.js). */
export const editor = element('#editor');
/** The buttons of the view for the keyboard and for screen readers (semantic.js). */
export const semantic = element('#semantic');
