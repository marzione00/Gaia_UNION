/** I fogli (3.1.0): riquadri di HTML dentro le pagine disegnate. Il testo di un foglio si seleziona, scorre senza
 * pagine e porta le formule composte da MathJax, che la scena disegnata non sa scrivere. Il foglio sta sopra il suo
 * rettangolo e sotto i menu; a ogni fotogramma la pagina lo chiama con `mostra`, e quello non richiamato si chiude.
 * Dove il documento non sa misurare gli elementi (le prove in Node) i fogli restano spenti e la pagina disegna da sé. */
import { loadMathJax } from '../book/reader.js';

export class Fogli {
    constructor({ compositore = loadMathJax } = {}) {
        this.compositore = compositore;
        this.fogli = new Map();
        this.visti = new Set();
        this.coperti = false;
        this.coda = Promise.resolve();
        this.root = Object.assign(document.createElement('div'), { className: 'fogli' });
        document.body?.append?.(this.root);
        this.attivi =
            typeof this.root.getBoundingClientRect === 'function' && typeof this.root.querySelectorAll === 'function';
        if (!this.attivi) return;
        const css = document.createElement('link');
        css.rel = 'stylesheet';
        css.href = 'src/ui/fogli.css';
        document.head?.append?.(css);
    }
    /** Il compositore delle formule arriva prima che serva, per esempio mentre si sceglie la prova. */
    prepara() {
        if (this.attivi) this.compositore().catch(() => {});
    }
    inizio() {
        this.visti.clear();
    }
    /**
     * Mostra il foglio `id` nel rettangolo. `chiave` dice quando il contenuto cambia: `html()` si chiama soltanto
     * allora, e lo scorrimento riparte dall'alto. `azione(dati, elemento)` riceve i tocchi sugli elementi con
     * `data-azione`. `riserva()` è il contenuto senza formule, per quando il compositore non arriva.
     */
    mostra(
        id,
        r,
        chiave,
        html,
        { classe = '', scala = 1, azione = null, etichetta = '', riserva = null, tinta = null } = {}
    ) {
        if (!this.attivi || r.w < 40 || r.h < 24) return null;
        let f = this.fogli.get(id);
        if (!f) {
            const el = document.createElement('section');
            el.tabIndex = -1;
            this.root.append(el);
            f = { el, chiave: null, posto: '', azione: null, premuto: false };
            // Un tocco cominciato sulla pagina di prima non vale sul foglio comparso sotto il dito: il clic conta se la pressione
            // è cominciata qui, oppure se viene dalla tastiera, che lo manda senza pressione (detail 0).
            el.addEventListener('click', e => {
                const qui = f.premuto || !e.detail;
                f.premuto = false;
                if (!qui) {
                    e.preventDefault();
                    return;
                }
                const b = e.target.closest?.('[data-azione]');
                if (b && el.contains(b) && !b.disabled && b.getAttribute('aria-disabled') !== 'true') {
                    e.preventDefault();
                    f.azione?.(b.dataset, b);
                }
            });
            // Il mouse su un pulsante del foglio lascia il fuoco a chi lo aveva, per esempio alla riga dei comandi.
            el.addEventListener('pointerdown', () => {
                f.premuto = true;
            });
            el.addEventListener('mousedown', e => {
                if (e.target.closest?.('[data-azione]')) e.preventDefault();
            });
            this.fogli.set(id, f);
        }
        this.visti.add(id);
        f.azione = azione;
        f.rect = r;
        const posto = [r.x, r.y, r.w, r.h].map(v => Math.round(v)).join(','),
            nome = 'foglio ' + classe;
        if (f.posto !== posto) {
            f.posto = posto;
            const [x, y, w, h] = posto.split(',');
            Object.assign(f.el.style, { left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px' });
        }
        if (f.nome !== nome) {
            f.nome = nome;
            f.el.className = nome;
        }
        if (f.scala !== scala) {
            f.scala = scala;
            f.el.style.setProperty('--scala', scala);
        }
        if (tinta && f.tinta !== tinta) {
            f.tinta = tinta;
            f.el.style.setProperty('--tinta', tinta);
        }
        if (etichetta && f.etichetta !== etichetta) {
            f.etichetta = etichetta;
            f.el.setAttribute('aria-label', etichetta);
        }
        if (f.el.hidden) f.el.hidden = false;
        if (f.chiave !== chiave) {
            f.chiave = chiave;
            this.scrivi(f, html(), riserva);
        }
        return f;
    }
    scrivi(f, testo, riserva) {
        const el = f.el,
            chiave = f.chiave;
        globalThis.MathJax?.typesetClear?.([el]);
        el.innerHTML = testo;
        el.scrollTop = 0;
        if (!/\$/.test(el.textContent)) {
            el.dataset.formule = 'pronte';
            return;
        }
        // Le formule compaiono già composte: finché il compositore lavora il loro posto resta vuoto.
        el.dataset.formule = 'attesa';
        this.coda = this.coda
            .then(() => this.compositore())
            .then(MJ => (f.chiave === chiave ? MJ.typesetPromise([el]) : null))
            .then(() => {
                if (f.chiave === chiave) {
                    el.dataset.formule = 'pronte';
                    el.scrollTop = 0;
                }
            })
            .catch(e => {
                if (f.chiave !== chiave) return;
                if (riserva) el.innerHTML = riserva();
                el.dataset.formule = 'riserva';
                console.warn('GAIA fogli:', e?.message || e);
            });
    }
    /** Alla fine del fotogramma: chiude i fogli non richiamati, e li nasconde tutti sotto un menu aperto. */
    fine(coperti = false) {
        if (!this.attivi) return;
        for (const [id, f] of this.fogli)
            if (!this.visti.has(id) && !f.el.hidden) {
                f.el.hidden = true;
                if (f.el.contains(document.activeElement)) document.activeElement.blur();
            }
        if (this.coperti !== coperti) {
            this.coperti = coperti;
            this.root.style.visibility = coperti ? 'hidden' : '';
        }
    }
    aperto(id) {
        const f = this.fogli.get(id);
        return !!f && !f.el.hidden && !this.coperti;
    }
    /** Scorre il foglio di `righe` righe, oppure di una pagina, o ai due capi. */
    scorri(id, quanto) {
        const el = this.fogli.get(id)?.el;
        if (!el) return false;
        if (quanto === 'inizio') el.scrollTop = 0;
        else if (quanto === 'fine') el.scrollTop = el.scrollHeight;
        else if (quanto === 'su' || quanto === 'giu')
            el.scrollTop += (quanto === 'su' ? -1 : 1) * Math.max(60, el.clientHeight - 60);
        else el.scrollTop += quanto * 48;
        return true;
    }
    /** I rettangoli degli elementi che portano `data-<nome>`, nelle coordinate della pagina, tagliati al foglio. */
    posti(id, nome) {
        const f = this.fogli.get(id);
        if (!f || f.el.hidden) return [];
        const a = f.el.getBoundingClientRect(),
            base = this.root.getBoundingClientRect();
        return [...f.el.querySelectorAll(`[data-${nome}]`)]
            .map(e => {
                const b = e.getBoundingClientRect(),
                    y = Math.max(a.top, b.top),
                    h = Math.min(a.bottom, b.bottom) - y;
                return { valore: e.dataset[nome], x: b.left - base.left, y: y - base.top, w: b.width, h };
            })
            .filter(p => p.h > 8);
    }
}
