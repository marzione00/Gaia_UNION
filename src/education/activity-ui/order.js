/** Activities of choice and order: cards, classes, sequences. */
import { color } from '../../renderer/math.js';
import { palette } from '../../ui/toolkit.js';
import { checkCard, checkOrder, scrambled } from '../activities/cards.js';

export const orderMethods = {
    // ---------- Cards: classify or order ----------
    cards(f, state, def) {
        const n = def.rounds.length,
            r = def.rounds[this.round % n],
            go = k => {
                this.round = (this.round + k + n) % n;
                this.resetRound();
            };
        this.pager(f, 'round', 'SERIE', this.round % n, n, state.solved.includes(r.id), go, 'Serie');
        f.text(r.title, 'body', palette.pale);
        f.text(r.prompt, 'mini', palette.muted);
        if (r.type === 'classify') this.classify(f, state, r);
        else this.ordering(f, state, r);
    },

    classify(f, state, r) {
        const total = r.items.length;
        if (this.card >= total) {
            const ok = this.errors <= r.maxErrors;
            f.text(
                ok
                    ? `Serie superata con ${this.errors} ${this.errors === 1 ? 'errore' : 'errori'}. ${r.explain}`
                    : `Serie conclusa con ${this.errors} errori: per superarla ne servono al massimo ${r.maxErrors}. Rileggi le spiegazioni delle carte e ricomincia.`,
                'mini',
                ok ? palette.lime : palette.amber
            );
            f.buttons(
                [{ id: 'act-round-restart', label: 'RICOMINCIA LA SERIE', action: () => this.resetRound() }],
                140
            );
            return;
        }
        const it = r.items[this.card];
        f.text(
            `Carta ${this.card + 1} di ${total} · errori ${this.errors}, al massimo ${r.maxErrors}`,
            'mini',
            palette.muted
        );
        f.text(it.text, 'body', palette.pale);
        f.buttons(
            r.categories.map((c, i) => ({
                id: 'act-cat-' + i,
                label: c.label,
                active: this.choice === c.id,
                disabled: this.cardDone,
                aria: 'Categoria ' + c.label,
                action: () => {
                    const res = checkCard(r, this.card, c.id);
                    this.choice = c.id;
                    this.message = res.message;
                    this.revealed = res.ok;
                    if (res.ok) this.cardDone = true;
                    else this.errors++;
                }
            })),
            Math.max(96, ...r.categories.map(c => this.R.textWidth(c.label, 'micro', 0.1) + 14))
        );
        if (this.message) f.text(this.message, 'mini', this.revealed ? palette.lime : palette.amber);
        if (this.cardDone)
            f.buttons(
                [
                    {
                        id: 'act-card-next',
                        label: this.card + 1 < total ? 'CARTA SUCCESSIVA' : 'CONCLUDI LA SERIE',
                        action: () => {
                            this.card++;
                            this.cardDone = false;
                            this.choice = null;
                            this.message = '';
                            this.revealed = false;
                            if (this.card >= total && this.errors <= r.maxErrors) this.solved(state, r.id);
                        }
                    }
                ],
                140
            );
    },

    orderFor(r) {
        if (!Array.isArray(this.orders[r.id])) this.orders[r.id] = scrambled(r);
        return this.orders[r.id];
    },

    ordering(f, state, r) {
        const ids = this.orderFor(r),
            byId = new Map(r.items.map(it => [it.id, it])),
            swap = (i, j) => {
                [ids[i], ids[j]] = [ids[j], ids[i]];
                this.message = '';
                this.revealed = false;
            };
        // The check and its message come before the list, so they stay on the first page when the list pages itself.
        f.buttons(
            [
                {
                    id: 'act-check',
                    label: 'VERIFICA L’ORDINE',
                    action: () => {
                        const res = checkOrder(r, ids);
                        this.message = res.message;
                        this.revealed = res.ok;
                        if (res.ok) this.solved(state, r.id);
                    }
                }
            ],
            120
        );
        if (this.message) f.text(this.message, 'mini', this.revealed ? palette.lime : palette.amber);
        ids.forEach((id, i) => {
            const t = byId.get(id).text;
            f.row(`${i + 1}. ${t}`, [
                {
                    id: 'act-up-' + i,
                    label: '↑',
                    disabled: i === 0,
                    action: () => swap(i, i - 1),
                    aria: 'Sposta in su: ' + t
                },
                {
                    id: 'act-down-' + i,
                    label: '↓',
                    disabled: i === ids.length - 1,
                    action: () => swap(i, i + 1),
                    aria: 'Sposta in giù: ' + t
                }
            ]);
        });
    },

    grid(x, y, w, h, t) {
        const R = this.R,
            size = Math.min((w - 40) / 2, (h - 24) / 2),
            gx = x + (w - 2 * size - 34) / 2 + 34,
            gy = y + 20;
        t.cols.forEach((g, j) => this.centre(g, gx + j * size + size / 2, y + 2, 'mini', palette.amber));
        t.rows.forEach((g, i) => this.centre(g, gx - 18, gy + i * size + size / 2 - 7, 'mini', palette.amber));
        t.cells.forEach((row, i) =>
            row.forEach((g, j) => {
                const white = g === 'aa';
                R.roundRect(
                    gx + j * size + 2,
                    gy + i * size + 2,
                    size - 4,
                    size - 4,
                    8,
                    color(white ? '#e5f0ec' : '#b1a2df', white ? 0.16 : 0.34),
                    white ? palette.pale : palette.purple
                );
                this.centre(g, gx + j * size + size / 2, gy + i * size + size / 2 - 8, 'body', palette.pale);
            })
        );
    },

    centre(t, x, y, style, tint) {
        this.R.text(t, x, y, style, tint, { align: 'center' });
    }
};
