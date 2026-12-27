/** The map of the galaxy: search, routes, history, controls. Its methods live in atlas-ui/, by subject. */
import { compose } from '../compose.js';
import { cameraMethods } from './atlas-ui/camera.js';
import { controlsMethods } from './atlas-ui/controls.js';
import { drawMethods } from './atlas-ui/draw.js';
import { sheetsMethods } from './atlas-ui/sheets.js';
import { welcomeMethods } from './atlas-ui/welcome.js';
import { studyMethods } from './atlas-ui/study.js';
import { semanticMethods } from './atlas-ui/semantic.js';
import { color } from '../renderer/math.js';
import { AREAS, indicesForSystem, SYSTEM_COUNT, systemForPlanet } from '../scene/systems.js';
import { palette, caseLabel } from '../ui/toolkit.js';
import { atlasLayout, cleanAtlas, contains, DISCIPLINES, rememberVisit, searchModules } from './atlas-model.js';
import { AtlasScene } from './atlas-scene.js';
import { exploration, passagesOf } from './passages.js';

const basePalette = Object.fromEntries(Object.entries(palette).map(([k, v]) => [k, [...v]]));

export class AtlasUI {
    constructor(R, world, store, catalogue, bundle, api) {
        Object.assign(this, { R, world, store, catalogue, bundle, api });
        this.scene = new AtlasScene(R);
        this.sheet = null;
        this.query = '';
        this.page = 0;
        this.previewPage = 0;
        this.level = 0;
        this.pathId = null;
        this.guideStep = 0;
        this.hoverId = null;
        this.hoverSince = 0;
        this.hoverCandidate = null;
        this.flight = null;
        this.openedFrom = null;
        store.data.atlas = cleanAtlas(store.data.atlas);
        this.applyPreferences();
        this.input = typeof document !== 'undefined' ? document.querySelector('#atlas-search') : null;
        if (this.input) {
            this.input.oninput = () => {
                this.query = this.input.value.slice(0, 140);
                this.page = 0;
            };
            this.input.onkeydown = e => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    const first = this.results[0];
                    if (first) this.selectModule(first.id, true);
                }
                if (e.key === 'Escape') {
                    e.preventDefault();
                    this.close();
                }
            };
        }
    }
    get S() {
        return this.api.state;
    }
    get prefs() {
        return (this.store.data.atlas ||= cleanAtlas());
    }
    get layout() {
        return atlasLayout(this.R.w, this.R.h, this.prefs.textScale);
    }
    /** The routes of the map: the paths of the units and, since 1.94.0, the thematic paths of the modules, whose
     * stages are modules of the units named in `units`. */
    get thematic() {
        const list = this.api.thematicPaths?.();
        if (!list) {
            if (!this.thematicAsked) {
                this.thematicAsked = true;
                this.api.loadThematic?.();
            }
            return [];
        }
        if (this.thematicFrom !== list) {
            this.thematicFrom = list;
            this.thematicCache = list.map(p => ({
                id: 'tema-' + p.id,
                title: p.title,
                units: p.stages.map(s => s.entry.unit),
                stages: p.stages,
                thematic: true
            }));
        }
        return this.thematicCache;
    }
    get allPaths() {
        return [...this.bundle.paths, ...this.thematic];
    }
    get path() {
        return this.allPaths.find(p => p.id === this.pathId) || null;
    }
    /** Shows the route `id` on the map (from the page PERCORSI or from the search). */
    showRoute(id) {
        this.routeTour = null;
        this.pathId = id;
        this.S.sector = -1;
        this.query = '';
        this.close();
        const p = this.path;
        if (p?.units?.length) {
            const m = this.catalogue.modules.find(m => m.id === p.units[0]);
            if (m) {
                this.api.selectIndex(m.planetIndex);
                this.S.system = systemForPlanet(m.planetIndex);
                this.focusSystem(this.S.system);
            }
        }
    }
    /** The journey along a thematic route (1.94.0): the map moves from stage to stage, about five seconds each. */
    startRouteTour() {
        const p = this.path;
        if (!p?.stages?.length) return;
        this.routeTour = { k: 0, t0: performance.now() };
        this.tourStop(0);
    }
    tourStop(k) {
        const p = this.path,
            s = p?.stages?.[k];
        if (!s) return;
        const m = this.catalogue.modules.find(u => u.id === s.entry.unit);
        if (m) {
            this.api.selectIndex(m.planetIndex);
            this.S.system = systemForPlanet(m.planetIndex);
            this.focusSystem(this.S.system);
        }
        this.announce(
            `Tappa ${k + 1} di ${p.stages.length}: «${s.entry.title}», pianeta ${s.entry.indice + 1}. ${s.why}`
        );
    }
    // The card shows the selected area (1.106.0): the pointer passing over other areas, on its way to the card, used
    // to replace it.
    get module() {
        const id = this.S.system,
            units = indicesForSystem(id),
            index = units.includes(this.S.selected) ? this.S.selected : units[0];
        return this.catalogue.modules[index];
    }
    get results() {
        return searchModules(this.catalogue.modules, this.query, this.S.sector, this.path);
    }
    save() {
        this.store.save();
    }
    /** Map exploration (systems visited, passages open), recomputed only when the saved data change. */
    get explored() {
        const d = this.store.data,
            key = [d.updatedAt, d.read?.length, (d.atlas?.visited || []).length, this.api.passages?.length].join('|');
        if (this.exploredKey !== key) {
            this.exploredKey = key;
            this.exploredCache = exploration(this.api.passages || [], d);
        }
        return this.exploredCache;
    }
    /** Open passages of system `id`, and how many it has in all. */
    passagesFrom(id) {
        const all = passagesOf(this.api.passages || [], id),
            open = this.explored.open;
        return { open: all.filter(p => open.has(p.id)), total: all.length };
    }
    applyPreferences() {
        const p = this.prefs;
        this.R.readingScale = p.textScale;
        this.R.highContrast = p.contrast;
        for (const [key, value] of Object.entries(basePalette))
            palette[key] = p.contrast && ['dim', 'muted'].includes(key) ? color('#c5dce2') : [...value];
        // 1.106.0: the pages written in HTML (book, modules, library, search) follow the same text size and contrast.
        const key = p.textScale + ':' + !!p.contrast,
            root = typeof document !== 'undefined' ? document.documentElement : null;
        if (root && this.htmlPrefs !== key) {
            this.htmlPrefs = key;
            root.style?.setProperty?.('--gaia-scala-testo', String(p.textScale));
            root.classList?.toggle?.('gaia-contrasto', !!p.contrast);
        }
    }
    /** The open sheet, or none: the history of the browser hears when the entrance opens and closes (3.13.1). */
    show(sheet) {
        const entrance = sheet === 'welcome';
        if (entrance !== (this.sheet === 'welcome')) this.api.entrance?.(entrance);
        this.sheet = sheet;
    }
    open(sheet) {
        this.show(sheet);
        this.page = 0;
        this.previewPage = 0;
        this.hoverId = null;
        this.S.menu = false;
        this.S.settings = false;
        this.S.toastUntil = 0;
        this.openedFrom = typeof document !== 'undefined' ? document.activeElement?.dataset?.id : null;
        this.api.invalidate?.();
    }
    close() {
        this.show(null);
        if (this.input) {
            this.input.blur();
            this.input.disabled = true;
        }
        this.api.invalidate?.();
        this.api.focusCanvas?.();
    }
    search() {
        this.open('list');
        if (this.input) {
            this.input.disabled = false;
            this.input.value = this.query;
            this.input.focus();
        }
    }
    announce(text) {
        this.api.say(text);
    }
    /** Ciò che la scheda mostra già resta ai soli lettori di schermo (2.8.0): l'avviso a comparsa copriva il nome
     * dell'area appena scelta. */
    annuncia(text) {
        (this.api.annuncia || this.api.say)(text);
    }
    /** Il pulsante che porta ai pianeti dell'area, con il nome più lungo che ci sta. */
    nomePianeti(w) {
        const scala = Math.min(this.prefs.textScale, 1.25);
        return (
            ['VISITA I PIANETI', 'PIANETI'].find(t => this.R.textWidth(caseLabel(t), 'mini') * scala <= w - 14) || '3D'
        );
    }
    selectModule(id, center = false) {
        const m = this.catalogue.modules.find(m => m.id === id);
        if (!m) return;
        this.api.selectIndex(m.planetIndex);
        this.S.system = systemForPlanet(m.planetIndex);
        this.hoverId = null;
        this.previewPage = 0;
        this.close();
        if (center) this.focusSystem(this.S.system);
        this.api.updateHash?.();
        this.annuncia(
            `${AREAS[this.S.system].name}. ${DISCIPLINES[m.sector]}: ${m.title}. Selezionata: premi Apri l’unità per studiarla.`
        );
    }
    selectSystem(id, center = false) {
        if (!Number.isInteger(id) || id < 0 || id >= SYSTEM_COUNT) return;
        const units = indicesForSystem(id),
            index = units.includes(this.S.selected) ? this.S.selected : units[0];
        this.selectModule(this.catalogue.modules[index].id, center);
    }
    startGuide() {
        this.open('guide');
        this.guideStep = 0;
    }
    endGuide() {
        this.prefs.guideDone = true;
        this.save();
        this.close();
    }
    onRoute(scene) {
        if (scene !== 'galaxy') {
            this.cancelFlight();
            this.routeTour = null;
        }
        this.show(null);
        this.hoverId = null;
        if (this.input) {
            this.input.disabled = true;
            this.input.blur();
        }
        const m = this.catalogue.modules[this.S.selected];
        if (m && ['system', 'orbit', 'surface', 'mission', 'pilot'].includes(scene)) {
            rememberVisit(this.store.data, m, scene === 'system' || scene === 'orbit' || scene === 'surface');
            this.save();
        }
    }
    blocked(x, y) {
        return !!this.sheet || this.S.menu || this.S.settings || !contains(this.layout.map, x, y);
    }
}

compose(
    AtlasUI,
    cameraMethods,
    controlsMethods,
    drawMethods,
    sheetsMethods,
    welcomeMethods,
    studyMethods,
    semanticMethods
);
