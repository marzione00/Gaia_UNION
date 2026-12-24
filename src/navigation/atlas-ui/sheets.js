/** The sheets of the map: list of the units, detail, routes, history, guide. */
import { CHAIN_UNITS } from '../../craft/esercizi-catene.js';
import { EXERCISE_UNITS } from '../../craft/esercizi.js';
import { fittedRows } from '../../education/course-ui.js';
import { clamp, color } from '../../renderer.js';
import { AREAS, indicesForSystem, systemForPlanet } from '../../scene/systems.js';
import { palette } from '../../ui/toolkit.js';
import { DISCIPLINES, GUIDE, unitStatus } from '../atlas-model.js';
import { scaledText } from '../text.js';

export const sheetsMethods = {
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
            palette.muted,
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
    },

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
        this.text(m.title, r.x, r.y + 54, r.w, 'body', palette.pale, Math.min(this.prefs.textScale, 1.2));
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
    },

    routesUI(U, r) {
        const rows = [{ id: null, title: 'NESSUNA ROTTA · Esplorazione libera' }, ...this.allPaths],
            cap = Math.max(1, Math.floor((r.h - 108) / 50)),
            pages = Math.max(1, Math.ceil(rows.length / cap));
        this.page = clamp(this.page, 0, pages - 1);
        this.text(
            'Rotte delle unità in ambra, rotte tematiche dei moduli in oro.',
            r.x,
            r.y,
            r.w,
            'mini',
            palette.muted,
            1
        );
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
    },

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
            palette.muted,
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
                this.text(unitStatus(m, this.store.data).label, r.x + 4, y + 46, r.w - 8, 'micro', palette.lime, 1);
            });
            this.pager(U, r, pages);
        }
    },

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
        R.polyline([...ring, ring[0]], palette.lime, 3, 6);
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
        U.panel(bx, by, bw, bh, palette.lime, 1);
        this.text(step.title, bx + 16, by + 14, bw - 32, 'body', palette.amber, 1);
        rows.forEach((row, i) =>
            scaledText(
                R,
                row,
                bx + 16,
                by + 50 + i * 24 * this.prefs.textScale,
                'body',
                palette.pale,
                this.prefs.textScale
            )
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
};
