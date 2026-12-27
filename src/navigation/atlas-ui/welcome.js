/** The entrance of the site and the settings of accessibility. */
import { clamp } from '../../renderer/math.js';
import { AREAS } from '../../scene/systems.js';
import { palette } from '../../ui/toolkit.js';
import { TEXT_SCALES } from '../atlas-model.js';
import { disegnaIngresso, nomiDeiBracci } from '../ingresso.js';

export const welcomeMethods = {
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
                corto: 'Frontiera',
                astri: this.api.satellites?.()?.corpi.map(g => g.colore) || [],
                vai: () => {
                    this.close();
                    this.api.openFrontier();
                }
            });
        voci.push({
            id: 'welcome-search',
            nome: 'Cerca nel sito',
            corto: 'Cerca',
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
                corto: 'Docenti',
                esteso: 'Docenti: prepara una prova',
                vai: () => this.api.openTeacher()
            });
        return voci;
    },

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
            this.quota < 1 || this.S.rientro
                ? []
                : nomiDeiBracci(
                      this.R,
                      this.world.projections || [],
                      D.finestra,
                      D.sc,
                      this.nomiIngresso,
                      D.orbita ? [...D.posti.map(p => p.b), D.orbita.nucleo] : []
                  );
        this.sottoIlDito = U.hover || U.focus;
        disegnaIngresso(this.R, U, D, {
            voci: this.vociIngresso(),
            nomi: this.nomiIngresso,
            // I nomi delle galassie aspettano le stelle, e il ritorno da una di loro.
            galassie: this.quota < 1 || this.S.rientro ? [] : this.api.satellites?.()?.corpi || [],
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
                galassia: id => {
                    this.close();
                    this.api.openGalaxy(id);
                },
                visita: k => {
                    this.close();
                    this.api.startTour(k);
                }
            }
        });
    },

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
        this.text('Il testo vale per la mappa e per le unità.', r.x, r.y, r.w, 'mini', palette.muted, 1);
        rows.slice(this.page * cap, (this.page + 1) * cap).forEach(([id, label, act], i) =>
            this.button(U, 'option-' + id, label, r.x, r.y + 34 + i * 50, r.w, act)
        );
        this.pager(U, r, pages);
    }
};
