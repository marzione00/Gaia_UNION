/** The map with its panel, the legend and the card of a unit. */
import { fittedRows } from '../../education/course-ui.js';
import { clamp, color, project } from '../../renderer.js';
import { AREAS, systemForPlanet } from '../../scene/systems.js';
import { palette, theme } from '../../ui/toolkit.js';
import { contains, DISCIPLINES, placeLabels, unitStatus } from '../atlas-model.js';
import { SECTOR_COLORS } from '../atlas-ui.js';
import { scaledText } from '../text.js';

export const drawMethods = {
    /** Le schede in alto e la traccia di dove ci si trova. */
    drawTabs(p) {
        const { l, t, area, R, U } = p;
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
    },

    /** I nomi dei sistemi, un braccio alla volta. */
    drawNames(p, extra) {
        const { S, l, R } = p;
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
                R.roundRect(p.x, p.y, p.w, p.h, 4, color(theme.bg, 0.92));
                R.rect(p.x, p.y + 4, 2, p.h - 8, SECTOR_COLORS[sector]);
                this.text(p.text, p.x + 6, p.y + 4, p.w - 8, 'micro', on ? palette.pale : SECTOR_COLORS[sector], 1);
            }
        }
    },

    /** I sistemi sotto incursione o con stazioni convertite pulsano. */
    drawFrontMarks(p, front) {
        const { l, R } = p;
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
    },

    /** Il sistema scelto è fuori dal riquadro: una freccia lo riporta al centro. */
    drawCentreMark(p) {
        const { l, U } = p;
        if (this.scene.edge) {
            const e = this.scene.edge;
            this.text(
                'CENTRA',
                clamp(e.x - 28, l.map.x, l.map.x + l.map.w - 60),
                clamp(e.y + 18, l.map.y, l.map.y + l.map.h - 18),
                64,
                'micro',
                palette.amber,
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
    },

    /** La rotta aperta, con il viaggio lungo le sue tappe. */
    drawRoute(p) {
        const { l, U, R } = p;
        const top = l.controls.y < l.map.y + 30,
            ly = top ? l.controls.y + l.controls.h + 6 : l.map.y + 8;
        this.text(
            (this.path.thematic ? 'ROTTA TEMATICA · ' : 'ROTTA · ') + this.path.title,
            top ? l.map.x + 8 : l.map.x + 86,
            ly,
            Math.max(60, l.map.w - (top ? 16 : 90)),
            'micro',
            palette.amber,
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
                R.roundRect(l.map.x + 4, y0 + 50, bw, 62, 8, color(theme.bg, 0.9), palette.amber);
                this.text(
                    `TAPPA ${RT.k + 1} DI ${this.path.stages.length} · PIANETA ${s.entry.indice + 1}`,
                    l.map.x + 14,
                    y0 + 58,
                    bw - 20,
                    'micro',
                    palette.amber,
                    1
                );
                this.text(s.entry.title, l.map.x + 14, y0 + 80, bw - 20, 'mini', palette.pale, 1);
                this.button(U, 'route-open', 'APRI LA TAPPA', l.map.x + 4, y0 + 118, bw, () => {
                    this.routeTour = null;
                    this.api.openModule?.(s.entry.key);
                });
            }
        }
    },

    /** Quanto è stato visitato, quanta luce c'è, lo stato del fronte. */
    drawExplored(p, front, extra) {
        const { l, R, U } = p;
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
            R.roundRect(l.map.x + 4, y, w, 24, 4, color(theme.bg, 0.88));
            U.tag(s, l.map.x + 12, y + 6, palette.muted);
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
    },

    /** Il centro della galassia e l'ammasso. */
    drawCore(p, extra) {
        const { S, U, R, l } = p;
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
                R.roundRect(c0.dot[0] - 5, c0.dot[1] - 5, 10, 10, 5, palette.lime);
                if (on) {
                    const p = [];
                    for (let i = 0; i <= 32; i++) {
                        const t = (i / 32) * Math.PI * 2;
                        p.push([c0.dot[0] + 13 * Math.cos(t), c0.dot[1] + 13 * Math.sin(t)]);
                    }
                    R.polyline(p, palette.lime, 1.6);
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
    },

    /** I comandi della mappa: girare, avvicinare, tornare al centro. */
    drawControls(p) {
        const { k, U } = p;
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
    },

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
        // Lo schermo della mappa e le sue misure.
        const p = { U, l, R, S, area, t, k };
        this.drawTabs(p);
        const extra = this.extras(l);
        this.drawNames(p, extra);
        // The front of the Sciame della Frontiera (1.49.0): a cyan ring on each system where the Sciame is present,
        // pulsing where an incursion is under way or stations are converted.
        const front = this.world.frontier;
        this.drawFrontMarks(p, front);
        this.legend(U, l);
        this.drawCentreMark(p);
        if (this.path) {
            this.drawRoute(p);
        } else {
            this.drawExplored(p, front, extra);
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
        this.drawCore(p, extra);
        this.card(U, c, l.compact || c.h < 450);
        this.drawControls(p);
    },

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
    },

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
    },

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
    },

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
            this.text(area.name, c.x + 14, c.y + 34, c.w - 28, 'mini', palette.pale, 1);
            this.text(
                `${k + 1}/${n} · ${m.title}`,
                c.x + 14,
                c.y + 56,
                c.w - 28,
                'body',
                palette.pale,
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
                    palette.lime,
                    1
                );
            }
            actions(c.y + c.h - 56, (c.w - 34) / 2);
            return;
        }
        this.text(area.name, c.x + 14, c.y + 36, c.w - 28, 'body', palette.pale, Math.min(1.2, this.prefs.textScale));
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
            if (status === 'complete')
                scaledText(this.R, '✓', c.x + c.w - 36, y0 + i * rowH + 12, 'mini', palette.lime, 1);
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
                    palette.muted,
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
            palette.muted,
            1
        );
        this.text(unitStatus(m, this.store.data).label, c.x + 14, c.y + c.h - 118, c.w - 28, 'mini', palette.lime, 1);
        actions(c.y + c.h - 94, (c.w - 34) / 2);
        this.text(
            `${n} UNITÀ IN ORDINE DI STUDIO · ${system.count} PIANETI`,
            c.x + 14,
            c.y + c.h - 30,
            c.w - 28,
            'micro',
            palette.muted,
            1
        );
    },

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
        U.panel(r.x, r.y, r.w, r.h, palette.cyan, 1);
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
            palette.lime,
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
};
