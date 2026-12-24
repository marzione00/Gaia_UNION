/** Una pagina finta in cui l'applicazione gira dentro Node, senza browser e senza scheda grafica: gli elementi, gli
 * eventi, il deposito del diario, i file del sito e un WebGL che accetta ogni chiamata e conta quelle che disegnano.
 * Serve alla prova dell'applicazione (tools/collaudo/applicazione.mjs) e al confronto fra due versioni
 * (tools/confronto/). L'orologio va avanti soltanto quando lo dice chi la usa. */
import fs from 'node:fs';
import path from 'node:path';

const radice = path.resolve(import.meta.dirname, '../..');

/** I nomi di WebGL che l'applicazione chiede, con i valori veri. */
const COSTANTI = {
    ARRAY_BUFFER: 0x8892,
    ELEMENT_ARRAY_BUFFER: 0x8893,
    BLEND: 0x0be2,
    CLAMP_TO_EDGE: 0x812f,
    COLOR_ATTACHMENT0: 0x8ce0,
    COLOR_BUFFER_BIT: 0x4000,
    DEPTH_ATTACHMENT: 0x8d00,
    DEPTH_BUFFER_BIT: 0x100,
    DEPTH_COMPONENT: 0x1902,
    DEPTH_COMPONENT24: 0x81a6,
    DEPTH_TEST: 0xb71,
    DYNAMIC_DRAW: 0x88e8,
    FLOAT: 0x1406,
    FRAMEBUFFER: 0x8d40,
    FRAMEBUFFER_COMPLETE: 0x8cd5,
    LINEAR: 0x2601,
    MAX_TEXTURE_SIZE: 0x0d33,
    NEAREST: 0x2600,
    NONE: 0,
    ONE: 1,
    ONE_MINUS_SRC_ALPHA: 0x303,
    POINTS: 0,
    POLYGON_OFFSET_FILL: 0x8037,
    RENDERBUFFER: 0x8d41,
    RGBA: 0x1908,
    RGBA8: 0x8058,
    SRC_ALPHA: 0x302,
    TEXTURE0: 0x84c0,
    TEXTURE1: 0x84c1,
    TEXTURE2: 0x84c2,
    TEXTURE_2D: 0xde1,
    TEXTURE_MAG_FILTER: 0x2800,
    TEXTURE_MIN_FILTER: 0x2801,
    TEXTURE_WRAP_S: 0x2802,
    TEXTURE_WRAP_T: 0x2803,
    TRIANGLES: 4,
    UNSIGNED_BYTE: 0x1401,
    UNSIGNED_INT: 0x1405,
    COMPILE_STATUS: 0x8b81,
    FRAGMENT_SHADER: 0x8b30,
    LINEAR_MIPMAP_LINEAR: 0x2703,
    LINK_STATUS: 0x8b82,
    RENDERER: 0x1f01,
    SHADING_LANGUAGE_VERSION: 0x8b8c,
    STATIC_DRAW: 0x88e4,
    UNPACK_FLIP_Y_WEBGL: 0x9240,
    VERSION: 0x1f02,
    VERTEX_SHADER: 0x8b31,
    SCISSOR_TEST: 0x0c11
};

/** Il contesto grafico: `conti` tiene i disegni e i punti dell'ultimo fotogramma. */
function graficaFinta(conti) {
    let ultimo = 0;
    const risposte = {
        getParameter: chiave => (chiave === COSTANTI.MAX_TEXTURE_SIZE ? 4096 : 'Adapter, not GPU'),
        getExtension: () => null,
        getError: () => 0,
        getShaderParameter: () => true,
        getProgramParameter: () => true,
        checkFramebufferStatus: () => COSTANTI.FRAMEBUFFER_COMPLETE,
        drawElements: () => conti.draws++,
        drawArrays: (tipo, _da, quanti) => tipo === COSTANTI.POINTS && conti.points.push(quanti)
    };
    return new Proxy(COSTANTI, {
        get(costanti, nome) {
            if (nome in costanti) return costanti[nome];
            if (nome in risposte) return risposte[nome];
            const crea = nome.startsWith('create') || nome === 'getUniformLocation';
            return () => (crea ? { ref: ++ultimo } : null);
        }
    });
}

const niente = () => {};

function elementoFinto(nome, eventi, grafica) {
    return {
        name: nome,
        style: {
            setProperty(k, v) {
                this[k] = v;
            },
            removeProperty(k) {
                delete this[k];
            }
        },
        dataset: {},
        value: '',
        textContent: '',
        children: [],
        clientWidth: 1280,
        clientHeight: 900,
        width: 1280,
        height: 900,
        classList: { add: niente, remove: niente, toggle: niente, contains: () => false },
        addEventListener: (tipo, ascolta) => eventi.set(nome + ':' + tipo, ascolta),
        append(...figli) {
            this.children.push(...figli);
        },
        replaceChildren(...figli) {
            this.children = figli;
        },
        querySelector(selettore) {
            const id = /data-id="([^"]+)"/.exec(selettore)?.[1];
            return this.children.find(e => id && e.dataset?.id === id) || null;
        },
        querySelectorAll: () => [],
        closest: () => null,
        contains: () => false,
        getAttribute: () => null,
        hasAttribute: () => false,
        focus() {
            document.activeElement = this;
            this.onfocus?.();
        },
        blur() {
            this.onblur?.();
            document.activeElement = null;
        },
        getContext: () => grafica,
        getBoundingClientRect() {
            return { left: 0, top: 0, width: this.clientWidth, height: this.clientHeight };
        },
        ...Object.fromEntries(
            [
                'setAttribute',
                'removeAttribute',
                'remove',
                'scrollTo',
                'click',
                'insertAdjacentHTML',
                'prepend',
                'before',
                'after',
                'setSelectionRange',
                'select',
                'setPointerCapture',
                'releasePointerCapture'
            ].map(k => [k, niente])
        )
    };
}

/** Un file del sito, letto dal disco come se arrivasse dalla rete. */
async function scarica(indirizzo) {
    const file = path.resolve(radice, indirizzo),
        esiste = fs.existsSync(file);
    return {
        ok: esiste,
        status: esiste ? 200 : 404,
        text: async () => fs.readFileSync(file, 'utf8'),
        json: async () => JSON.parse(fs.readFileSync(file, 'utf8')),
        arrayBuffer: async () => {
            const b = fs.readFileSync(file);
            return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength);
        }
    };
}

class ImmagineFinta {
    set src(indirizzo) {
        this.indirizzo = indirizzo;
        queueMicrotask(() => this.onload?.());
    }
    get src() {
        return this.indirizzo;
    }
}

/** Mette in `globalThis` tutto ciò che un browser offre. Va chiamata prima di importare l'applicazione. */
function preparaBrowser({ indirizzo, eventi, elementi, elemento, orologio }) {
    const deposito = new Map(),
        cambiaIndirizzo = (_stato, _titolo, hash) => {
            location.hash = hash;
        };
    Object.assign(globalThis, {
        window: globalThis,
        devicePixelRatio: 1,
        innerWidth: 1280,
        innerHeight: 900,
        addEventListener: (tipo, ascolta) => eventi.set('window:' + tipo, ascolta),
        open: () => null,
        performance: { now: () => orologio.ora },
        document: {
            querySelector: s => elementi[s] || null,
            querySelectorAll: () => [],
            getElementById: s => elementi['#' + s] || null,
            createElement: elemento,
            createDocumentFragment: () => elemento('frammento'),
            createTextNode: textContent => ({ textContent }),
            addEventListener: niente,
            hasFocus: () => true,
            hidden: false,
            body: elemento('body'),
            head: elemento('head'),
            documentElement: elemento('html')
        },
        matchMedia: () => ({ matches: false }),
        location: { href: 'http://gaia.local/', hash: indirizzo },
        history: { pushState: cambiaIndirizzo, replaceState: cambiaIndirizzo },
        localStorage: { getItem: k => deposito.get(k) || null, setItem: (k, v) => deposito.set(k, v) },
        fetch: scarica,
        Image: ImmagineFinta,
        requestAnimationFrame: disegna => {
            orologio.prossimo = disegna;
            return 1;
        },
        cancelAnimationFrame: niente
    });
    URL.createObjectURL = () => 'blob:finto';
    URL.revokeObjectURL = niente;
}

/** Apre l'applicazione di `sorgenti` all'indirizzo dato e aspetta che sia pronta. Restituisce i comandi per usarla. */
export async function apriPagina({ sorgenti = radice, indirizzo = '#/galaxy' } = {}) {
    const eventi = new Map(),
        conti = { points: [], draws: 0 },
        orologio = { ora: 1000, prossimo: null },
        grafica = graficaFinta(conti),
        elemento = nome => elementoFinto(nome, eventi, grafica),
        elementi = Object.fromEntries(
            ['gaia', 'error', 'editor', 'semantic', 'status', 'fileInput', 'semantic-text'].map(x => [
                '#' + x,
                elemento(x)
            ])
        ),
        errore = () => elementi['#error'].children.map(x => x.textContent).join(' ');
    preparaBrowser({ indirizzo, eventi, elementi, elemento, orologio });
    const { stars } = await import(path.join(sorgenti, 'src/scene/data.js'));
    // Il solo lavoro in sottofondo che serve qui è quello delle stelle; gli altri li fa l'applicazione da sé.
    globalThis.Worker = class {
        postMessage({ count, seed }) {
            queueMicrotask(() => this.onmessage({ data: { values: stars(count, seed) } }));
        }
        terminate() {}
    };
    await import(path.join(sorgenti, 'src/app.js'));
    for (let n = 0; n < 2000 && !globalThis.GAIA?.atlas; n++) await new Promise(r => setImmediate(r));
    if (!globalThis.GAIA) throw Error('L’applicazione non parte: ' + errore());
    return {
        eventi,
        elementi,
        /** Disegna un fotogramma dopo `ms` millisecondi e dice quanto ha disegnato. */
        async fotogramma(ms = 16) {
            Object.assign(conti, { points: [], draws: 0 });
            orologio.ora += ms;
            orologio.prossimo(orologio.ora);
            await new Promise(r => setImmediate(r));
            if (elementi['#error'].style.display === 'block') throw Error('La scena si è fermata: ' + errore());
            return { ...conti };
        },
        /** Tocca lo schermo in un punto, con il mouse o con un dito. */
        tocca(x, y, pointerType = 'mouse') {
            const e = { clientX: x, clientY: y, pointerId: 1, pointerType, preventDefault: niente };
            eventi.get('gaia:pointerdown')(e);
            eventi.get('gaia:pointerup')(e);
        }
    };
}
