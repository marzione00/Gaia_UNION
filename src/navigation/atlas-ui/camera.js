/** The movement of the map: flights between systems, framing, drags. */
import { clamp } from '../../renderer/math.js';
import { galaxyCamera } from '../atlas-model.js';
import { APERTURA } from '../attorno.js';
import { disposizione } from '../ingresso.js';

export const cameraMethods = {
    focusSystem(id = this.S.system) {
        const position = this.world.systems[id]?.position;
        if (!position) return;
        const from = Array.isArray(this.S.atlasTarget) ? [...this.S.atlasTarget] : [0, 0, 0];
        if (this.S.paused || this.store.data.preferences.motion === false || this.api.reducedMotion?.()) {
            this.S.atlasTarget = [...position];
            this.flight = null;
        } else this.flight = { from, to: [...position], start: performance.now(), duration: 650 };
    },

    reset() {
        this.flight = null;
        this.S.atlasTarget = [0, 0, 0];
        this.S.yaw = 0;
        this.S.pitch = 0.45;
        this.S.distance = 60;
    },

    move(dx = 0, dy = 0) {
        this.flight = null;
        this.S.yaw += dx;
        this.S.pitch = clamp(this.S.pitch + dy, 0.1, 1.2);
    },

    cancelFlight() {
        this.flight = null;
    },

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
    },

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
                this.ingresso = disposizione(this.R, this.prefs.textScale, {
                    voci,
                    visita,
                    frontiera: !!this.api.satellites
                });
            }
        }
        if (!this.quota || !this.ingresso) {
            this.S.atlasIngresso = null;
            return;
        }
        if (!quieto && on) this.giroIngresso = (this.giroIngresso || 0) + dt * 0.00002;
        const u = this.quota * this.quota * (3 - 2 * this.quota),
            a = this.layout.map,
            b = this.riquadroIngresso(),
            m = (p, q) => p + (q - p) * u;
        this.S.atlasViewport = { x: m(a.x, b.x), y: m(a.y, b.y), w: m(a.w, b.w), h: m(a.h, b.h) };
        this.S.atlasIngresso = this.vistaIngresso(u);
    },
    /** La finestra della galassia, spostata perché il suo centro cada dove l'orbita della frontiera lo vuole (3.13.1). */
    riquadroIngresso() {
        const { finestra: f, orbita: o } = this.ingresso;
        return o ? { ...f, x: o.centro.x - f.w / 2, y: o.centro.y - f.h / 2 } : f;
    },
    vistaIngresso(u) {
        const { finestra, orbita } = this.ingresso;
        return {
            u,
            yaw: 0.5 + (this.giroIngresso || 0),
            pitch: orbita?.pitch ?? 0.6,
            distanza: orbita?.distanza,
            finestra
        };
    },
    /** La camera dell'ingresso aperto: da qui si vola dentro una galassia della frontiera, e qui si torna. */
    posaIngresso() {
        if (!this.ingresso?.orbita) return null;
        const vista = { atlasViewport: this.riquadroIngresso(), atlasIngresso: this.vistaIngresso(1) };
        return {
            ...galaxyCamera({ ...this.S, ...vista }, this.R.w, this.R.h),
            up: [0, 1, 0],
            fov: APERTURA,
            giro: this.giroIngresso || 0,
            vista
        };
    },

    /** Un tocco sulla galassia dell'ingresso porta alla mappa. */
    tocco(x, y) {
        if (this.sheet !== 'welcome' || y < 100 || y > this.R.h - 40) return false;
        this.close();
        return true;
    },

    draw3D(state, pointer, drag, focus) {
        // Durante il ritorno da una galassia la scena la disegna la frontiera.
        if (state.scene !== 'galaxy' || state.rientro) {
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
        // Le galassie della frontiera attorno a quella centrale, finché l'ingresso è aperto (3.13.1).
        const orbita = this.quota && this.ingresso?.orbita;
        if (orbita)
            this.api.satellites?.()?.disegna({
                eye: this.posaIngresso().eye,
                vp: this.world.galaxyVP,
                occhio: this.world.galaxyEye,
                quota: this.quota,
                giro: this.giroIngresso || 0,
                ms: state.lastFrameMs || 16,
                sopra: /^atlas-galassia-(.+)$/.exec(this.sottoIlDito || '')?.[1] || null,
                quieto: !!(state.paused || this.api.reducedMotion?.())
            });
    }
};
