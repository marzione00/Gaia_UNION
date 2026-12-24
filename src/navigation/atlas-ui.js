import { clamp, color, project } from '../renderer.js';
import { C, T, caseLabel, DISCIPLINE } from '../ui/toolkit.js';
import { displayText, fittedRows } from '../education/course-ui.js';
import { AtlasScene } from './atlas-scene.js';
import {
    DISCIPLINES,
    TEXT_SCALES,
    GUIDE,
    cleanAtlas,
    atlasLayout,
    contains,
    placeLabels,
    searchModules,
    unitStatus,
    rememberVisit
} from './atlas-model.js';

import { scaledText } from './text.js';
import { TITOLO, LUNGA, disposizione, nomiDeiBracci, disegnaIngresso } from './ingresso.js';
import { rapporto } from '../craft/swarm.js';
import { exercises, EXERCISE_UNITS } from '../craft/esercizi.js';
import { CHAIN_UNITS } from '../craft/esercizi-catene.js';
import { energyExercises } from '../craft/esercizi-energia.js';
import { growthExercises } from '../craft/esercizi-crescita.js';
import { exploration, passagesOf, passageLabel } from './passages.js';
import { systemForPlanet, indicesForSystem, AREAS, SYSTEM_COUNT, UNIT_COUNT } from '../scene/systems.js';
const SECTOR_COLORS = DISCIPLINE;
const basePalette = Object.fromEntries(Object.entries(C).map(([k, v]) => [k, [...v]]));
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
            C[key] = p.contrast && ['dim', 'muted'].includes(key) ? color('#c5dce2') : [...value];
        // 1.106.0: the pages written in HTML (book, modules, library, search) follow the same text size and contrast.
        const key = p.textScale + ':' + !!p.contrast,
            root = typeof document !== 'undefined' ? document.documentElement : null;
        if (root && this.htmlPrefs !== key) {
            this.htmlPrefs = key;
            root.style?.setProperty?.('--gaia-scala-testo', String(p.textScale));
            root.classList?.toggle?.('gaia-contrasto', !!p.contrast);
        }
    }
    open(sheet) {
        this.sheet = sheet;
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
        this.sheet = null;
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
    focusSystem(id = this.S.system) {
        const position = this.world.systems[id]?.position;
        if (!position) return;
        const from = Array.isArray(this.S.atlasTarget) ? [...this.S.atlasTarget] : [0, 0, 0];
        if (this.S.paused || this.store.data.preferences.motion === false || this.api.reducedMotion?.()) {
            this.S.atlasTarget = [...position];
            this.flight = null;
        } else this.flight = { from, to: [...position], start: performance.now(), duration: 650 };
    }
    reset() {
        this.flight = null;
        this.S.atlasTarget = [0, 0, 0];
        this.S.yaw = 0;
        this.S.pitch = 0.45;
        this.S.distance = 60;
    }
    move(dx = 0, dy = 0) {
        this.flight = null;
        this.S.yaw += dx;
        this.S.pitch = clamp(this.S.pitch + dy, 0.1, 1.2);
    }
    cancelFlight() {
        this.flight = null;
    }
    tick(now) {
        this.applyPreferences();
        this.S.atlasViewport = this.layout.map;
        this.inquadra(now);
        if (this.S.scene !== 'galaxy') return;
        if (this.flight) {
            const f = this.flight,
                t = this.S.paused || this.api.reducedMotion?.() ? 1 : clamp((now - f.start) / f.duration, 0, 1),
                u = t * t * (3 - 2 * t);
            this.S.atlasTarget = f.from.map((v, i) => v + (f.to[i] - v) * u);
            if (t === 1) this.flight = null;
        }
        const RT = this.routeTour;
        if (RT && !this.sheet && now - RT.t0 > 5200) {
            RT.k++;
            RT.t0 = now;
            if (RT.k >= (this.path?.stages?.length || 0)) {
                this.routeTour = null;
                this.announce(
                    'Fine della rotta: ogni tappa si apre dalla biblioteca dei moduli o con «Apri la tappa».'
                );
            } else this.tourStop(RT.k);
        }
    }
    /** L'ingresso ha la propria inquadratura (2.8.0): la galassia intera, che gira piano. Aprendolo e chiudendolo la
     * camera passa dall'una all'altra in poco meno di un secondo; con il movimento ridotto il passaggio è immediato. */
    inquadra(now) {
        const on = this.sheet === 'welcome' && this.S.scene === 'galaxy',
            quieto = !!(this.S.paused || this.api.reducedMotion?.()),
            dt = Math.min(100, Math.max(0, now - (this.ultimoTick ?? now)));
        this.ultimoTick = now;
        this.quota =
            this.quota === undefined || quieto || this.S.scene !== 'galaxy'
                ? on
                    ? 1
                    : 0
                : clamp(this.quota + (on ? dt : -dt) / 900, 0, 1);
        // Chi ha già un'attività da riprendere trova quella; la visita guidata resta nel menù e nelle impostazioni.
        if (on) {
            const voci = this.vociIngresso(),
                visita = !voci[0]?.attiva && !!this.api.startTour && !this.api.tourDone?.(),
                chiave = [this.R.w, this.R.h, this.prefs.textScale, visita, ...voci.map(v => v.nome)].join('|');
            if (chiave !== this.chiaveIngresso) {
                this.chiaveIngresso = chiave;
                this.ingresso = disposizione(this.R, this.prefs.textScale, { voci, visita });
            }
        }
        if (!this.quota || !this.ingresso) {
            this.S.atlasIngresso = null;
            return;
        }
        if (!quieto && on) this.giroIngresso = (this.giroIngresso || 0) + dt * 0.00002;
        const u = this.quota * this.quota * (3 - 2 * this.quota),
            a = this.layout.map,
            b = this.ingresso.finestra,
            m = (p, q) => p + (q - p) * u;
        this.S.atlasViewport = { x: m(a.x, b.x), y: m(a.y, b.y), w: m(a.w, b.w), h: m(a.h, b.h) };
        this.S.atlasIngresso = { u, yaw: 0.5 + (this.giroIngresso || 0), pitch: 0.6, finestra: b };
    }
    /** Un tocco sulla galassia dell'ingresso porta alla mappa. */
    tocco(x, y) {
        if (this.sheet !== 'welcome' || y < 100 || y > this.R.h - 40) return false;
        this.close();
        return true;
    }
    onRoute(scene) {
        if (scene !== 'galaxy') {
            this.cancelFlight();
            this.routeTour = null;
        }
        this.sheet = null;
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
    draw3D(state, pointer, drag, focus) {
        if (state.scene !== 'galaxy') {
            this.hoverId = null;
            return;
        }
        const blocked = this.sheet || state.menu || state.settings || drag || this.world.cameraProgress < 1;
        for (const p of this.world.projections) if (p.type === 'system') p.r = 24;
        const focusMatch = /^scene-system-(\d+)$/.exec(focus || '');
        let candidate = !blocked && focusMatch ? Number(focusMatch[1]) : null;
        if (candidate === null && !blocked && pointer && !this.blocked(pointer.x, pointer.y))
            candidate = this.world.pick(pointer.x, pointer.y, state)?.index ?? null;
        if (candidate !== this.hoverCandidate) {
            this.hoverCandidate = candidate;
            this.hoverSince = performance.now();
        }
        this.hoverId =
            !blocked && candidate !== null && (focusMatch || performance.now() - this.hoverSince >= 130)
                ? candidate
                : null;
        state.hoveredTarget =
            this.hoverId !== null
                ? this.world.projections.find(p => p.type === 'system' && p.index === this.hoverId) || null
                : null;
        const e = this.explored,
            open = (this.api.passages || []).filter(p => e.open.has(p.id));
        const ing = this.sheet === 'welcome' && this.ingresso;
        this.scene.draw(
            this.world,
            state,
            ing
                ? {
                      ...this.layout,
                      map: ing.finestra.h < 120 ? { x: 0, y: 0, w: -1, h: -1 } : ing.finestra,
                      raggio: clamp(ing.finestra.w / 50, 8, 16)
                  }
                : this.layout,
            {
                selected: ing ? -1 : state.system,
                hover: this.hoverId,
                contrast: this.prefs.contrast,
                path: ing ? null : this.path,
                modules: this.catalogue.modules,
                progress: this.progress(),
                passages: open,
                visited: new Set(this.prefs.visited),
                light: this.api.light?.() || [],
                time: state.paused || this.api.reducedMotion?.() ? 0 : performance.now() / 1000
            }
        );
    }
    /** Per area: completed units, unit count, and whether any unit was started or visited. */
    progress() {
        return this.world.systems.map(sys => {
            const units = indicesForSystem(sys.id)
                    .map(i => this.catalogue.modules[i])
                    .filter(Boolean),
                codes = units.map(m => unitStatus(m, this.store.data).code);
            return {
                done: codes.filter(c => c === 'complete').length,
                n: Math.max(1, units.length),
                active: codes.some(c => c !== 'new')
            };
        });
    }
    focusKey(id) {
        this.hoverId = id;
        const p = this.world.projections.find(p => p.type === 'system' && p.index === id);
        if (!p || !contains(this.layout.map, p.x, p.y)) this.focusSystem(id);
    }
    actions() {
        if (this.sheet || this.S.menu || this.S.settings || this.world.cameraProgress < 1) return [];
        return this.world.systems.map(s => ({
            id: 'scene-system-' + s.id,
            label: `Seleziona l’area ${s.name}, ${s.discipline}, ${s.planets.length} unità.`,
            action: () => this.selectSystem(s.id, true)
        }));
    }
    key(e) {
        if (e.target?.tagName === 'INPUT' || e.target?.tagName === 'TEXTAREA') return false;
        if (e.key === 'Escape' && this.sheet) {
            e.preventDefault();
            this.close();
            return true;
        }
        // Ctrl+K opens the search of the whole site (1.92.0, src/app.js).
        if (e.altKey && e.key.toLowerCase() === 'a') {
            e.preventDefault();
            this.open('access');
            return true;
        }
        if (
            this.sheet &&
            ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', ' '].includes(e.key) &&
            e.target?.tagName !== 'BUTTON'
        ) {
            e.preventDefault();
            return true;
        }
        if (this.S.scene === 'galaxy' && !this.sheet && e.key === 'Home') {
            e.preventDefault();
            this.reset();
            return true;
        }
        return false;
    }
    text(t, x, y, width, style = 'body', tint = C.pale, scale = this.prefs.textScale) {
        // A cut text ends with an ellipsis (1.104.3).
        const full = displayText(t);
        let text = full;
        while (text.length && this.R.textWidth(text, style) * scale > width) text = text.slice(0, -1);
        if (text !== full && text.length > 1) text = text.slice(0, -1).trimEnd() + '…';
        scaledText(this.R, text, x, y, style, tint, scale);
    }
    button(U, id, label, x, y, w, action, options = {}) {
        U.button('atlas-' + id, '', x, y, w, 44, action, options);
        U.buttons.at(-1).label = label;
        const scale = Math.min(this.prefs.textScale, 1.25);
        let str = caseLabel(displayText(label)),
            style = this.R.textWidth(str, 'mini') * scale > w - 14 ? 'micro' : 'mini';
        while (str.length && this.R.textWidth(str, style) * scale > w - 14) str = str.slice(0, -1);
        scaledText(
            this.R,
            str,
            x + w / 2,
            y + (44 - (style === 'mini' ? 14 : 13) * scale) / 2 - 1,
            style,
            options.disabled ? C.dim : options.active ? color(T.ink) : C.pale,
            scale,
            { align: 'center' }
        );
    }
    body(U, texts, r, { footer = 0 } = {}) {
        const scale = this.prefs.textScale,
            line = 24 * scale,
            rows = fittedRows(this.R, texts, (r.w - 28) / scale),
            count = Math.max(1, Math.floor((r.h - footer - 65) / line)),
            pages = Math.max(1, Math.ceil(rows.length / count));
        this.previewPage = clamp(this.previewPage, 0, pages - 1);
        rows.slice(this.previewPage * count, (this.previewPage + 1) * count).forEach((t, i) =>
            scaledText(this.R, t, r.x + 14, r.y + 8 + i * line, 'body', C.pale, scale)
        );
        const y = r.y + r.h - footer - 48;
        this.button(U, 'read-prev', '<', r.x + 14, y, 48, () => this.previewPage--, {
            disabled: this.previewPage === 0
        });
        this.text(`${this.previewPage + 1} / ${pages}`, r.x + 78, y + 12, r.w - 148, 'mini', C.muted, 1);
        this.button(U, 'read-next', '>', r.x + r.w - 62, y, 48, () => this.previewPage++, {
            disabled: this.previewPage === pages - 1
        });
    }
    draw(U) {
        if (this.sheet === 'welcome') {
            this.rects = {};
            this.welcomeUI(U);
            return;
        }
        const l = this.layout,
            R = this.R,
            S = this.S;
        const { toolbar: t, card: c, controls: k } = l;
        this.rects = {};
        const area = AREAS[systemForPlanet(S.selected)];
        // One row: the trail on the left (wide screens), the sheets on the right.
        // Names of the map (1.92.0): the search and «Riprendi» of the whole site are in the bar at the top.
        const tabs = [
            ['list', l.compact ? 'Trova' : 'Trova sulla mappa'],
            ['routes', 'Rotte'],
            ['history', l.compact ? 'Storia' : 'Cronologia'],
            ['guide', 'Guida'],
            ['access', l.compact ? 'Aa' : 'Accessibilità']
        ];
        const widths = l.compact ? null : [190, 110, 110, 96, 130],
            gap = 6,
            total = widths ? widths.reduce((a, b) => a + b, 0) + gap * 4 : t.w,
            accessW = 48;
        let x = t.x + t.w - total;
        const y = t.y;
        if (widths && x - t.x > 160) {
            let trail = `Galassia ▸ ${DISCIPLINES[area.sector]} ▸ ${area.name}`;
            while (trail.includes(' ▸ ') && R.textWidth(trail.toUpperCase(), 'micro', 0.7) > x - t.x - 16)
                trail = trail.slice(trail.indexOf(' ▸ ') + 3);
            U.tag(trail, t.x, y + 15, SECTOR_COLORS[area.sector]);
        }
        tabs.forEach(([id, label], i) => {
            const w = widths ? widths[i] : id === 'access' ? accessW : (t.w - accessW - gap * 4) / 4;
            this.button(U, id, label, x, y, w, () => (id === 'guide' ? this.startGuide() : this.open(id)), {
                active: this.sheet === id
            });
            if (id === 'access') U.buttons.at(-1).label = 'Accessibilità: dimensione del testo, contrasto, movimento';
            this.rects[id] = { x, y, w, h: 44 };
            x += w + gap;
        });
        const extra = this.extras(l);
        if (this.prefs.showLabels) {
            const selected = this.hoverId ?? S.system,
                focus = S.sector >= 0 ? S.sector : AREAS[S.system]?.sector,
                onPath = new Set(
                    (this.path?.units || []).map(id => {
                        const m = this.catalogue.modules.find(m => m.id === id);
                        return m ? systemForPlanet(m.planetIndex) : -1;
                    })
                );
            // Names of one arm at a time: the filtered discipline, or the one of the selected area.
            const show = i => (this.path ? onPath.has(i) : AREAS[i].sector === focus || i === this.hoverId);
            const labels = placeLabels(
                this.world.projections,
                l.map,
                selected,
                s => R.textWidth(s, 'micro'),
                26,
                undefined,
                [
                    l.controls,
                    {
                        x: l.map.x,
                        y: l.map.y + l.map.h - 52,
                        w: Math.min(l.map.w, 4 * (l.compact || l.map.w < 560 ? 86 : 130) + 18),
                        h: 52
                    },
                    ...[
                        extra.region,
                        extra.core?.w ? extra.core : null,
                        extra.ammasso,
                        extra.core?.dot ? { x: extra.core.dot[0] - 14, y: extra.core.dot[1] - 14, w: 28, h: 28 } : null
                    ].filter(Boolean)
                ],
                show
            );
            for (const p of labels) {
                const sector = AREAS[p.index].sector,
                    on = p.index === selected;
                R.roundRect(p.x, p.y, p.w, p.h, 4, color(T.bg, 0.92));
                R.rect(p.x, p.y + 4, 2, p.h - 8, SECTOR_COLORS[sector]);
                this.text(p.text, p.x + 6, p.y + 4, p.w - 8, 'micro', on ? C.pale : SECTOR_COLORS[sector], 1);
            }
        }
        // The front of the Sciame della Frontiera (1.49.0): a cyan ring on each system where the Sciame is present,
        // pulsing where an incursion is under way or stations are converted.
        const front = this.world.frontier;
        if (front) {
            const pulse = 0.5 + 0.5 * Math.sin(Date.now() / 300);
            for (const p of this.world.projections) {
                if (p.type !== 'system' || !contains(l.map, p.x, p.y)) continue;
                const v = front.pressure(p.index);
                if (!v) continue;
                const hot = v >= 0.8,
                    r = 18 + 8 * v + (hot ? 4 * pulse : 0),
                    a = hot ? 0.5 + 0.45 * pulse : 0.45 + 0.4 * v;
                for (const [q, w] of [
                    [0, 2.2],
                    [5, 1.2]
                ]) {
                    const pts = [];
                    for (let i = 0; i <= 40; i++) {
                        const t = (i / 40) * Math.PI * 2;
                        pts.push([p.x + Math.cos(t) * (r + q), p.y + Math.sin(t) * (r + q)]);
                    }
                    R.polyline(pts, color('#7fe3ff', q ? a * 0.5 : a), w);
                }
            }
        }
        this.legend(U, l);
        if (this.scene.edge) {
            const e = this.scene.edge;
            this.text(
                'CENTRA',
                clamp(e.x - 28, l.map.x, l.map.x + l.map.w - 60),
                clamp(e.y + 18, l.map.y, l.map.y + l.map.h - 18),
                64,
                'micro',
                C.amber,
                1
            );
            U.buttons.push({
                id: 'atlas-offscreen',
                label: 'Centra l’area selezionata, fuori campo',
                x: e.x - 22,
                y: e.y - 22,
                w: 44,
                h: 44,
                action: () => this.focusSystem()
            });
        }
        if (this.path) {
            const top = l.controls.y < l.map.y + 30,
                ly = top ? l.controls.y + l.controls.h + 6 : l.map.y + 8;
            this.text(
                (this.path.thematic ? 'ROTTA TEMATICA · ' : 'ROTTA · ') + this.path.title,
                top ? l.map.x + 8 : l.map.x + 86,
                ly,
                Math.max(60, l.map.w - (top ? 16 : 90)),
                'micro',
                C.amber,
                1
            );
            // A thematic route (1.94.0) can be travelled: the map moves from stage to stage, and a stage opens its module.
            // With the controls of the map at the top (phones) the journey sits at the bottom of the map.
            if (this.path.thematic && l.map.h > 220) {
                const RT = this.routeTour,
                    bw = Math.min(280, l.map.w - 8),
                    s = RT ? this.path.stages[RT.k] : null,
                    room = s && l.map.h > 300,
                    low = top && l.controls.x < l.map.x + bw + 12,
                    lg = this.rects?.legend,
                    floor = lg && lg.y > l.map.y + l.map.h / 2 ? lg.y - 8 : l.map.y + l.map.h,
                    y0 = low ? floor - (room ? 162 : 46) : l.map.y + 30;
                this.button(
                    U,
                    'route-tour',
                    RT ? 'FERMA IL VIAGGIO' : 'VIAGGIO LUNGO LA ROTTA',
                    l.map.x + 4,
                    y0,
                    bw,
                    () => {
                        if (this.routeTour) this.routeTour = null;
                        else this.startRouteTour();
                    },
                    { active: !RT }
                );
                if (room) {
                    R.roundRect(l.map.x + 4, y0 + 50, bw, 62, 8, color(T.bg, 0.9), C.amber);
                    this.text(
                        `TAPPA ${RT.k + 1} DI ${this.path.stages.length} · PIANETA ${s.entry.indice + 1}`,
                        l.map.x + 14,
                        y0 + 58,
                        bw - 20,
                        'micro',
                        C.amber,
                        1
                    );
                    this.text(s.entry.title, l.map.x + 14, y0 + 80, bw - 20, 'mini', C.pale, 1);
                    this.button(U, 'route-open', 'APRI LA TAPPA', l.map.x + 4, y0 + 118, bw, () => {
                        this.routeTour = null;
                        this.api.openModule?.(s.entry.key);
                    });
                }
            }
        } else {
            // Exploration summary: top left of the map, below the controls when these sit in the top corner.
            // The light of the galaxy (1.94.0): the mean light of the thirty areas.
            const e = this.explored,
                top = l.controls.y < l.map.y + 30,
                lights = this.api.light?.() || [],
                lux = lights.length ? Math.round((100 * lights.reduce((a, b) => a + b, 0)) / lights.length) : 0,
                long = `ESPLORATI ${e.visited} DI ${e.systems} SISTEMI · PASSAGGI ${e.opened} DI ${e.passages} · LUCE ${lux}%`,
                short = `SISTEMI ${e.visited}/${e.systems} · PASSAGGI ${e.opened}/${e.passages}`;
            const y = top ? l.controls.y + l.controls.h + 6 : l.map.y + 4,
                s = R.textWidth(long, 'micro', 0.7) + 16 <= l.map.w - 16 ? long : short,
                w = R.textWidth(s, 'micro', 0.7) + 16;
            if (w <= l.map.w - 8 && y + 24 < l.map.y + l.map.h - 56) {
                R.roundRect(l.map.x + 4, y, w, 24, 4, color(T.bg, 0.88));
                U.tag(s, l.map.x + 12, y + 6, C.muted);
            }
            // State of the front, under the exploration summary.
            // State of the front, under the exploration summary: it opens the Rapporto (1.50.0).
            if (front) {
                const rap = this.rapportoRect(l, extra.region, y);
                if (rap.y + 44 < l.map.y + l.map.h - 56) {
                    this.button(U, 'rapporto', rap.label, rap.x, rap.y, rap.w, () => this.open('rapporto'));
                    U.buttons.at(-1).label =
                        'Apri il Rapporto sullo Sciame della Frontiera: previsioni, chiavi e droni liberati';
                }
            }
        }
        // The region of the highlighted arm, and the Nucleo di Gaia at the centre of the galaxy.
        if (extra.region) {
            const r = extra.region,
                k = S.sector;
            this.button(U, 'region', 'Regione: ' + DISCIPLINES[k], r.x, r.y, r.w, () => {
                if (AREAS[S.system].sector !== k)
                    this.selectSystem(
                        AREAS.findIndex(a => a.sector === k),
                        true
                    );
                this.api.route('region');
            });
            U.buttons.at(-1).label = 'Apri la regione del braccio della ' + DISCIPLINES[k];
        }
        if (extra.core) {
            const c0 = extra.core,
                vai = () => {
                    S.gaiaTab = 'sintesi';
                    S.gaiaPage = 0;
                    this.api.route('gaia');
                },
                nome = 'Nucleo di Gaia, al centro della galassia: mondi di sintesi e diagnosi di Lovelock';
            // 3.1.0: the centre of the galaxy stays in view; the button is in the column on the left, and the point at the centre opens the same page.
            if (c0.dot) {
                const on = U.hover === 'core-dot' || U.hover === 'atlas-core';
                R.roundRect(c0.dot[0] - 5, c0.dot[1] - 5, 10, 10, 5, C.lime);
                if (on) {
                    const p = [];
                    for (let i = 0; i <= 32; i++) {
                        const t = (i / 32) * Math.PI * 2;
                        p.push([c0.dot[0] + 13 * Math.cos(t), c0.dot[1] + 13 * Math.sin(t)]);
                    }
                    R.polyline(p, C.lime, 1.6);
                }
                U.buttons.push({
                    id: 'core-dot',
                    label: nome,
                    x: c0.dot[0] - 22,
                    y: c0.dot[1] - 22,
                    w: 44,
                    h: 44,
                    action: vai,
                    key: ''
                });
            }
            if (extra.ammasso) {
                const a = extra.ammasso;
                this.button(U, 'cluster', 'Ammasso', a.x, a.y, a.w, () => this.api.openCluster());
                U.buttons.at(-1).label =
                    'Ammasso: la galassia di GAIA e le cinque galassie della frontiera, con la matematica e l’informatica dell’università';
            }
            if (c0.w) {
                this.button(U, 'core', l.compact ? 'Nucleo' : 'Nucleo di Gaia', c0.x, c0.y, c0.w, vai);
                U.buttons.at(-1).label = nome;
            }
        }
        this.card(U, c, l.compact || c.h < 450);
        const entries = [
            ['left', '◂', () => this.move(-0.18)],
            ['right', '▸', () => this.move(0.18)],
            ['minus', '−', () => this.api.zoom(1 / 0.86)],
            ['plus', '+', () => this.api.zoom(0.86)],
            ['center', 'Centra', () => this.focusSystem()]
        ];
        let kx = k.x;
        entries.forEach(([id, label, action]) => {
            const w = id === 'center' ? 72 : 44;
            this.button(U, id, label, kx, k.y, w, action);
            kx += w + 6;
        });
        [
            'Ruota la mappa a sinistra',
            'Ruota la mappa a destra',
            'Allontana la camera',
            'Avvicina la camera',
            'Centra l’area selezionata'
        ].forEach((label, i) => {
            const b = U.buttons.find(b => b.id === 'atlas-' + entries[i][0]);
            if (b) b.label = label;
        });
    }
    /** Places of the region button (with a discipline highlighted) and of the Nucleo di Gaia, the destination at
     * the centre of the galaxy; each is left out when it would cover the controls, the legend or the other. */
    extras(l) {
        const S = this.S,
            m = l.map,
            hit = (a, b) => a && b && a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y,
            out = { region: null, core: null };
        const legend = { x: m.x, y: m.y + m.h - 52, w: m.w, h: 52 },
            top = l.controls.y < m.y + 30 ? l.controls.y + l.controls.h + 6 : m.y + 4,
            chip = { x: m.x + 4, y: top, w: m.w - 8, h: 24 };
        if (!this.path && S.sector >= 0) {
            const r = { x: m.x + 4, y: top + 30, w: l.compact ? 168 : 220, h: 44 };
            if (r.y + r.h < legend.y - 4) out.region = r;
        }
        const p = this.world.vp && project([0, 0, 0], this.world.vp, this.R.w, this.R.h);
        const dot =
            p && p[2] > 0 && !this.sheet && this.world.cameraProgress === 1 && contains(m, p[0], p[1]) ? p : null;
        // The button: on the row of the Rapporto when there is room, else under it.
        const rap = this.rapportoRect(l, out.region, top),
            w = l.compact ? 92 : 150;
        let c = null;
        if (!this.path && !this.sheet)
            for (const q of [
                { x: rap.x + rap.w + 6, y: rap.y },
                { x: m.x + 4, y: rap.y + (rap.h ? 50 : 0) }
            ]) {
                const t = { ...q, w, h: 44 };
                if (t.x + w <= m.x + m.w - 4 && t.y + 44 < legend.y - 4 && !hit(t, l.controls) && !hit(t, out.region)) {
                    c = t;
                    break;
                }
            }
        // The cluster (3.4.0), one level above the galaxy: on the row of the controls on phones, where the map stays
        // clear, else beside the Nucleo or under it.
        if (c && this.api.openCluster) {
            const wa = l.compact ? 92 : 112,
                fila = Math.min(wa, l.controls.x - m.x - 6);
            for (const q of [
                ...(l.compact && l.controls.y < m.y + 30 && fila >= 74 ? [{ x: m.x, y: l.controls.y, w: fila }] : []),
                { x: c.x + c.w + 6, y: c.y, w: wa },
                { x: c.x, y: c.y + 50, w: wa }
            ]) {
                const t = { ...q, h: 44 };
                if (
                    t.x + t.w <= m.x + m.w - 4 &&
                    t.y + 44 < legend.y - 4 &&
                    !hit(t, l.controls) &&
                    !hit(t, out.region) &&
                    !hit(t, rap.h ? rap : null)
                ) {
                    out.ammasso = t;
                    break;
                }
            }
        }
        // The point at the centre answers a touch only where it is clear of every other control.
        const area = dot && { x: dot[0] - 22, y: dot[1] - 22, w: 44, h: 44 },
            free =
                area &&
                !this.path &&
                contains(m, area.x, area.y) &&
                contains(m, area.x + 44, area.y + 44) &&
                ![l.controls, legend, out.region, c, out.ammasso, chip, rap.h ? rap : null].some(o => hit(area, o));
        if (c || free) out.core = { ...(c || { x: 0, y: 0, w: 0, h: 0 }), dot: free ? dot : null };
        return out;
    }
    /** The label and the place of the button of the Rapporto, under the exploration summary or the region. */
    rapportoRect(l, region, top) {
        const front = this.world.frontier,
            x = l.map.x + 4,
            y = region ? region.y + region.h + 6 : top + 30;
        if (!front) return { x, y, w: -6, h: 0, label: '' };
        const n = front.contested().length,
            c = front.converted.size,
            label = l.compact
                ? `Rapporto sullo Sciame · ${n} contesi`
                : c
                  ? `Rapporto sullo Sciame · ${n} sistemi contesi · ${c} con stazioni convertite`
                  : `Rapporto sullo Sciame · ${n} sistemi contesi`;
        return {
            x,
            y,
            w: Math.min(l.map.w - 8, this.R.textWidth(label, 'mini') * Math.min(this.prefs.textScale, 1.25) + 28),
            h: 44,
            label
        };
    }
    legend(U, l) {
        const m = l.map,
            compact = l.compact || m.w < 560,
            names = compact ? ['Mat', 'Fis', 'Chi', 'Bio'] : ['Matematica', 'Fisica', 'Chimica', 'Biologia'],
            bw = Math.min(compact ? 86 : 130, (m.w - 18) / 4),
            y = m.y + m.h - 48,
            x0 = m.x + (compact ? 0 : 8);
        names.forEach((name, i) => {
            const x = x0 + i * (bw + 6),
                on = this.S.sector === i;
            this.button(
                U,
                'discipline-' + i,
                name,
                x,
                y,
                bw,
                () => {
                    this.S.sector = on ? -1 : i;
                    this.page = 0;
                    if (!on && this.catalogue.modules[this.S.selected]?.sector !== i)
                        this.selectSystem(
                            AREAS.findIndex(a => a.sector === i),
                            true
                        );
                    this.annuncia(
                        on
                            ? 'Tutte le discipline.'
                            : 'Braccio della ' + DISCIPLINES[i] + ' evidenziato: la scheda mostra la sua prima area.'
                    );
                },
                { active: on }
            );
            U.buttons.at(-1).label = on
                ? 'Mostra di nuovo tutte le discipline'
                : 'Evidenzia il braccio della ' + DISCIPLINES[i];
            scaledText(this.R, '●', x + 8, y + 12, 'mini', SECTOR_COLORS[i], 1);
        });
        this.rects.legend = { x: x0, y, w: 4 * bw + 18, h: 44 };
    }
    card(U, c, compact) {
        const m = this.module;
        if (!m) return;
        const id = systemForPlanet(m.planetIndex),
            system = this.world.systems[id];
        if (!system) return;
        const area = AREAS[id],
            tint = SECTOR_COLORS[area.sector],
            units = system.planets,
            k = units.indexOf(m.planetIndex),
            n = units.length,
            pick = i => this.selectModule(this.catalogue.modules[units[(i + n) % n]].id);
        U.panel(c.x, c.y, c.w, c.h, tint, 0.96);
        this.rects.card = { ...c };
        this.text(
            `${DISCIPLINES[area.sector].toUpperCase()} · AREA ${system.step} DI ${system.steps}`,
            c.x + 14,
            c.y + 12,
            c.w - 28,
            'mini',
            tint,
            1
        );
        // 1.106.0: APRI L’UNITÀ opens the guided mission in every discipline; a unit with a chapter of the book
        // also has CAPITOLO. Before, the main button of physics, chemistry and biology opened only the chapter.
        const chapter = !!this.api.hasChapter?.(m.id),
            explore = () => {
                this.api.selectIndex(m.planetIndex);
                this.api.enterSystem(id);
            };
        const actions = (y, bw) => {
            const k = chapter ? 3 : 2,
                w = (2 * bw + 6 - (k - 1) * 6) / k;
            this.button(U, 'explore', this.nomePianeti(w), c.x + 14, y, w, explore);
            U.buttons.at(-1).label = 'Visita in 3D i pianeti dell’area ' + area.name;
            this.button(
                U,
                'open-unit',
                k === 3 && w < 110 ? 'UNITÀ' : 'APRI L’UNITÀ',
                c.x + 20 + w,
                y,
                w,
                () => this.api.openCourse(m.id),
                { active: true }
            );
            U.buttons.at(-1).label = 'Apri l’unità ' + m.title + ': lezione, laboratorio e verifica';
            if (chapter) {
                this.button(U, 'open-chapter', 'CAPITOLO', c.x + 26 + 2 * w, y, w, () => this.api.openChapter(m.id));
                U.buttons.at(-1).label = 'Leggi il capitolo ' + m.title + ' nel libro';
            }
        };
        if (compact) {
            this.text(area.name, c.x + 14, c.y + 34, c.w - 28, 'mini', C.pale, 1);
            this.text(
                `${k + 1}/${n} · ${m.title}`,
                c.x + 14,
                c.y + 56,
                c.w - 28,
                'body',
                C.pale,
                Math.min(1.2, this.prefs.textScale)
            );
            if (c.h >= 186) {
                const y = c.y + 88;
                this.button(U, 'unit-prev', '◂', c.x + 14, y, 48, () => pick(k - 1));
                U.buttons.at(-1).label = 'Unità precedente dell’area';
                this.button(U, 'unit-next', '▸', c.x + 68, y, 48, () => pick(k + 1));
                U.buttons.at(-1).label = 'Unità successiva dell’area';
                const ps = this.passagesFrom(id);
                this.text(
                    unitStatus(m, this.store.data).label + ` · passaggi ${ps.open.length}/${ps.total}`,
                    c.x + 128,
                    y + 14,
                    c.w - 142,
                    'mini',
                    C.lime,
                    1
                );
            }
            actions(c.y + c.h - 56, (c.w - 34) / 2);
            return;
        }
        this.text(area.name, c.x + 14, c.y + 36, c.w - 28, 'body', C.pale, Math.min(1.2, this.prefs.textScale));
        const y0 = c.y + 72,
            rowH = 46;
        units.forEach((index, i) => {
            const mod = this.catalogue.modules[index],
                status = unitStatus(mod, this.store.data).code;
            this.button(
                U,
                'unit-' + mod.id,
                `${i + 1}. ${mod.title}`,
                c.x + 14,
                y0 + i * rowH,
                c.w - 28,
                () => this.selectModule(mod.id),
                { active: index === m.planetIndex }
            );
            U.buttons.at(-1).label =
                `Unità ${i + 1} di ${n}: ${mod.title}` +
                (status === 'complete'
                    ? ', completata'
                    : ['started', 'experiment'].includes(status)
                      ? ', iniziata'
                      : '');
            if (status === 'complete') scaledText(this.R, '✓', c.x + c.w - 36, y0 + i * rowH + 12, 'mini', C.lime, 1);
        });
        const top = y0 + n * rowH + 8,
            bottom = c.y + c.h - 148,
            lines = fittedRows(this.R, [m.description], (c.w - 28) / this.prefs.textScale),
            count = Math.max(0, Math.floor((bottom - top) / (23 * this.prefs.textScale)));
        lines
            .slice(0, count)
            .forEach((t, i) =>
                scaledText(
                    this.R,
                    t,
                    c.x + 14,
                    top + i * 23 * this.prefs.textScale,
                    'body',
                    C.muted,
                    this.prefs.textScale
                )
            );
        const ps = this.passagesFrom(id);
        this.text(
            `PASSAGGI SCOPERTI DA QUEST’AREA: ${ps.open.length} DI ${ps.total}`,
            c.x + 14,
            c.y + c.h - 142,
            c.w - 28,
            'micro',
            C.muted,
            1
        );
        this.text(unitStatus(m, this.store.data).label, c.x + 14, c.y + c.h - 118, c.w - 28, 'mini', C.lime, 1);
        actions(c.y + c.h - 94, (c.w - 34) / 2);
        this.text(
            `${n} UNITÀ IN ORDINE DI STUDIO · ${system.count} PIANETI`,
            c.x + 14,
            c.y + c.h - 30,
            c.w - 28,
            'micro',
            C.muted,
            1
        );
    }
    drawOverlay(U) {
        if (!this.sheet || this.sheet === 'welcome') return;
        if (this.sheet === 'guide') {
            this.guideUI(U);
            return;
        }
        const base = this.layout.sheet;
        // Short sheets (accessibility) stay a readable column instead of spanning the screen.
        const narrow = this.sheet === 'access',
            sw = narrow ? Math.min(base.w, 680) : base.w,
            sh = narrow ? Math.min(base.h, 440) : base.h;
        const r = narrow
            ? { x: base.x + (base.w - sw) / 2, y: base.y + Math.max(0, Math.min(60, (base.h - sh) / 3)), w: sw, h: sh }
            : base;
        // Modal controls replace underlying actions, including map and global navigation.
        U.buttons = [];
        this.R.rect(0, 90, this.R.w, this.R.h - 90, color('#03121d', 0.97));
        U.panel(r.x, r.y, r.w, r.h, C.cyan, 1);
        const headings = {
            list: 'TROVA SULLA MAPPA',
            detail: 'SCHEDA DELL’UNITÀ',
            routes: 'ROTTE DEI PERCORSI DELLE UNITÀ',
            history: 'UNITÀ STUDIATE DI RECENTE',
            access: 'ACCESSIBILITÀ',
            rapporto: 'RAPPORTO SULLO SCIAME DELLA FRONTIERA',
            esercizi:
                this.drill?.topic === 'energia'
                    ? 'ENERGIA E INFORMAZIONE'
                    : this.drill?.topic === 'crescita'
                      ? 'CRESCITA E REPLICAZIONE'
                      : 'ESERCIZI SUL RAPPORTO'
        };
        this.text(
            this.sheet === 'rapporto' && r.w < 560
                ? r.w < 400
                    ? 'RAPPORTO'
                    : 'RAPPORTO SULLO SCIAME'
                : this.sheet === 'esercizi' && r.w < 400
                  ? { energia: 'ENERGIA', crescita: 'CRESCITA' }[this.drill?.topic] || 'ESERCIZI'
                  : headings[this.sheet],
            r.x + 14,
            r.y + 16,
            r.w - 126,
            'mini',
            C.lime,
            1
        );
        this.button(U, 'close', 'CHIUDI', r.x + r.w - 108, r.y + 4, 94, () => this.close());
        const body = { x: r.x + 14, y: r.y + 62, w: r.w - 28, h: r.h - 72 };
        if (this.sheet === 'list') this.listUI(U, body);
        if (this.sheet === 'detail') this.detailUI(U, body);
        if (this.sheet === 'routes') this.routesUI(U, body);
        if (this.sheet === 'history') this.historyUI(U, body);
        if (this.sheet === 'access') this.accessUI(U, body);
        if (this.sheet === 'rapporto') this.rapportoUI(U, body);
        if (this.sheet === 'esercizi') this.eserciziUI(U, body);
    }
    /** Opens the exercises on the Rapporto (1.52.0) with the numbers of this moment: they stay fixed while the
     * student answers, and the next opening takes new ones. */
    openExercises(topic = 'statistica') {
        const F = this.world.frontier,
            seeds = (this.drillSeeds ??= {}),
            seed = (seeds[topic] || 0) + 1;
        seeds[topic] = seed;
        // Statistics on the Rapporto (1.52.0), energy and information with the planets of the front (1.54.0),
        // growth and replication of the Sciame (1.55.0).
        this.drill = {
            topic,
            list: F
                ? topic === 'energia'
                    ? energyExercises(F, seed)
                    : topic === 'crescita'
                      ? growthExercises(F, seed)
                      : exercises(F, seed)
                : [],
            seed,
            i: 0,
            chosen: []
        };
        this.open('esercizi');
    }
    /** One exercise at a time: question, four options, then whether the answer is right and the worked solution. */
    eserciziUI(U, r) {
        const D = this.drill,
            R = this.R,
            scale = this.prefs.textScale,
            cyan = color('#7fe3ff'),
            bottom = r.y + r.h - 54;
        if (!D?.list.length) {
            this.text('Il fronte si attiva fra qualche minuto; torna allora.', r.x, r.y, r.w, 'body');
            return;
        }
        D.i = clamp(D.i, 0, D.list.length - 1);
        const e = D.list[D.i],
            pick = D.chosen[D.i],
            answered = pick !== undefined,
            unit = this.catalogue.modules.find(m => m.id === e.unit),
            right = D.chosen.filter((c, i) => c === D.list[i].correct).length,
            done = D.chosen.filter(c => c !== undefined).length;
        let y = r.y;
        const para = (t, style, tint, lh, max = 99) => {
            let n = 0;
            for (const line of fittedRows(R, [t], r.w / scale, style).slice(0, -1)) {
                if (y + lh * scale > bottom || n++ >= max) return false;
                scaledText(R, line, r.x, y, style, tint, scale);
                y += lh * scale;
            }
            y += 6 * scale;
            return true;
        };
        const score = done ? ` · ESATTE ${right} SU ${done}` : '';
        // On narrow sheets the title of the exercise goes on its own line.
        if (r.w < 560) {
            this.text(`ESERCIZIO ${D.i + 1} DI ${D.list.length}${score}`, r.x, y, r.w, 'micro', cyan);
            y += 19 * scale;
            this.text(e.title.toUpperCase(), r.x, y, r.w, 'micro', cyan);
            y += 22 * scale;
        } else {
            this.text(
                `ESERCIZIO ${D.i + 1} DI ${D.list.length} · ${e.title.toUpperCase()}${score}`,
                r.x,
                y,
                r.w,
                'micro',
                cyan
            );
            y += 22 * scale;
        }
        // On very short sheets the worked solution takes the place of the question once it is answered.
        if (!answered || r.h >= 560 * scale) {
            para(e.prompt, 'mini', C.pale, 20);
            y += 8;
        }
        // Once answered, on short sheets the worked solution takes the place of the options.
        // The options are short numbers: on narrow sheets they go two by two.
        const cols = r.w < 560 ? 2 : 1,
            ow = (r.w - (cols - 1) * 6) / cols,
            rows = Math.ceil(e.options.length / cols),
            roomy = bottom - y >= rows * 50 + 150;
        if (!answered || roomy) {
            const top = y;
            e.options.forEach((o, k) => {
                this.button(
                    U,
                    'drill-option-' + k,
                    answered && k === e.correct ? '✓ ' + o : answered && k === pick ? '× ' + o : o,
                    r.x + (k % cols) * (ow + 6),
                    top + Math.floor(k / cols) * 50,
                    ow,
                    () => {
                        if (D.chosen[D.i] === undefined) {
                            D.chosen[D.i] = k;
                            this.announce(
                                k === e.correct ? 'Esatto.' : 'La risposta corretta è ' + e.options[e.correct] + '.'
                            );
                        }
                    },
                    { active: answered && k === e.correct, disabled: answered && k !== e.correct && k !== pick }
                );
                U.buttons.at(-1).label = `Risposta ${'ABCD'[k]}: ${o}`;
            });
            y = top + rows * 50 + 4;
        }
        if (answered) {
            para(
                pick === e.correct
                    ? `Esatto: ${e.options[e.correct]}.`
                    : `Hai scelto ${e.options[pick]}; la risposta corretta è ${e.options[e.correct]}.`,
                'mini',
                pick === e.correct ? C.lime : C.amber,
                20
            );
            y += 4;
            for (const st of e.steps) if (!para(st, 'micro', C.muted, 18)) break;
        }
        const bw = Math.min(64, (r.w - 18) / 5),
            mw = (r.w - 2 * bw - 18) / 2,
            by = r.y + r.h - 46;
        this.button(U, 'drill-prev', '◂', r.x, by, bw, () => D.i--, { disabled: D.i <= 0 });
        U.buttons.at(-1).label = 'Esercizio precedente';
        this.button(U, 'drill-rapporto', r.w < 560 ? 'Rapporto' : 'Torna al Rapporto', r.x + bw + 6, by, mw, () =>
            this.open('rapporto')
        );
        this.button(
            U,
            'drill-unit',
            r.w < 560 ? 'UNITÀ' : 'APRI L’UNITÀ',
            r.x + bw + mw + 12,
            by,
            mw,
            () => this.api.openCourse(e.unit),
            { active: true }
        );
        U.buttons.at(-1).label = 'Apri l’unità ' + (unit?.title || e.unit);
        this.button(U, 'drill-next', '▸', r.x + r.w - bw, by, bw, () => D.i++, { disabled: D.i >= D.list.length - 1 });
        U.buttons.at(-1).label = 'Esercizio successivo';
    }
    /** The Rapporto (1.50.0): forecast of the next incursion of the Sciame by arm, what the Sciame has
     * learned, the score of the forecasts, samples, keys and free drones, and the last incursions. */
    rapportoUI(U, r) {
        const F = this.world.frontier;
        if (!F) {
            this.text('Il fronte non è ancora attivo.', r.x, r.y, r.w, 'body');
            return;
        }
        const rp = rapporto(F),
            R = this.R,
            scale = this.prefs.textScale,
            wide = r.w >= 720,
            cyan = color('#7fe3ff'),
            end = r.y + r.h - 54;
        let y = r.y;
        const ew = Math.min((r.w - 12) / 3, 280);
        this.button(
            U,
            'rapporto-esercizi',
            r.w < 560 ? 'Statistica' : 'Esercizi di statistica',
            r.x,
            r.y + r.h - 46,
            ew,
            () => this.openExercises(),
            { active: true }
        );
        U.buttons.at(-1).label = 'Esercizi di probabilità e statistica con i numeri del Rapporto';
        this.button(
            U,
            'rapporto-crescita',
            r.w < 560 ? 'Crescita' : 'Crescita e replicazione',
            r.x + 2 * (ew + 6),
            r.y + r.h - 46,
            ew,
            () => this.openExercises('crescita'),
            { active: true }
        );
        U.buttons.at(-1).label =
            'Esercizi di crescita delle popolazioni: replicazione, crescita lineare, esponenziale e logistica, resistenza';
        this.button(
            U,
            'rapporto-energia',
            r.w < 560 ? 'Energia' : 'Energia e informazione',
            r.x + ew + 6,
            r.y + r.h - 46,
            ew,
            () => this.openExercises('energia'),
            { active: true }
        );
        U.buttons.at(-1).label =
            'Esercizi di energia e informazione: limite di Landauer, rendimento di Carnot, entropia delle previsioni';
        // Wrapped paragraph within the body: returns false when the body is full.
        const para = (t, style, tint, lh) => {
            for (const line of fittedRows(R, [t], r.w / scale, style)) {
                if (y + lh > end) return false;
                scaledText(R, line, r.x, y, style, tint, scale);
                y += lh * scale;
            }
            return true;
        };
        para(
            `Previsione statistica della prossima incursione, attesa fra circa ${rp.next} s. Vale per molte incursioni insieme: una sola può smentirla.`,
            'mini',
            C.muted,
            20
        );
        y += 8;
        if (wide) {
            const cols = [
                ['BRACCIO', 0.12],
                ['SISTEMA SUL FRONTE', 0.25],
                ['PROBABILITÀ', 0.12],
                ['DRONI', 0.09],
                ['LIBERATI', 0.1],
                ['RESPINTA', 0.1],
                ['CHIAVE', 0.22]
            ];
            let x = r.x;
            for (const [h, w] of cols) {
                this.text(h, x, y, r.w * w - 8, 'micro', cyan);
                x += r.w * w;
            }
            y += 22 * scale;
            for (const row of rp.rows) {
                x = r.x;
                R.rect(r.x, y - 5, r.w, 1, color(T.line, 0.7));
                for (const [v, w] of [
                    [row.arm, 0.12],
                    [row.system, 0.25],
                    [row.p, 0.12],
                    [row.wave, 0.09],
                    [String(row.freed), 0.1],
                    [row.repel, 0.1],
                    [row.key, 0.22]
                ]) {
                    this.text(v, x, y + 2, r.w * w - 8, 'mini', C.pale);
                    x += r.w * w;
                }
                y += 28 * scale;
            }
        } else
            for (const row of rp.rows) {
                this.text(`${row.arm} · ${row.system}`, r.x, y, r.w, 'mini', C.pale);
                this.text(
                    `${r.w < 400 ? '' : 'probabilità '}${row.p} · ${row.wave} droni · respinta ${row.repel}`,
                    r.x,
                    y + 19 * scale,
                    r.w,
                    'micro',
                    C.muted
                );
                this.text(
                    row.key + (row.freed ? ` · libera ${row.freed} droni` : ''),
                    r.x,
                    y + 35 * scale,
                    r.w,
                    'micro',
                    C.muted
                );
                y += 54 * scale;
            }
        y += 6;
        if (y + 40 > end) return;
        this.text(
            r.w < 400 ? 'PESO DI OGNI BRACCIO' : 'LO SCIAME IMPARA: PESO DI OGNI BRACCIO',
            r.x,
            y,
            r.w,
            'micro',
            cyan
        );
        y += 20 * scale;
        const bw = (r.w - 18) / 4;
        rp.learning.forEach((a, i) => {
            const x = r.x + i * (bw + 6);
            R.roundRect(x, y, bw, 8, 3, color(T.raised, 0.95));
            R.roundRect(x, y, Math.max(3, bw * a.share), 8, 3, DISCIPLINE[i]);
            this.text(
                `${wide ? a.arm : a.arm.slice(0, 3)} ${Math.round(a.share * 100)} %`,
                x,
                y + 13,
                bw,
                'micro',
                C.muted
            );
        });
        y += 44 * scale;
        if (!para(rp.score, 'mini', C.pale, 20) || !para(rp.keys, 'mini', C.pale, 20)) return;
        y += 8;
        if (rp.recent.length && y + 40 < end) {
            this.text('ULTIME INCURSIONI: PREVISIONE ED ESITO', r.x, y, r.w, 'micro', cyan);
            y += 20 * scale;
            for (const x of rp.recent) {
                const a = `${x.system} · ${x.n} droni`,
                    b = `respinta prevista ${x.predicted} · esito: ${x.outcome}${x.freed ? ` · ${x.freed} liberati` : ''}`;
                if (wide) {
                    if (y + 18 > end) break;
                    this.text(`${a} · ${b}`, r.x, y, r.w, 'micro', C.muted);
                    y += 18 * scale;
                } else {
                    if (y + 34 > end) break;
                    this.text(a, r.x, y, r.w, 'micro', C.pale);
                    this.text(b, r.x, y + 16 * scale, r.w, 'micro', C.muted);
                    y += 36 * scale;
                }
            }
        }
    }
    listUI(U, r) {
        const q = this.query || 'Scrivi un argomento, per esempio gas o genetica';
        this.button(U, 'search', q, r.x, r.y, r.w - 56, () => this.search());
        this.button(U, 'clear', 'X', r.x + r.w - 48, r.y, 48, () => {
            this.query = '';
            this.page = 0;
            if (this.input) this.input.value = '';
        });
        const filters = ['TUTTE', 'MAT', 'FIS', 'CHI', 'BIO'],
            w = (r.w - 24) / 5;
        filters.forEach((name, i) =>
            this.button(
                U,
                'filter-' + i,
                name,
                r.x + i * (w + 6),
                r.y + 50,
                w,
                () => {
                    this.S.sector = i - 1;
                    this.page = 0;
                },
                { active: this.S.sector === i - 1 }
            )
        );
        const items = this.results,
            rowH = 58,
            cap = Math.max(1, Math.floor((r.h - 170) / rowH)),
            pages = Math.max(1, Math.ceil(items.length / cap));
        this.page = clamp(this.page, 0, pages - 1);
        this.text(
            items.length + ' ARGOMENTI' + (this.path ? ' · FILTRO ROTTA' : ''),
            r.x,
            r.y + 106,
            r.w,
            'micro',
            C.muted,
            1
        );
        items.slice(this.page * cap, (this.page + 1) * cap).forEach((m, i) => {
            const area = AREAS[systemForPlanet(m.planetIndex)].name;
            this.button(
                U,
                'result-' + m.id,
                `${m.title} · ${['MAT', 'FIS', 'CHI', 'BIO'][m.sector]} · ${area}`,
                r.x,
                r.y + 130 + i * rowH,
                r.w,
                () => this.selectModule(m.id, true)
            );
            const b = U.buttons.at(-1);
            b.label = `${DISCIPLINES[m.sector]}, area ${area}: ${m.title}. Seleziona e mostra sulla mappa.`;
        });
        if (!items.length) this.text('Nessun risultato. Cambia ricerca o filtro.', r.x, r.y + 144, r.w, 'body');
        this.pager(U, r, pages);
    }
    pager(U, r, pages) {
        const y = r.y + r.h - 46;
        this.button(U, 'page-prev', '<', r.x, y, 48, () => this.page--, { disabled: this.page === 0 });
        this.text(`${this.page + 1} / ${pages}`, r.x + 66, y + 12, r.w - 132, 'mini', C.muted, 1);
        this.button(U, 'page-next', '>', r.x + r.w - 48, y, 48, () => this.page++, {
            disabled: this.page >= pages - 1
        });
    }
    detailUI(U, r) {
        const m = this.catalogue.modules[this.S.selected],
            d = this.bundle.courses.find(d => d.id === m.id),
            sys = systemForPlanet(m.planetIndex),
            units = indicesForSystem(sys),
            bw = (r.w - 6 * (units.length - 1)) / units.length;
        units.forEach((index, i) => {
            this.button(
                U,
                'detail-unit-' + i,
                String(i + 1),
                r.x + i * (bw + 6),
                r.y,
                bw,
                () => {
                    this.api.selectIndex(index);
                    this.previewPage = 0;
                },
                { active: m.planetIndex === index }
            );
            U.buttons.at(-1).label = 'Unità ' + (i + 1) + ': ' + this.catalogue.modules[index].title;
        });
        this.text(m.title, r.x, r.y + 54, r.w, 'body', C.pale, Math.min(this.prefs.textScale, 1.2));
        const lw = (r.w - 12) / 3;
        ['SCOPRI', 'COMPRENDI', 'AVANZATO'].forEach((label, i) =>
            this.button(
                U,
                'level-' + i,
                label,
                r.x + i * (lw + 6),
                r.y + 86,
                lw,
                () => {
                    this.level = i;
                    this.previewPage = 0;
                },
                { active: this.level === i }
            )
        );
        const level = ['base', 'intermediate', 'advanced'][this.level],
            paragraphs = [m.title, ...d.steps[0].text[level]];
        const chain = CHAIN_UNITS.includes(m.id) && !!this.api.openStationDrill,
            energy = m.id === 'physics-20' && !!this.world.frontier,
            growth = m.id === 'biology-21' && !!this.world.frontier,
            drill = chain || energy || growth || (EXERCISE_UNITS.includes(m.id) && !!this.world.frontier);
        this.body(U, paragraphs, { x: r.x - 14, y: r.y + 140, w: r.w + 28, h: r.h - 194 - (drill ? 52 : 0) });
        // Units with exercises on the Rapporto (1.52.0) or on the stations of the catalogue (1.53.0) lead to them.
        if (drill) {
            this.button(
                U,
                'detail-esercizi',
                r.w < 560
                    ? 'Esercizi nella galassia'
                    : chain
                      ? 'Esercizi nella galassia: le stazioni del catalogo'
                      : energy
                        ? 'Esercizi nella galassia: energia e informazione'
                        : growth
                          ? 'Esercizi nella galassia: crescita e replicazione'
                          : 'Esercizi nella galassia: il Rapporto sullo Sciame',
                r.x,
                r.y + r.h - 98,
                r.w,
                () =>
                    chain
                        ? (this.close(), this.api.openStationDrill(m.id))
                        : this.openExercises(energy ? 'energia' : growth ? 'crescita' : 'statistica')
            );
            U.buttons.at(-1).label = chain
                ? 'Esercizi di stechiometria e velocità con le ricette delle stazioni'
                : energy
                  ? 'Esercizi di energia e informazione con le temperature dei pianeti del fronte'
                  : growth
                    ? 'Esercizi di crescita delle popolazioni con i numeri dello Sciame'
                    : 'Esercizi di probabilità e statistica con i numeri del Rapporto sullo Sciame della Frontiera';
        }
        const w = (r.w - 6) / 2;
        this.button(U, 'detail-enter', this.nomePianeti(w), r.x, r.y + r.h - 46, w, () => this.api.enterSystem(sys));
        this.button(U, 'learn', 'APRI L’UNITÀ', r.x + w + 6, r.y + r.h - 46, w, () => this.api.openCourse(m.id), {
            active: true
        });
    }
    routesUI(U, r) {
        const rows = [{ id: null, title: 'NESSUNA ROTTA · Esplorazione libera' }, ...this.allPaths],
            cap = Math.max(1, Math.floor((r.h - 108) / 50)),
            pages = Math.max(1, Math.ceil(rows.length / cap));
        this.page = clamp(this.page, 0, pages - 1);
        this.text('Rotte delle unità in ambra, rotte tematiche dei moduli in oro.', r.x, r.y, r.w, 'mini', C.muted, 1);
        rows.slice(this.page * cap, (this.page + 1) * cap).forEach((p, i) =>
            this.button(
                U,
                'path-' + (p.id || 'none'),
                (p.thematic ? 'TEMATICA · ' : '') + p.title,
                r.x,
                r.y + 36 + i * 50,
                r.w,
                () => {
                    this.routeTour = null;
                    this.pathId = p.id;
                    this.S.sector = -1;
                    this.query = '';
                    this.close();
                    if (p.units?.length) {
                        const m = this.catalogue.modules.find(m => m.id === p.units[0]);
                        this.api.selectIndex(m.planetIndex);
                        this.focusSystem(systemForPlanet(m.planetIndex));
                    }
                    this.announce(
                        p.id
                            ? p.thematic
                                ? 'Rotta tematica: ' +
                                  p.title +
                                  '. VIAGGIO LUNGO LA ROTTA porta la mappa da una tappa all’altra.'
                                : 'Rotta attiva: ' + p.title + '. Usa TROVA SULLA MAPPA per vederne le tappe.'
                            : 'Rotte nascoste.'
                    );
                },
                { active: this.pathId === p.id }
            )
        );
        this.pager(U, r, pages);
    }
    historyUI(U, r) {
        const ids = this.prefs.recent,
            cap = Math.max(1, Math.floor((r.h - 110) / 64)),
            pages = Math.max(1, Math.ceil(ids.length / cap));
        this.page = clamp(this.page, 0, pages - 1);
        this.text(
            this.store.persistent ? 'Salvato su questo dispositivo.' : 'Solo sessione: esporta il diario.',
            r.x,
            r.y,
            r.w,
            'mini',
            C.muted,
            1
        );
        if (!ids.length)
            this.body(U, ['Non hai ancora aperto nessuna unità. Le unità che apri compariranno qui.'], {
                ...r,
                y: r.y + 34,
                h: r.h - 34
            });
        else {
            ids.slice(this.page * cap, (this.page + 1) * cap).forEach((id, i) => {
                const m = this.catalogue.modules.find(m => m.id === id);
                if (!m) return;
                const y = r.y + 35 + i * 64;
                this.button(U, 'resume-' + id, m.title, r.x, y, r.w, () => this.api.openCourse(id));
                this.text(unitStatus(m, this.store.data).label, r.x + 4, y + 46, r.w - 8, 'micro', C.lime, 1);
            });
            this.pager(U, r, pages);
        }
    }
    guideUI(U) {
        const R = this.R,
            step = GUIDE[this.guideStep],
            l = this.layout,
            last = this.guideStep === GUIDE.length - 1;
        const t =
                step.target === 'map'
                    ? l.map
                    : step.target === 'card'
                      ? l.card
                      : this.rects?.[step.target] || l.toolbar,
            pad = 6,
            x0 = t.x - pad,
            y0 = t.y - pad,
            x1 = t.x + t.w + pad,
            y1 = t.y + t.h + pad,
            shade = color('#020c14', 0.62);
        U.buttons = [];
        R.rect(0, 0, R.w, Math.max(0, y0), shade);
        R.rect(0, y1, R.w, Math.max(0, R.h - y1), shade);
        R.rect(0, y0, Math.max(0, x0), y1 - y0, shade);
        R.rect(x1, y0, Math.max(0, R.w - x1), y1 - y0, shade);
        const ring = R.roundPoints(x0, y0, x1 - x0, y1 - y0, 12);
        R.polyline([...ring, ring[0]], C.lime, 3, 6);
        const bw = Math.min(440, R.w - 32),
            rows = fittedRows(R, [step.text], (bw - 32) / this.prefs.textScale),
            bh = 118 + rows.length * 24 * this.prefs.textScale;
        let bx = clamp(t.x + t.w / 2 - bw / 2, 16, R.w - bw - 16),
            by = y1 + 12;
        if (by + bh > R.h - 16) by = y0 - bh - 12;
        if (by < 16 || step.target === 'map') {
            bx = clamp(t.x + t.w / 2 - bw / 2, 16, R.w - bw - 16);
            by = clamp(t.y + t.h / 2 - bh / 2, 16, R.h - bh - 16);
        }
        if (step.target === 'card' && !l.compact) {
            bx = clamp(t.x - bw - 18, 16, R.w - bw - 16);
            by = clamp(t.y + 40, 16, R.h - bh - 16);
        }
        U.panel(bx, by, bw, bh, C.lime, 1);
        this.text(step.title, bx + 16, by + 14, bw - 32, 'body', C.amber, 1);
        rows.forEach((row, i) =>
            scaledText(R, row, bx + 16, by + 50 + i * 24 * this.prefs.textScale, 'body', C.pale, this.prefs.textScale)
        );
        const w = (bw - 44) / 3,
            y = by + bh - 58;
        this.button(U, 'guide-close', 'CHIUDI', bx + 16, y, w, () => this.endGuide());
        this.button(
            U,
            'guide-prev',
            'INDIETRO',
            bx + 22 + w,
            y,
            w,
            () => {
                this.guideStep--;
            },
            { disabled: this.guideStep === 0 }
        );
        this.button(
            U,
            'guide-next',
            last ? 'FINE' : 'AVANTI',
            bx + 28 + 2 * w,
            y,
            w,
            () => {
                if (last) this.endGuide();
                else this.guideStep++;
            },
            { active: true }
        );
    }
    /** Le voci brevi dell'ingresso: da dove si era rimasti, la ricerca e la prova da preparare per la classe. */
    vociIngresso() {
        const L = this.api.lastActivity?.(),
            last = this.prefs.lastUnit ? this.catalogue.modules.find(m => m.id === this.prefs.lastUnit) : null,
            voci = [];
        if (L && this.api.resumeLast)
            voci.push({
                id: 'welcome-resume',
                nome: 'Riprendi: ' + L.t,
                attiva: true,
                vai: () => {
                    this.close();
                    this.api.resumeLast();
                }
            });
        else if (last)
            voci.push({
                id: 'welcome-resume',
                nome: 'Riprendi: ' + last.title,
                attiva: true,
                vai: () => {
                    this.close();
                    this.api.openCourse(last.id);
                }
            });
        if (this.api.openFrontier)
            voci.push({
                id: 'welcome-frontier',
                nome: 'Università: la frontiera',
                esteso: 'Università: le galassie della frontiera',
                vai: () => {
                    this.close();
                    this.api.openFrontier();
                }
            });
        voci.push({
            id: 'welcome-search',
            nome: 'Cerca nel sito',
            vai: () => {
                this.close();
                if (this.api.openSearch) this.api.openSearch();
                else this.api.route('catalogue');
            }
        });
        if (this.api.openTeacher)
            voci.push({
                id: 'welcome-class',
                nome: 'Per i docenti',
                esteso: 'Docenti: prepara una prova',
                vai: () => this.api.openTeacher()
            });
        return voci;
    }
    /** L'ingresso (2.8.0, src/navigation/ingresso.js): disegno e azioni dei suoi pulsanti. */
    welcomeUI(U) {
        const D = this.ingresso;
        if (!D) return;
        const va = scena => () => {
            this.close();
            this.api.route(scena);
        };
        // I nomi compaiono a camera arrivata: durante il passaggio dalla mappa scapperebbero da sotto il dito.
        this.nomiIngresso =
            this.quota < 1
                ? []
                : nomiDeiBracci(this.R, this.world.projections || [], D.finestra, D.sc, this.nomiIngresso);
        disegnaIngresso(this.R, U, D, {
            voci: this.vociIngresso(),
            nomi: this.nomiIngresso,
            azioni: {
                'welcome-map': () => {
                    this.close();
                    if (!this.prefs.guideDone) this.startGuide();
                },
                'welcome-study': va('catalogue'),
                'welcome-sim': va('terminale'),
                'welcome-paths': va('paths'),
                braccio: k => {
                    this.S.sector = k;
                    this.selectSystem(
                        AREAS.findIndex(a => a.sector === k),
                        true
                    );
                },
                visita: k => {
                    this.close();
                    this.api.startTour(k);
                }
            }
        });
    }
    accessUI(U, r) {
        const rows = [
            [
                'scale',
                'TESTO: ' + Math.round(this.prefs.textScale * 100) + '%',
                () => {
                    this.prefs.textScale =
                        TEXT_SCALES[(TEXT_SCALES.indexOf(this.prefs.textScale) + 1) % TEXT_SCALES.length];
                    this.previewPage = 0;
                    this.save();
                    this.applyPreferences();
                }
            ],
            [
                'contrast',
                'CONTRASTO ALTO: ' + (this.prefs.contrast ? 'SÌ' : 'NO'),
                () => {
                    this.prefs.contrast = !this.prefs.contrast;
                    this.save();
                    this.applyPreferences();
                }
            ],
            [
                'motion',
                'MOVIMENTO: ' + (this.S.paused ? 'RIDOTTO' : 'ATTIVO'),
                () => {
                    this.S.paused = !this.S.paused;
                    this.store.data.preferences.motion = !this.S.paused;
                    this.save();
                }
            ],
            [
                'labels',
                'NOMI DELLE AREE: ' + (this.prefs.showLabels ? 'SÌ' : 'NO'),
                () => {
                    this.prefs.showLabels = !this.prefs.showLabels;
                    this.save();
                }
            ],
            ['up', 'RUOTA VERSO L’ALTO', () => this.move(0, 0.1)],
            ['down', 'RUOTA VERSO IL BASSO', () => this.move(0, -0.1)],
            [
                'reset',
                'RIPRISTINA VISTA GALATTICA',
                () => {
                    this.reset();
                    this.close();
                    this.api.route('galaxy');
                }
            ]
        ];
        const cap = Math.max(1, Math.floor((r.h - 102) / 50)),
            pages = Math.ceil(rows.length / cap);
        this.page = clamp(this.page, 0, pages - 1);
        this.text('Il testo vale per la mappa e per le unità.', r.x, r.y, r.w, 'mini', C.muted, 1);
        rows.slice(this.page * cap, (this.page + 1) * cap).forEach(([id, label, act], i) =>
            this.button(U, 'option-' + id, label, r.x, r.y + 34 + i * 50, r.w, act)
        );
        this.pager(U, r, pages);
    }
    semanticKey() {
        return [
            this.S.system,
            this.S.selected,
            this.S.sector,
            this.hoverId,
            this.sheet,
            this.query,
            this.page,
            this.previewPage,
            this.level,
            this.pathId,
            this.guideStep,
            this.prefs.textScale,
            this.prefs.contrast,
            this.store.data.updatedAt
        ].join('|');
    }
    semanticText() {
        const m = this.module,
            system = m ? this.world.systems[systemForPlanet(m.planetIndex)] : null;
        if (!m || !system) return '';
        let text = `Mappa di GAIA: quattro bracci, uno per disciplina, e ${SYSTEM_COUNT} aree tematiche. ${system.discipline}, area ${system.name}, ${system.planets.length} unità. Selezionata: ${m.title}. ${m.description}. ${unitStatus(m, this.store.data).label}.`;
        if (this.sheet === 'detail') {
            const d = this.bundle.courses.find(d => d.id === this.catalogue.modules[this.S.selected].id);
            text +=
                ' ' +
                d.steps[0].text[['base', 'intermediate', 'advanced'][this.level]].join(' ') +
                ' Ambito: ' +
                d.scope;
        }
        if (this.sheet === 'welcome')
            text =
                TITOLO +
                '. ' +
                LUNGA +
                ' Scegli come cominciare: esplora la galassia, studia un argomento, mettiti alla prova o segui un percorso.';
        if (this.sheet === 'guide')
            text += ' Guida, ' + GUIDE[this.guideStep].title + '. ' + GUIDE[this.guideStep].text;
        if (this.sheet === 'rapporto' && this.world.frontier) text += ' ' + rapporto(this.world.frontier).text;
        if (this.sheet === 'esercizi' && this.drill?.list.length) {
            const D = this.drill,
                e = D.list[clamp(D.i, 0, D.list.length - 1)],
                pick = D.chosen[D.i];
            text +=
                ` Esercizio ${D.i + 1} di ${D.list.length}, ${e.title}. ${e.prompt} Risposte: ${e.options.map((o, k) => 'ABCD'[k] + ', ' + o).join('; ')}.` +
                (pick === undefined
                    ? ''
                    : ` ${pick === e.correct ? 'Esatto.' : 'La risposta corretta è ' + e.options[e.correct] + '.'} ${e.steps.join(' ')}`);
        }
        if (this.sheet === 'list')
            text += ' ' + this.results.length + ' risultati per ' + (this.query || 'tutti gli argomenti') + '.';
        if (this.path) text += ' Percorso attivo: ' + this.path.title + '.';
        const e = this.explored,
            ps = this.passagesFrom(system.id);
        text +=
            ` Esplorati ${e.visited} sistemi su ${e.systems}; passaggi scoperti ${e.opened} su ${e.passages}. Da quest’area ${ps.open.length} passaggi scoperti su ${ps.total}` +
            (ps.open.length ? ': ' + ps.open.map(p => passageLabel(p, system.id)).join(', ') + '.' : '.');
        return text;
    }
}
