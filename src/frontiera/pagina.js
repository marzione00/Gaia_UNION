/** La pagina della frontiera (3.2.0): laboratori e lezioni delle galassie nuove, sopra la scena 3D o dentro la versione
 * leggera. Chi la usa possiede l'indirizzo: chiama `mostra(dove)` e `nascondi()`, e riceve `vai(dove)` a ogni scelta e
 * `esci()` quando si torna al sito; `dove` è un luogo di ammasso.js. Con `scena` (3.4.0) l'ammasso e le mappe delle
 * galassie sono in 3D e qui restano la barra e il pannello ai loro lati; senza, la mappa è un disegno nella pagina. */
import { caricaArtes, posto } from '../artes.js';
import { escapeHtml } from '../book/markdown.js';
import { html } from '../ui/html.js';
import { indirizzo, luogo, PASSI_LEZIONE } from './ammasso.js';
import { mappa, tracciato } from './forme.js';
import { apriBanco } from './laboratori/banco.js';
import { LABORATORI } from './laboratori/indice.js';
import { LettoreLezioni } from './lezione.js';

/** Quante stazioni sono pronte, detto in poche parole: serve al pannello, alla mappa e ai nomi dell'ammasso. */
export const contoStazioni = (n, tutte) =>
    n === 0
        ? `${tutte} stazioni in allestimento`
        : n === 1
          ? `1 stazione pronta di ${tutte}`
          : `${n} stazioni pronte di ${tutte}`;
const contoLette = n => `${n} di 4 lette`;
/** La forma di una galassia in piccolo, per le schede dell'elenco. */
const miniatura = g => html`
    <svg viewBox="0 0 160 160" aria-hidden="true">
        <path d="${tracciato(g)}" />
    </svg>
`;

export class Frontiera {
    constructor({
        ammasso,
        fetchText,
        vai,
        esci,
        scena = false,
        unita = null,
        uscita = 'Torna a GAIA',
        top = () => 82,
        isRead = () => false,
        onRead = null,
        isSolved = () => false,
        onSolved = null,
        livello = () => null,
        onLivello = null,
        chiesto = null
    }) {
        Object.assign(this, { ammasso, vai, esci, scena, uscita, top, isRead, chiesto });
        this.aperta = false;
        this.lab = null;
        this.stato = '';
        this.prima = null;
        const [css, ...altri] = [
            'frontiera',
            'discreta',
            'sistemi',
            'algoritmi',
            'teorica',
            'software',
            'statistica',
            'apprendimento',
            'neurali',
            'quantistica'
        ].map(nome => {
            const foglio = document.createElement('link');
            foglio.rel = 'stylesheet';
            foglio.href = `src/frontiera/${nome}.css`;
            return foglio;
        });
        css.addEventListener?.('load', () => {
            this.vestita = true;
            this.misura = null;
            const mostra = () => {
                if (this.aperta) this.mostraScheda();
            };
            mostra();
            requestAnimationFrame(() => document.fonts?.ready?.then?.(mostra));
        });
        (document.head || document.body)?.append?.(css, ...altri);
        caricaArtes(p => fetchText(p).then(JSON.parse));
        this.lettore = new LettoreLezioni({
            index: ammasso.lezioni,
            fetchText,
            top,
            isRead,
            onRead,
            isSolved,
            onSolved,
            livello,
            onLivello,
            onClose: () => this.vai(this.ritorno()),
            onUnit: (l, sezione) =>
                this.ammasso.lezione(l) ? this.vai({ lezione: l, sezione }) : unita ? unita(l, sezione) : this.vai({}),
            unitInfo: id => {
                const l = ammasso.lezione(id);
                return l ? { title: l.titolo, area: ammasso.stazione(l.stazione).titolo } : null;
            },
            after: id =>
                this.accanto(id) +
                posto('luogo', ammasso.lezione(id)?.stazione) +
                '<p class="fr-segnala"><a href="https://github.com/marzione00/Gaia_UNION/issues" target="_blank" rel="noopener" data-azione="segnala">Segnala un errore in questo punto</a></p>'
        });
        this.root = Object.assign(document.createElement('div'), { className: 'libro fr-strato', hidden: true });
        document.body?.append?.(this.root);
        this.root.addEventListener?.('click', e => this.click(e));
        this.root.addEventListener?.('keydown', e => {
            if (e.key === 'Escape') {
                e.preventDefault();
                e.stopPropagation();
                this.sali();
            }
        });
        this.lati = Object.assign(document.createElement('div'), { className: 'fr-lati', hidden: true });
        document.body?.append?.(this.lati);
        this.lati.addEventListener?.('click', e => this.click(e));
    }
    /** Il luogo con i nomi controllati: una stazione porta con sé la sua galassia, un nome ignoto cade. */
    dove(d = {}) {
        const A = this.ammasso,
            l = luogo(d);
        if ((l.lezione && !A.lezione(l.lezione)) || (l.lab && !(l.lab in LABORATORI)))
            return this.scena ? {} : { vista: 'elenco' };
        if (l.galassia) {
            const s = l.stazione && A.stazione(l.stazione),
                g = s ? s.galassia : A.galassia(l.galassia)?.id;
            return g ? (s ? { galassia: g, stazione: s.id } : { galassia: g }) : {};
        }
        return l;
    }
    /** Il luogo a cui si sta andando. `qui` cambia al disegno successivo: due Esc ravvicinati, su una macchina lenta, partono
     * dal luogo già chiesto e salgono di due livelli. */
    get meta() {
        const d = this.chiesto?.();
        return d ? this.dove(d) : this.qui || {};
    }
    /** Un livello più su: dalla stazione alla galassia, dalla galassia all'ammasso, dall'ammasso al sito. Dà `false` in cima. */
    sali(d = this.meta) {
        if (d.lezione || d.lab) this.vai(this.ritorno(d));
        else if (d.stazione) this.vai({ galassia: d.galassia });
        else if (d.galassia || (d.vista && this.scena)) this.vai({});
        else {
            this.esci();
            return false;
        }
        return true;
    }
    /** Dove riporta la chiusura di una lezione o di un laboratorio. Una lezione torna all'elenco se si veniva da lì, altrimenti
     * alla sua stazione, anche quando ci si è arrivati da un'altra lezione; un laboratorio torna al posto da cui si è partiti. */
    ritorno(d = this.qui || {}) {
        const p = this.prima,
            s = this.ammasso.stazione(
                d.lezione ? this.ammasso.lezione(d.lezione)?.stazione : LABORATORI[d.lab]?.stazione
            );
        return p && (d.lab || this.elenca(p)) ? p : s ? { galassia: s.galassia, stazione: s.id } : p || {};
    }
    /** Vero quando un luogo mostra l'elenco di tutto: nella versione leggera è anche la pagina senza altre indicazioni. */
    elenca(d) {
        return !!d.vista || (!this.scena && !d.galassia);
    }
    /** Vero quando la pagina lascia vedere la scena 3D: l'ammasso o la mappa di una galassia. */
    get mappa3D() {
        return this.scena && this.aperta && !!this.qui && !this.qui.lezione && !this.qui.lab && !this.qui.vista;
    }
    /** Mostra un luogo. Si può chiamare a ogni quadro: ridisegna quando cambia qualcosa. */
    mostra(richiesta = {}) {
        const d = this.dove(richiesta),
            l = d.lezione && this.ammasso.lezione(d.lezione),
            stato = JSON.stringify(l ? { lezione: d.lezione } : d);
        this.aperta = true;
        this.root.style?.setProperty?.('--libro-top', this.top() + 'px');
        this.lati.style?.setProperty?.('--libro-top', this.top() + 'px');
        const nuovo = this.stato !== stato,
            eraMappa = this.mappa3D;
        this.qui = d;
        if (!l && !d.lab) this.prima = d;
        if (l) {
            if (nuovo) {
                Object.assign(
                    this.lettore.labels,
                    this.elenca(this.prima || { galassia: 1 })
                        ? { close: 'Torna all’elenco', closeShort: 'Elenco' }
                        : { close: 'Torna alla stazione', closeShort: 'Stazione' }
                );
                this.spegni();
                this.root.hidden = this.lati.hidden = true;
                this.stato = stato;
            }
            this.lettore.show(l.id, d.sezione);
            return;
        }
        if (!nuovo) return;
        this.stato = stato;
        this.lettore.hide();
        this.spegni();
        if (this.mappa3D) {
            this.root.hidden = true;
            this.root.innerHTML = '';
            this.lati.hidden = false;
            this.lati.innerHTML =
                this.barra(d) +
                (d.galassia
                    ? html`
                          <aside
                              class="fr-pannello"
                              tabindex="-1"
                              style="--c:${this.ammasso.galassia(d.galassia).colore}"
                          >
                              ${this.pannello(d)}
                          </aside>
                      `
                    : '');
            this.mostraScheda();
            if (eraMappa) this.lati.querySelector('.fr-pannello')?.focus?.({ preventScroll: true });
            this.misura = null;
            return;
        }
        this.lati.hidden = true;
        this.lati.innerHTML = '';
        this.root.hidden = false;
        this.root.innerHTML = d.lab ? this.paginaLab(d.lab) : d.galassia ? this.carta(d) : this.indice();
        this.root.querySelector('.libro-pagina')?.focus({ preventScroll: true });
        this.mostraScheda();
        // Sul telefono il pannello sta sotto la mappa: chi sceglie una stazione lo vede arrivare.
        const p = d.stazione && this.root.querySelector('.fr-pannello');
        if (p && p.getBoundingClientRect?.().top > innerHeight * 0.4) p.scrollIntoView?.({ block: 'start' });
        if (d.lab) {
            const posto = this.root.querySelector('.fr-lab');
            this.lab = { chiudi() {} };
            const leggi = id => this.lettore.fetchText(this.ammasso.lezione(id).file);
            apriBanco(posto, d.lab, leggi).then(L => {
                if (this.stato === stato && posto.isConnected) this.lab = L;
                else L.chiudi();
            });
        }
    }
    /** Porta nella vista la scheda della galassia aperta, dove la barra è più lunga dello schermo. */
    mostraScheda() {
        const b = (this.mappa3D ? this.lati : this.root).querySelector('.fr-schede [aria-current]'),
            r = b?.parentElement;
        if (r) r.scrollLeft = b.offsetLeft - (r.clientWidth - b.offsetWidth) / 2;
    }
    /** Il nome del luogo aperto, per il titolo della finestra. */
    titolo() {
        const d = this.qui || {},
            A = this.ammasso;
        return d.lezione
            ? A.lezione(d.lezione).titolo
            : d.lab
              ? LABORATORI[d.lab].nome
              : d.stazione
                ? A.stazione(d.stazione).titolo
                : d.galassia
                  ? A.galassia(d.galassia).nome
                  : 'Frontiera';
    }
    /** Il riquadro dell'ammasso, lo stesso in ogni momento: sotto la barra, sopra il piede. */
    intero(w, h) {
        const y = this.top() + (w < 850 ? 62 : 80);
        return { x: 8, y, w: w - 16, h: Math.max(90, h - 42 - y) };
    }
    /** Il riquadro che la barra e il pannello lasciano libero alla scena, in pixel. */
    libero(w, h) {
        // Finché il foglio di stile non è arrivato barra e pannello non hanno un posto; dopo, si rimisura ogni tanto,
        // perché anche i caratteri arrivano quando vogliono.
        if (!this.vestita) return this.intero(w, h);
        const chiave = [
            w,
            h,
            this.stato,
            this.top(),
            document.documentElement?.style?.getPropertyValue?.('--gaia-scala-testo')
        ].join();
        if (this.misura?.chiave === chiave && this.misura.vale-- > 0) return this.misura.r;
        const m = q => this.lati.querySelector(q)?.getBoundingClientRect?.(),
            b = m('.fr-barra'),
            p = m('.fr-pannello'),
            y = Math.max(this.top(), b?.bottom || 0) + 6,
            laterale = p && p.width < w * 0.7,
            r = {
                x: 8,
                y,
                w: Math.max(120, (laterale ? p.left : w) - 16),
                h: Math.max(90, (p && !laterale ? p.top : h - 40) - y - 6)
            };
        this.misura = { chiave, r, vale: 30 };
        return r;
    }
    spegni() {
        this.lab?.chiudi();
        this.lab = null;
    }
    nascondi() {
        if (!this.aperta) return;
        this.aperta = false;
        this.stato = '';
        this.qui = this.prima = null;
        this.spegni();
        this.lettore.hide();
        this.root.hidden = this.lati.hidden = true;
        this.root.innerHTML = this.lati.innerHTML = '';
    }
    /** Nasconde lo strato mentre è aperto un menu della scena, e lo riporta com'era. */
    velo(si) {
        this.root.style.visibility =
            this.lati.style.visibility =
            this.lettore.root.style.visibility =
                si ? 'hidden' : '';
    }
    /** La lezione prima e quella dopo nella stessa stazione. */
    accanto(id) {
        const s = this.ammasso.stazione(this.ammasso.lezione(id)?.stazione),
            i = s ? s.lezioni.findIndex(l => l.id === id) : -1;
        if (i < 0 || s.lezioni.length < 2) return '';
        const voce = (l, dove) =>
            l
                ? html`
                      <a data-unit="${l.id}" href="#/frontiera?lezione=${l.id}">
                          <small>${dove} · ${PASSI_LEZIONE[l.passo - 1]}</small>
                          ${escapeHtml(l.titolo)}
                      </a>
                  `
                : '<span></span>';
        return html`
            <nav class="fr-accanto" aria-label="Le altre lezioni della stazione">
                ${voce(s.lezioni[i - 1], 'Lezione precedente')}${voce(s.lezioni[i + 1], 'Lezione seguente')}
            </nav>
        `;
    }
    letta(l) {
        return this.isRead(l.id || l, 'sintesi');
    }
    /** La barra sopra la mappa: come si risale, le altre galassie, l'elenco di tutto. */
    barra({ galassia = null }) {
        const A = this.ammasso,
            elenco =
                '<button type="button" class="fr-elenco" data-va="elenco"><span class="fr-lungo">Elenco e laboratori</span><span class="fr-corto">Elenco</span></button>';
        if (!galassia)
            return `<nav class="fr-barra fr-aperta" aria-label="Ammasso"><p><strong>L’ammasso</strong> <span>GAIA è la galassia da cui parti. Le altre cinque sono la frontiera: si studia a bordo delle stazioni.</span></p>${elenco}</nav>`;
        return html`
            <nav class="fr-barra" aria-label="Galassie">
                <button type="button" data-va="">◂ ${this.scena ? 'Ammasso' : 'Elenco e laboratori'}</button>
                <div class="fr-schede">
                    ${A.galassie
                        .map(
                            g => html`
                                <button
                                    type="button"
                                    class="fr-altro"
                                    data-va="galassia:${g.id}"
                                    style="--c:${g.colore}"
                                    ${g.id === galassia ? ' aria-current="page"' : ''}
                                >
                                    ${escapeHtml(g.nome)}
                                </button>
                            `
                        )
                        .join('')}
                </div>
                ${this.scena ? elenco : ''}
            </nav>
        `;
    }
    /** La galassia con i settori e le stazioni, oppure la stazione scelta con le sue quattro lezioni. */
    pannello({ galassia, stazione = null }) {
        const A = this.ammasso,
            g = A.galassia(galassia),
            s = stazione && A.stazione(stazione),
            laboratori = Object.entries(LABORATORI).filter(([, L]) => (s ? L.stazione === s.id : L.galassia === g.id)),
            lab = laboratori.length
                ? html`
                      <h3>${laboratori.length > 1 ? 'Laboratori' : 'Laboratorio'}</h3>
                      <ul class="fr-voci">
                          ${laboratori
                              .map(
                                  ([k, L]) => html`
                                      <li>
                                          <button type="button" data-va="lab:${k}">
                                              <strong>${escapeHtml(L.nome)}</strong>
                                              <span>${escapeHtml(L.testo)}</span>
                                          </button>
                                      </li>
                                  `
                              )
                              .join('')}
                      </ul>
                  `
                : '';
        if (s)
            return html`
                <p class="fr-sopra">
                    <button type="button" data-va="galassia:${g.id}">◂ ${escapeHtml(g.nome)}</button>
                </p>
                <p class="fr-settore">${escapeHtml(s.settore)}</p>
                <h2>${escapeHtml(s.titolo)}</h2>
                ${
                    s.lezioni.length
                        ? html`
                              <ol class="fr-voci fr-quattro">
                                  ${s.lezioni
                                      .map(
                                          l => html`
                                              <li>
                                                  <button
                                                      type="button"
                                                      data-va="lezione:${l.id}"
                                                      ${this.letta(l) ? ' class="letta"' : ''}
                                                  >
                                                      <small>
                                                          ${l.passo} ·
                                                          ${PASSI_LEZIONE[l.passo - 1]}${this.letta(l) ? ' · letta' : ''}
                                                      </small>
                                                      <strong>${escapeHtml(l.titolo)}</strong>
                                                  </button>
                                              </li>
                                          `
                                      )
                                      .join('')}
                              </ol>
                          `
                        : html`
                              <p class="fr-attesa">
                                  Stazione in allestimento. Le sue quattro lezioni, dall’intuizione alle applicazioni,
                                  si aprono quando la stazione entra in servizio.
                              </p>
                          `
                }${lab}${posto(s.lezioni.length ? 'luogo' : 'attesa', s.id)}
            `;
        const mie = A.stazioni.filter(x => x.galassia === g.id),
            pronte = mie.filter(x => x.lezioni.length),
            perSettore = (l, voce) =>
                g.settori
                    .map(t => {
                        const v = l.filter(x => x.settore === t.nome);
                        return v.length
                            ? `<h3>${escapeHtml(t.nome)}</h3><ul class="fr-stazioni">${v.map(voce).join('')}</ul>`
                            : '';
                    })
                    .join('');
        const attesa = mie.filter(x => !x.lezioni.length),
            arti = posto('galassia', g.id),
            pronta = x => html`
                <li>
                    <button type="button" data-va="stazione:${x.id}">
                        ${escapeHtml(x.titolo)}
                        <small>${contoLette(x.lezioni.filter(l => this.letta(l)).length)}</small>
                    </button>
                </li>
            `;
        return html`
            <p class="fr-settore">${escapeHtml(g.materia)}</p>
            <h2>${escapeHtml(g.nome)}</h2>
            <p>${escapeHtml(g.testo)}</p>
            ${
                pronte.length
                    ? html`
                          <p class="fr-conto">${contoStazioni(pronte.length, mie.length)}</p>
                          ${perSettore(pronte, pronta)}
                      `
                    : arti
            }${lab}${
                attesa.length
                    ? `<details class="fr-allestimento"${pronte.length ? '' : ' open'}><summary>In allestimento: ${attesa.length}</summary>${perSettore(
                          attesa,
                          x =>
                              `<li class="spenta"><button type="button" data-va="stazione:${x.id}">${escapeHtml(x.titolo)}</button></li>`
                      )}</details>`
                    : ''
            }
            ${pronte.length ? arti : ''}
            <p class="fr-origine">
                ${escapeHtml(g.figura[0].toUpperCase() + g.figura.slice(1))}. Il nome viene ${escapeHtml(g.origine)}.
            </p>
        `;
    }
    /** La mappa disegnata, per la versione leggera: le stelle della galassia e le sue stazioni, accese quando sono pronte. */
    carta(d) {
        const A = this.ammasso,
            g = A.galassia(d.galassia),
            M = mappa(g, { lato: 460, punti: 2600, corpo: 12 }),
            f = v => v.toFixed(1);
        const segni = M.stazioni
            .map(s => {
                const u = A.stazione(s.id),
                    [x, y] = s.xy,
                    scelta = s.id === d.stazione ? ' scelta' : '';
                return html`
                    <a
                        href="${indirizzo({ galassia: g.id, stazione: s.id })}"
                        class="${u.lezioni.length ? 'viva' : 'spenta'}${scelta}"
                        tabindex="-1"
                    >
                        <title>${escapeHtml(u.titolo)}</title>
                        <circle cx="${f(x)}" cy="${f(y)}" r="13" class="tocco" />
                        <circle cx="${f(x)}" cy="${f(y)}" r="${u.lezioni.length ? 6.5 : 4}" />
                        ${
                            u.lezioni.length
                                ? html`
                                      <path
                                          d="M${f(x)} ${f(y - 8)}v-5M${f(x + 8)} ${f(y)}h5M${f(x)} ${f(y + 8)}v5M${f(x - 8)} ${f(y)}h-5"
                                      />
                                  `
                                : ''
                        }
                    </a>
                `;
            })
            .join('');
        return html`
            <div class="libro-pagina fr-piena" tabindex="-1" aria-label="${escapeHtml(g.nome)}" style="--c:${g.colore}">
                ${this.barra(d)}
                <div class="fr-carta">
                    <figure>
                        <svg
                            viewBox="0 0 460 460"
                            role="img"
                            aria-label="Mappa di ${escapeHtml(g.nome)}, ${escapeHtml(g.figura)}: ${contoStazioni(A.pronte(g.id).length, M.stazioni.length)}"
                        >
                            <path class="stelle" d="${M.stelle.map(([x, y]) => `M${f(x)} ${f(y)}h.01`).join('')}" />
                            ${M.settori
                                .map(s =>
                                    s.riquadro
                                        ? html`
                                              <text
                                                  x="${f(s.riquadro.x + s.riquadro.w / 2)}"
                                                  y="${f(s.riquadro.y + s.riquadro.h * 0.74)}"
                                              >
                                                  ${escapeHtml(s.nome)}
                                              </text>
                                          `
                                        : ''
                                )
                                .join('')}${segni}
                        </svg>
                        <figcaption>Le stazioni accese hanno già le loro lezioni.</figcaption>
                    </figure>
                    <div class="fr-pannello">${this.pannello(d)}</div>
                </div>
            </div>
        `;
    }
    /** Il nome del posto a cui riporta la barra di un laboratorio. */
    nomeRitorno() {
        const r = this.ritorno(),
            s = r.stazione && this.ammasso.stazione(r.stazione);
        return s
            ? s.titolo
            : r.galassia
              ? this.ammasso.galassia(r.galassia).nome
              : r.vista || !this.scena
                ? 'Elenco'
                : 'Ammasso';
    }
    paginaLab(id) {
        const L = LABORATORI[id],
            altri = Object.entries(LABORATORI).filter(([k]) => k !== id);
        return html`
            <div class="libro-pagina fr-piena" tabindex="-1" aria-label="${escapeHtml(L.nome)}">
                <nav class="fr-barra" aria-label="Frontiera">
                    <button type="button" data-va="ritorno">◂ ${escapeHtml(this.nomeRitorno())}</button>
                    ${altri
                        .map(
                            ([k, x]) =>
                                `<button type="button" class="fr-altro" data-va="lab:${k}">${escapeHtml(x.nome)}</button>`
                        )
                        .join('')}
                </nav>
                <div class="fr-laboratorio">
                    <h1>${escapeHtml(L.nome)}</h1>
                    <p class="fr-dove">${escapeHtml(L.testo)}</p>
                    <div class="fr-lab" id="fr-lab"></div>
                </div>
            </div>
        `;
    }
    indice() {
        const A = this.ammasso,
            letta = l => this.isRead(l.id, 'sintesi');
        const stazioni = A.pronte().map(s => {
            const g = A.galassia(s.galassia);
            return html`
                <section class="fr-stazione" style="--c:${g.colore}">
                    <h3>${escapeHtml(s.titolo)}</h3>
                    <p>${escapeHtml(g.nome)} · ${escapeHtml(g.materia)}</p>
                    <ul class="fr-griglia">
                        ${s.lezioni
                            .map(
                                l => html`
                                    <li>
                                        <button type="button" data-va="lezione:${l.id}">
                                            <small>
                                                ${l.passo} · ${PASSI_LEZIONE[l.passo - 1]}${letta(l) ? ' · letta' : ''}
                                            </small>
                                            <strong>${escapeHtml(l.titolo)}</strong>
                                        </button>
                                    </li>
                                `
                            )
                            .join('')}
                    </ul>
                </section>
            `;
        });
        const laboratori = Object.entries(LABORATORI).map(([k, L]) => {
            const g = A.galassia(L.galassia);
            return html`
                <li>
                    <button type="button" data-va="lab:${k}" style="--c:${g.colore}">
                        <small>${escapeHtml(g.nome)} · ${escapeHtml(g.materia)}</small>
                        <strong>${escapeHtml(L.nome)}</strong>
                        <span>${escapeHtml(L.testo)}</span>
                    </button>
                </li>
            `;
        });
        return html`
            <div class="libro-pagina fr-piena" tabindex="-1" aria-label="La frontiera">
                <div class="fr-pagina">
                    <p>
                        <button type="button" data-va="${this.scena ? '' : 'esci'}">
                            ◂ ${escapeHtml(this.scena ? 'Ammasso' : this.uscita)}
                        </button>
                    </p>
                    <p class="libro-occhiello">Oltre la galassia di GAIA</p>
                    <h1>La frontiera</h1>
                    <p class="fr-dove">
                        Cinque galassie ignote, senza mondi cartografati. Le stazioni avanzate sono gli unici luoghi
                        abitati, e da lì si studia ciò che sta intorno: matematica universitaria, informatica, dati e
                        IA, calcolo quantistico, cybersecurity.
                    </p>
                    <h2>Le cinque galassie</h2>
                    <ul class="fr-galassie">
                        ${A.galassie
                            .map(
                                g => html`
                                    <li>
                                        <button type="button" data-va="galassia:${g.id}" style="--c:${g.colore}">
                                            ${miniatura(g)}
                                            <strong>${escapeHtml(g.nome)}</strong>
                                            <span>${escapeHtml(g.materia)}</span>
                                            <small>
                                                ${contoStazioni(A.pronte(g.id).length, A.stazioni.filter(x => x.galassia === g.id).length)}
                                            </small>
                                        </button>
                                    </li>
                                `
                            )
                            .join('')}
                    </ul>
                    <h2>Lezioni</h2>
                    <p class="fr-dove">
                        Ogni stazione ha quattro lezioni: l’intuizione, il formalismo, il metodo, le applicazioni.
                    </p>
                    ${stazioni.join('')}
                    <h2>Laboratori</h2>
                    <p class="fr-dove">
                        Si usano da soli oppure accompagnano le lezioni, sempre senza voto. Si cambia qualcosa, si
                        guarda che cosa succede e si cerca il perché.
                    </p>
                    <ul class="fr-griglia">
                        ${laboratori.join('')}
                    </ul>
                    ${posto('opere')}
                </div>
            </div>
        `;
    }
    click(e) {
        const b = e.target.closest?.('[data-va]');
        if (!b) return;
        e.preventDefault();
        const [tipo, id] = b.dataset.va.split(':');
        if (tipo === 'esci') this.esci();
        else if (tipo === 'ritorno') this.vai(this.ritorno());
        else if (tipo === 'elenco') this.vai({ vista: 'elenco' });
        else if (tipo === 'stazione') this.vai({ galassia: this.ammasso.stazione(id).galassia, stazione: id });
        else if (['lab', 'lezione', 'galassia'].includes(tipo)) this.vai({ [tipo]: id });
        else this.vai({});
    }
}
