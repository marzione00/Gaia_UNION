/** The exercises of a system and the report of what has been studied. */
import { growthExercises } from '../../craft/esercizi-crescita.js';
import { energyExercises } from '../../craft/esercizi-energia.js';
import { exercises } from '../../craft/esercizi.js';
import { rapporto } from '../../craft/swarm.js';
import { fittedRows } from '../../education/course-ui.js';
import { clamp, color } from '../../renderer.js';
import { palette, DISCIPLINE, theme } from '../../ui/toolkit.js';
import { scaledText } from '../text.js';

export const studyMethods = {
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
    },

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
            para(e.prompt, 'mini', palette.pale, 20);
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
                pick === e.correct ? palette.lime : palette.amber,
                20
            );
            y += 4;
            for (const st of e.steps) if (!para(st, 'micro', palette.muted, 18)) break;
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
    },

    /** I tre gruppi di esercizi che usano i numeri del Rapporto. */
    reportButtons(p) {
        const { r, U } = p;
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
    },

    /** La previsione per ciascun braccio: una tabella, o due righe per voce dove è stretto. */
    forecastTable(p, wide, y) {
        const { r, cyan, scale, rp, R } = p;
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
                R.rect(r.x, y - 5, r.w, 1, color(theme.line, 0.7));
                for (const [v, w] of [
                    [row.arm, 0.12],
                    [row.system, 0.25],
                    [row.p, 0.12],
                    [row.wave, 0.09],
                    [String(row.freed), 0.1],
                    [row.repel, 0.1],
                    [row.key, 0.22]
                ]) {
                    this.text(v, x, y + 2, r.w * w - 8, 'mini', palette.pale);
                    x += r.w * w;
                }
                y += 28 * scale;
            }
        } else
            for (const row of rp.rows) {
                this.text(`${row.arm} · ${row.system}`, r.x, y, r.w, 'mini', palette.pale);
                this.text(
                    `${r.w < 400 ? '' : 'probabilità '}${row.p} · ${row.wave} droni · respinta ${row.repel}`,
                    r.x,
                    y + 19 * scale,
                    r.w,
                    'micro',
                    palette.muted
                );
                this.text(
                    row.key + (row.freed ? ` · libera ${row.freed} droni` : ''),
                    r.x,
                    y + 35 * scale,
                    r.w,
                    'micro',
                    palette.muted
                );
                y += 54 * scale;
            }

        return y;
    },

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
        // Il foglio e le sue misure.
        const p = { U, r, R, rp, scale, cyan };
        let y = r.y;
        this.reportButtons(p);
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
            palette.muted,
            20
        );
        y += 8;
        y = this.forecastTable(p, wide, y);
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
            R.roundRect(x, y, bw, 8, 3, color(theme.raised, 0.95));
            R.roundRect(x, y, Math.max(3, bw * a.share), 8, 3, DISCIPLINE[i]);
            this.text(
                `${wide ? a.arm : a.arm.slice(0, 3)} ${Math.round(a.share * 100)} %`,
                x,
                y + 13,
                bw,
                'micro',
                palette.muted
            );
        });
        y += 44 * scale;
        if (!para(rp.score, 'mini', palette.pale, 20) || !para(rp.keys, 'mini', palette.pale, 20)) return;
        y += 8;
        if (rp.recent.length && y + 40 < end) {
            this.text('ULTIME INCURSIONI: PREVISIONE ED ESITO', r.x, y, r.w, 'micro', cyan);
            y += 20 * scale;
            for (const x of rp.recent) {
                const a = `${x.system} · ${x.n} droni`,
                    b = `respinta prevista ${x.predicted} · esito: ${x.outcome}${x.freed ? ` · ${x.freed} liberati` : ''}`;
                if (wide) {
                    if (y + 18 > end) break;
                    this.text(`${a} · ${b}`, r.x, y, r.w, 'micro', palette.muted);
                    y += 18 * scale;
                } else {
                    if (y + 34 > end) break;
                    this.text(a, r.x, y, r.w, 'micro', palette.pale);
                    this.text(b, r.x, y + 16 * scale, r.w, 'micro', palette.muted);
                    y += 36 * scale;
                }
            }
        }
    }
};
