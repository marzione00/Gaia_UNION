/** Activities of chemistry: ions and shapes of molecules. */
import { clamp, color } from '../../renderer/math.js';
import { palette } from '../../ui/toolkit.js';
import { checkIonic, ion, IONIC_CHALLENGES, ionLabel, signed } from '../activities/ions.js';
import {
    checkVsepr,
    shapeOptions,
    VSEPR_CHALLENGES,
    vseprInfo,
    vseprPositions,
    vseprValid
} from '../activities/molecules.js';

export const chemistryMethods = {
    // ---------- Ionic compounds ----------
    ionic(f, state) {
        const n = IONIC_CHALLENGES.length,
            c = IONIC_CHALLENGES[this.compound % n],
            cat = ion(c.cation),
            an = ion(c.anion),
            go = k => {
                this.compound = (this.compound + k + n) % n;
                this.startCompound();
            };
        this.pager(f, 'compound', 'COMPOSTO', this.compound % n, n, state.solved.includes(c.id), go, 'Composto');
        f.text(`Scrivi la formula del ${c.name}.`, 'body', palette.pale);
        const choose = (key, i, qs) => {
            if (i.polyatomic) {
                f.text(
                    `${key === 'qc' ? 'Catione' : 'Anione'}: ione ${i.name} ${ionLabel(i)}, carica ${signed(i.charge)}.`,
                    'mini',
                    palette.pale
                );
                return;
            }
            f.row(
                `${key === 'qc' ? 'Catione' : 'Anione'}: ${i.symbol}, ${i.name}, gruppo ${i.group}. Che carica ha?`,
                qs.map(q => ({
                    id: `act-${key}-${Math.abs(q)}`,
                    label: signed(q),
                    active: this[key] === q,
                    action: () => {
                        this[key] = q;
                        this.message = '';
                        this.revealed = false;
                    },
                    aria: `Carica ${signed(q)}`
                }))
            );
        };
        choose('qc', cat, [1, 2, 3]);
        choose('qa', an, [-1, -2, -3]);
        const set = (k, d) => {
            this[k] = clamp(this[k] + d, 1, 4);
            this.message = '';
            this.revealed = false;
        };
        f.buttons(
            [
                {
                    id: 'act-n-minus',
                    label: 'CATIONI −',
                    disabled: this.n <= 1,
                    action: () => set('n', -1),
                    aria: 'Un catione in meno'
                },
                {
                    id: 'act-n-plus',
                    label: 'CATIONI +',
                    disabled: this.n >= 4,
                    action: () => set('n', 1),
                    aria: 'Un catione in più'
                },
                {
                    id: 'act-m-minus',
                    label: 'ANIONI −',
                    disabled: this.m <= 1,
                    action: () => set('m', -1),
                    aria: 'Un anione in meno'
                },
                {
                    id: 'act-m-plus',
                    label: 'ANIONI +',
                    disabled: this.m >= 4,
                    action: () => set('m', 1),
                    aria: 'Un anione in più'
                }
            ],
            80
        );
        f.canvas(48, (x, y, w, h) => this.tokens(x, y, w, h, cat, an));
        if (this.qc && this.qa) {
            const tot = this.n * this.qc + this.m * this.qa;
            f.text(
                `Carica totale: ${this.n} · (${signed(this.qc)}) + ${this.m} · (${signed(this.qa)}) = ${tot === 0 ? '0' : signed(tot)}`,
                'mini',
                tot === 0 ? palette.lime : palette.amber
            );
        } else f.text('Scegli prima le cariche dei due ioni.', 'mini', palette.muted);
        f.buttons(
            [
                {
                    id: 'act-check',
                    label: 'VERIFICA',
                    disabled: !this.qc || !this.qa,
                    action: () => {
                        const r = checkIonic(c, this.qc, this.qa, this.n, this.m);
                        this.message = r.message;
                        this.revealed = r.ok;
                        if (r.ok) this.solved(state, c.id);
                    }
                },
                { id: 'act-next', label: 'ALTRO COMPOSTO', action: () => go(1) }
            ],
            110
        );
        if (this.message) f.text(this.message, 'mini', this.revealed ? palette.lime : palette.amber);
    },

    tokens(x, y, w, h, cat, an) {
        const R = this.R,
            k = this.n + this.m,
            size = Math.min(44, (w - 8) / k - 6);
        let px = x + (w - k * (size + 6)) / 2;
        const one = (i, fill, edge) => {
            R.roundRect(px, y + (h - size) / 2, size, size, size / 2, fill, edge);
            this.centre(ionLabel(i), px + size / 2, y + h / 2 - 7, size > 34 ? 'mini' : 'micro', palette.pale);
            px += size + 6;
        };
        for (let i = 0; i < this.n; i++) one(cat, color('#e4c18b', 0.3), palette.amber);
        for (let i = 0; i < this.m; i++) one(an, color('#74d8d4', 0.3), palette.cyan);
    },

    // ---------- VSEPR ----------
    vsepr(f, state, paused) {
        f.buttons([
            {
                id: 'act-mode-0',
                label: 'ESPLORA',
                active: this.mode === 0,
                action: () => {
                    this.mode = 0;
                    this.message = '';
                }
            },
            {
                id: 'act-mode-1',
                label: 'SFIDA',
                active: this.mode === 1,
                action: () => {
                    this.mode = 1;
                    this.message = '';
                }
            }
        ]);
        const step = (dx, de) => {
            const x = this.x + dx,
                e = this.e + de;
            if (vseprValid(x, e)) {
                this.x = x;
                this.e = e;
                this.revealed = false;
                this.message = '';
            }
        };
        const controls = [
            {
                id: 'act-x-minus',
                label: 'ATOMI −',
                disabled: !vseprValid(this.x - 1, this.e),
                action: () => step(-1, 0),
                aria: 'Un atomo legato in meno'
            },
            {
                id: 'act-x-plus',
                label: 'ATOMI +',
                disabled: !vseprValid(this.x + 1, this.e),
                action: () => step(1, 0),
                aria: 'Un atomo legato in più'
            },
            {
                id: 'act-e-minus',
                label: 'COPPIE −',
                disabled: !vseprValid(this.x, this.e - 1),
                action: () => step(0, -1),
                aria: 'Una coppia solitaria in meno'
            },
            {
                id: 'act-e-plus',
                label: 'COPPIE +',
                disabled: !vseprValid(this.x, this.e + 1),
                action: () => step(0, 1),
                aria: 'Una coppia solitaria in più'
            }
        ];
        const info = vseprInfo(this.x, this.e);
        if (this.mode === 0) {
            f.text(
                `${info.notation}: ${this.x} atomi legati, ${this.e} ${this.e === 1 ? 'coppia solitaria' : 'coppie solitarie'}.`,
                'mini',
                palette.pale
            );
            f.buttons(controls, 70);
            this.molecule(f, this.x, this.e, paused);
            f.text(
                `Geometria elettronica: ${info.electron}. Forma della molecola: ${info.shape}.`,
                'mini',
                palette.lime
            );
            f.text(`Angolo di legame: ${info.angle}. Esempi: ${info.examples}.`, 'mini', palette.muted);
            return;
        }
        const c = VSEPR_CHALLENGES[this.challenge % VSEPR_CHALLENGES.length],
            done = state.solved.includes(c.id);
        f.text(
            `Molecola ${(this.challenge % VSEPR_CHALLENGES.length) + 1} di ${VSEPR_CHALLENGES.length}: ${c.formula}${done ? ' · risolta' : ''}`,
            'body',
            palette.pale
        );
        f.text(c.hint, 'mini', palette.muted);
        f.text(`Imposta i domini: ${info.notation} (${this.x} atomi, ${this.e} coppie).`, 'mini', palette.pale);
        f.buttons(controls, 70);
        f.text('Scegli la forma della molecola:', 'mini', palette.pale);
        f.buttons(
            shapeOptions(c).map((s, i) => ({
                id: 'act-shape-' + i,
                label: s.toUpperCase(),
                active: this.shape === s,
                action: () => {
                    this.shape = s;
                    this.message = '';
                },
                aria: 'Forma ' + s
            })),
            120
        );
        f.buttons(
            [
                {
                    id: 'act-check',
                    label: 'VERIFICA',
                    disabled: !this.shape,
                    action: () => {
                        const r = checkVsepr(c, this.x, this.e, this.shape);
                        this.message = r.message;
                        this.revealed = r.ok;
                        if (r.ok) this.solved(state, c.id);
                    }
                },
                {
                    id: 'act-next',
                    label: 'ALTRA MOLECOLA',
                    action: () => {
                        this.challenge = (this.challenge + 1) % VSEPR_CHALLENGES.length;
                        this.shape = null;
                        this.revealed = false;
                        this.message = '';
                        this.x = 4;
                        this.e = 0;
                    }
                }
            ],
            110
        );
        if (this.message) f.text(this.message, 'mini', this.revealed ? palette.lime : palette.amber);
        if (this.revealed) this.molecule(f, c.x, c.e, paused);
    },

    molecule(f, x, e, paused) {
        const pos = vseprPositions(x, e);
        if (!pos) return;
        f.buttons(
            [
                {
                    id: 'act-rotate-left',
                    label: '◂ RUOTA',
                    action: () => (this.spin -= 0.35),
                    aria: 'Ruota la molecola a sinistra'
                },
                {
                    id: 'act-rotate-right',
                    label: 'RUOTA ▸',
                    action: () => (this.spin += 0.35),
                    aria: 'Ruota la molecola a destra'
                }
            ],
            80,
            24
        );
        const now = typeof performance !== 'undefined' ? performance.now() : 0;
        if (!paused && this.last) this.spin += ((now - this.last) / 1000) * 0.45;
        this.last = now;
        f.canvas(clamp(f.rect.h * 0.4, 110, 240), (x0, y0, w, h) => {
            const R = this.R,
                cx = x0 + w / 2,
                cy = y0 + h / 2,
                L = Math.min(w * 0.32, h * 0.38),
                a = this.spin,
                tilt = 0.42;
            const project = v => {
                const xr = v[0] * Math.cos(a) + v[2] * Math.sin(a),
                    zr = -v[0] * Math.sin(a) + v[2] * Math.cos(a),
                    yr = v[1] * Math.cos(tilt) - zr * Math.sin(tilt),
                    zz = v[1] * Math.sin(tilt) + zr * Math.cos(tilt);
                return { x: cx + xr * L, y: cy - yr * L, z: zz };
            };
            const items = [
                ...pos.atoms.map(v => ({ ...project(v), kind: 'atom' })),
                ...pos.lonePairs.map(v => ({ ...project(v.map(n => n * 0.62)), kind: 'pair' }))
            ].sort((p, q) => p.z - q.z);
            for (const p of items.filter(p => p.z < 0)) this.part(p, cx, cy);
            R.roundRect(cx - 15, cy - 15, 30, 30, 15, color('#e4c18b', 0.95), palette.amber);
            for (const p of items.filter(p => p.z >= 0)) this.part(p, cx, cy);
        });
    },

    part(p, cx, cy) {
        const R = this.R,
            s = 1 + p.z * 0.18;
        if (p.kind === 'atom') {
            R.line([cx, cy], [p.x, p.y], color('#9fb4b9', 0.85), 3);
            R.roundRect(p.x - 11 * s, p.y - 11 * s, 22 * s, 22 * s, 11 * s, color('#74d8d4', 0.92), palette.cyan);
        } else {
            R.roundRect(
                p.x - 16 * s,
                p.y - 16 * s,
                32 * s,
                32 * s,
                16 * s,
                color('#b1a2df', 0.34),
                [0.69, 0.64, 0.87, 0.8]
            );
            R.roundRect(p.x - 7 * s, p.y - 2, 4, 4, 2, palette.purple);
            R.roundRect(p.x + 3 * s, p.y - 2, 4, 4, 2, palette.purple);
        }
    }
};
