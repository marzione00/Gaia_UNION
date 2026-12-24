/** Small fallbacks for Safari 15.0 to 15.3 (1.104.3), which have WebGL 2 and module workers but lack
 * Array.prototype.at, String.prototype.at, Object.hasOwn and structuredClone, all added in Safari 15.4.
 * Imported first by src/app.js and by every worker, so that no module runs before them. */
const define = (target, name, value) => {
    if (target && !(name in target)) Object.defineProperty(target, name, { value, writable: true, configurable: true });
};
function at(i) {
    const n = this.length;
    let k = Math.trunc(Number(i)) || 0;
    if (k < 0) k += n;
    return k < 0 || k >= n ? undefined : this[k];
}
define(Array.prototype, 'at', at);
define(String.prototype, 'at', at);
if (typeof Int8Array !== 'undefined') define(Object.getPrototypeOf(Int8Array.prototype), 'at', at);
define(Object, 'hasOwn', (o, k) => Object.prototype.hasOwnProperty.call(o, k));
// The clones of the site hold plain data (scenarios of the laboratories, state of the missions): JSON is enough.
if (typeof globalThis.structuredClone !== 'function')
    globalThis.structuredClone = v => (v === undefined ? v : JSON.parse(JSON.stringify(v)));
