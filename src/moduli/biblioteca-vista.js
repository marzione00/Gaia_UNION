/** The library of the teaching modules on screen (1.91.0): an HTML page over the 3D scene, as the book, with
 * three tabs. «Cerca» lists every module of every planet with a search and filters by discipline, area,
 * planet, family, kind, level, duration and state; «Percorsi» shows the thematic paths across the disciplines
 * (content/moduli/percorsi.json); «Avanzamento» shows the modules read by discipline and by planet, the modules
 * opened last and the exercises marked «da rivedere». A module opens in the reader of the modules
 * (src/moduli/vista.js); «Vai al luogo» lands on its planet and walks to its place in the zone. */
import { escapeHtml } from '../book/markdown.js';
import { html } from '../ui/html.js';
import {
    catalogueOf,
    DISCIPLINES,
    DURATIONS,
    pathProgress,
    planetsOf,
    progressOf,
    readPaths,
    searchModules,
    stateOf
} from './biblioteca.js';
import { FAMILIES, LEVELS, TYPES } from './moduli.js';

const STATES = { nuovo: 'Da leggere', iniziato: 'Iniziati', letto: 'Letti' };
const STEP = 40;
const it = n => Number(n).toLocaleString('it-IT');
const hours = min => (min < 60 ? `${min} minuti` : `circa ${String(Math.round(min / 6) / 10).replace('.', ',')} ore`);

export class ModuleLibrary {
    constructor({
        index,
        fetchJson,
        openModule,
        goTo = null,
        readCount = () => 0,
        log = () => ({ recenti: [], rivedere: [] }),
        onReview = () => {},
        onClose = () => {},
        onUnitPaths = null,
        top = () => 82
    }) {
        Object.assign(this, {
            index,
            fetchJson,
            openModule,
            goTo,
            readCount,
            log,
            onReview,
            onClose,
            onUnitPaths,
            top
        });
        this.list = catalogueOf(index);
        this.planets = planetsOf(index);
        this.byKey = new Map(this.list.map(e => [e.key, e]));
        this.tab = 'cerca';
        this.query = '';
        this.filters = {};
        this.limit = STEP;
        this.visible = false;
        this.subtitles = null;
        this.paths = null;
        this.pathError = '';
        this.root = Object.assign(document.createElement('div'), {
            className: 'libro moduli biblioteca',
            hidden: true
        });
        document.body?.append?.(this.root);
        this.root.addEventListener?.('click', e => this.click(e));
        this.root.addEventListener?.('input', e => this.input(e));
        this.root.addEventListener?.('change', e => this.input(e));
        this.root.addEventListener?.('submit', e => e.preventDefault());
        this.root.addEventListener?.('keydown', e => {
            if (e.key === 'Escape') {
                e.preventDefault();
                e.stopPropagation();
                this.onClose?.();
            }
        });
    }
    state(e) {
        return stateOf(e, this.readCount);
    }
    /** Shows the library on tab `tab` (or the last one), on the thematic path `path` when one is named (1.92.0).
     * Idempotent while it is shown. */
    show(tab = null, path = null) {
        if (tab && tab !== this.tab) {
            this.tab = tab;
            this.visible = false;
        }
        if (path) {
            this.pathShown = path;
            this.visible = false;
        }
        if (this.visible) return;
        this.visible = true;
        this.root.hidden = false;
        this.root.style?.setProperty?.('--libro-top', this.top() + 'px');
        this.render();
        // The subtitles of the modules for the search and the paths come with the first visit.
        if (!this.subtitles)
            this.fetchJson('content/moduli/ricerca.json')
                .then(j => {
                    this.subtitles = j?.sottotitoli || {};
                    if (this.visible && this.tab === 'cerca' && this.query) this.results();
                })
                .catch(() => {
                    this.subtitles = {};
                });
        if (!this.paths && !this.pathError)
            this.loadPaths().then(() => {
                if (this.visible && this.tab === 'percorsi') this.render();
            });
    }
    /** The thematic paths, loaded once for the library and for the page PERCORSI (1.92.0). */
    loadPaths() {
        if (this.paths || this.pathError) return Promise.resolve(this.paths);
        return (this.pathsLoading ||= this.fetchJson('content/moduli/percorsi.json')
            .then(j => (this.paths ||= readPaths(j, this.list)))
            .catch(e => {
                this.pathError = e.message;
                return null;
            }));
    }
    hide() {
        if (!this.visible) return;
        this.visible = false;
        this.root.hidden = true;
        this.root.innerHTML = '';
    }
    /** Shown again with the progress of now, after a module was read. */
    refresh() {
        if (this.visible) {
            this.visible = false;
            this.show();
        }
    }
    setVisible(on) {
        this.root.style.visibility = on ? '' : 'hidden';
    }
    render() {
        const read = this.list.filter(e => this.state(e) === 'letto').length;
        const tabs = [
            ['cerca', 'Cerca'],
            ['percorsi', 'Percorsi tematici'],
            ['avanzamento', 'Avanzamento']
        ]
            .map(
                ([k, v]) => html`
                    <button data-scheda="${k}" role="tab" aria-selected="${this.tab === k}">${v}</button>
                `
            )
            .join('');
        const body =
            this.tab === 'percorsi'
                ? this.pathsHtml()
                : this.tab === 'avanzamento'
                  ? this.progressHtml()
                  : this.searchHtml();
        this.root.innerHTML = html`
            <main class="libro-pagina" tabindex="-1" aria-label="Biblioteca dei moduli">
                <div class="libro-colonna">
                    <div class="libro-strumenti-mobile"><button data-azione="chiudi">Chiudi</button></div>
                    <header class="libro-testata">
                        <p class="libro-occhiello">Biblioteca dei moduli</p>
                        <h1>I moduli dei pianeti</h1>
                        <p class="libro-sottotitolo">
                            Tutti i moduli didattici della galassia in un unico luogo: cerca un argomento, segui un
                            percorso fra le discipline o riprendi da dove eri rimasto. Ogni modulo si apre qui, e «Vai
                            al luogo» porta nel punto del pianeta dove è ambientato.
                        </p>
                        <p class="libro-dati">
                            ${it(this.list.length)} moduli su ${this.planets.length} pianeti · letti ${it(read)}
                        </p>
                        ${this.coverageNote()}
                    </header>
                    <div class="biblioteca-schede" role="tablist" aria-label="Sezioni della biblioteca">${tabs}</div>
                    ${body}
                    <footer class="libro-piede"><button data-azione="chiudi">Chiudi la biblioteca</button></footer>
                </div>
            </main>
        `;
        if (this.tab === 'cerca') this.results();
        this.root.querySelector('.libro-pagina')?.focus?.({ preventScroll: true });
        // A path chosen on the page PERCORSI or in the search of the site comes into view.
        if (this.tab === 'percorsi' && this.pathShown && this.paths) {
            this.root.querySelector('#percorso-' + this.pathShown)?.scrollIntoView?.({ block: 'start' });
            this.pathShown = null;
        }
    }
    /** The disciplines with modules on few planets, named with their planets (1.109.0). */
    coverageNote() {
        const thin = [2, 3]
            .map(d => [d, this.planets.filter(P => P.discipline === d)])
            .filter(([, P]) => P.length > 0 && P.length <= 3);
        if (!thin.length) return '';
        return html`
            <p class="biblioteca-nota">
                Per ora
                ${thin.map(([d, P]) => `${DISCIPLINES[d].toLowerCase()} ha moduli ${P.length === 1 ? 'su un solo pianeta' : 'su ' + P.length + ' pianeti'}, ${P.map(p => '«' + escapeHtml(p.title) + '»').join(' e ')}`).join('; ')}.
            </p>
        `;
    }
    /** The search form: the query and the filters, with the results below. */
    searchHtml() {
        const f = this.filters,
            sel = (name, label, options, value) => html`
                <label class="biblioteca-campo">
                    <span>${label}</span>
                    <select data-filtro="${name}">
                        <option value="">Tutti</option>
                        ${options
                            .map(
                                ([v, t]) => html`
                                    <option
                                        value="${escapeHtml(String(v))}"
                                        ${String(value ?? '') === String(v) ? ' selected' : ''}
                                    >
                                        ${escapeHtml(t)}
                                    </option>
                                `
                            )
                            .join('')}
                    </select>
                </label>
            `;
        const present = new Set(this.list.map(e => e.discipline)),
            areas = [
                ...new Set(
                    this.list
                        .filter(e => !Number.isInteger(f.discipline) || e.discipline === f.discipline)
                        .map(e => e.area)
                )
            ].sort((a, b) => a.localeCompare(b, 'it'));
        const planets = this.planets
            .filter(
                P =>
                    (!Number.isInteger(f.discipline) || P.discipline === f.discipline) && (!f.area || P.area === f.area)
            )
            .map(P => [P.unit, `${P.indice + 1}. ${P.title}`]);
        const types = Object.entries(TYPES)
            .filter(([k]) => this.list.some(e => e.type === k))
            .map(([k, t]) => [k, t.name]);
        const chips = (name, options, value) => html`
            <div class="moduli-filtri" role="group" aria-label="${name}">
                ${options
                    .map(
                        ([v, t]) => html`
                            <button
                                data-chip="${name}"
                                data-valore="${v}"
                                aria-pressed="${String(value ?? '') === String(v)}"
                            >
                                ${escapeHtml(t)}
                            </button>
                        `
                    )
                    .join('')}
            </div>
        `;
        return html`
            <form class="biblioteca-cerca" role="search">
                <label class="biblioteca-campo biblioteca-testo">
                    <span>Cerca un argomento, un concetto o un luogo</span>
                    <input
                        type="search"
                        data-cerca
                        value="${escapeHtml(this.query)}"
                        placeholder="per esempio risonanza, probabilità, faro"
                        autocomplete="off"
                    />
                </label>
            </form>
            ${chips('discipline', [['', 'Tutte le discipline'], ...DISCIPLINES.map((d, i) => [i, d]).filter(([i]) => present.has(i))], f.discipline)}
            <div class="biblioteca-selezioni">
                ${sel(
                    'area',
                    'Area',
                    areas.map(a => [a, a]),
                    f.area
                )}${sel('unit', 'Pianeta', planets, f.unit)}${sel('family', 'Famiglia', Object.entries(FAMILIES), f.family)}${sel('type', 'Tipo', types, f.type)}
            </div>
            ${chips('level', [['', 'Tutti i livelli'], ...Object.entries(LEVELS)], f.level)}
            ${chips('duration', [['', 'Ogni durata'], ...Object.entries(DURATIONS).map(([k, d]) => [k, d.name])], f.duration)}
            ${chips('state', [['', 'Tutti'], ...Object.entries(STATES)], f.state)}
            <p class="biblioteca-conteggio" data-conteggio aria-live="polite"></p>
            <ul class="moduli-elenco" data-risultati></ul>
            <div class="biblioteca-altri" data-altri></div>
        `;
    }
    /** The card of a module in a list. */
    card(e, extra = '') {
        const st = this.state(e),
            n = e.sections.length,
            r = this.readCount(e);
        const state = st === 'letto' ? 'Letto ✓' : st === 'iniziato' ? `Sezioni lette: ${r} di ${n}` : 'Da leggere';
        const place = e.place?.type === 'base' ? 'Alla base delle stazioni' : 'Luogo: ' + (e.place?.name || '');
        const go =
            this.goTo && e.place
                ? html`
                      <button class="moduli-vai" data-vai="${e.key}">Vai al luogo</button>
                  `
                : '';
        return html`
            <li class="moduli-voce" data-stato="${st}">
                <button class="moduli-apri" data-modulo="${e.key}">
                    <span class="moduli-tipo">
                        ${escapeHtml(DISCIPLINES[e.discipline] || '')} · ${escapeHtml(e.typeName)} · ${LEVELS[e.level]}
                        · ${e.minutes} min
                    </span>
                    <span class="moduli-titolo">${escapeHtml(e.title)}</span>
                    <span class="moduli-luogo">
                        Unità «${escapeHtml(e.planet)}» · pianeta ${e.indice + 1} · ${escapeHtml(place)}
                    </span>
                    ${extra}
                    <span class="moduli-stato">${state}</span>
                </button>
                ${go}
            </li>
        `;
    }
    /** The results of the search, the first `limit` of them. */
    results() {
        const list = searchModules(this.list, this.query, this.filters, {
                subtitles: this.subtitles || {},
                state: e => this.state(e)
            }),
            ul = this.root.querySelector('[data-risultati]');
        if (!ul) return;
        const count = this.root.querySelector('[data-conteggio]'),
            more = this.root.querySelector('[data-altri]'),
            shown = list.slice(0, this.limit);
        count.textContent = list.length
            ? `${it(list.length)} ${list.length === 1 ? 'modulo' : 'moduli'}${list.length > shown.length ? `, i primi ${shown.length}` : ''}`
            : 'Nessun modulo corrisponde alla ricerca: prova con meno parole o con meno filtri.';
        ul.innerHTML = shown.map(e => this.card(e)).join('');
        more.innerHTML =
            list.length > shown.length
                ? html`
                      <button data-azione="altri">Mostra altri ${Math.min(STEP, list.length - shown.length)}</button>
                  `
                : '';
    }
    /** The thematic paths, each with its stages in order. */
    pathsHtml() {
        if (this.pathError)
            return html`
                <p class="biblioteca-nota">I percorsi non sono disponibili: ${escapeHtml(this.pathError)}</p>
            `;
        if (!this.paths) return '<p class="biblioteca-nota">Caricamento dei percorsi…</p>';
        const done = e => this.state(e) === 'letto';
        const path = p => {
            const g = pathProgress(p, done),
                tags = p.disciplines.map(d => DISCIPLINES[d]).join(' e ');
            const stages = p.stages
                .map(
                    (s, i) => html`
                        <li class="biblioteca-tappa" data-stato="${this.state(s.entry)}">
                            <button class="moduli-apri" data-modulo="${s.entry.key}">
                                <span class="moduli-tipo">
                                    Tappa ${i + 1} · ${escapeHtml(DISCIPLINES[s.entry.discipline])} ·
                                    ${escapeHtml(s.entry.planet)} · ${s.entry.minutes} min
                                </span>
                                <span class="moduli-titolo">${escapeHtml(s.entry.title)}</span>
                                <span class="moduli-luogo">${escapeHtml(s.why)}</span>
                                <span class="moduli-stato">
                                    ${done(s.entry) ? 'Letto ✓' : this.state(s.entry) === 'iniziato' ? 'Iniziato' : 'Da leggere'}
                                </span>
                            </button>
                        </li>
                    `
                )
                .join('');
            const action = g.next
                ? html`
                      <button class="biblioteca-azione" data-modulo="${g.next.entry.key}">
                          ${g.done ? 'Continua' : 'Comincia'}: ${escapeHtml(g.next.entry.title)}
                      </button>
                  `
                : '<p class="biblioteca-nota">Percorso completato ✓</p>';
            return html`
                <section class="biblioteca-percorso" id="percorso-${p.id}">
                    <h2>${escapeHtml(p.title)}</h2>
                    <p class="biblioteca-dati">
                        ${tags} · ${p.stages.length} tappe · ${hours(p.minutes)} · tappe lette: ${g.done} di ${g.total}
                    </p>
                    <div class="libro-barra-progresso"><span style="width:${Math.round(g.share * 100)}%"></span></div>
                    <p>${escapeHtml(p.about)}</p>
                    <p class="biblioteca-nota">Prima di cominciare: ${escapeHtml(p.needs)}</p>
                    ${action}
                    <ol class="moduli-elenco biblioteca-tappe">
                        ${stages}
                    </ol>
                </section>
            `;
        };
        const units = this.onUnitPaths
            ? ' <button class="biblioteca-collegamento" data-azione="unita">Percorsi delle unità</button>'
            : '';
        return html`
            <p class="biblioteca-nota">
                Ogni percorso attraversa più pianeti, quasi sempre di discipline diverse, in un ordine pensato per
                costruire un'idea un passo alla volta. Una tappa conta come letta quando tutte le sue sezioni sono state
                lette. Le unità di studio hanno i loro percorsi, per disciplina e fra le discipline, nella pagina
                PERCORSI.${units}
            </p>
            ${this.paths.map(path).join('')}
        `;
    }
    /** Progress by discipline and planet, the recent modules and the exercises to review. */
    progressHtml() {
        const G = progressOf(this.list, e => this.state(e)),
            L = this.log();
        const bar = (a, b, n) => html`
            <div class="libro-barra-progresso biblioteca-barra">
                <span style="width:${n ? Math.round((100 * a) / n) : 0}%"></span>
                <span class="biblioteca-iniziati" style="width:${n ? Math.round((100 * b) / n) : 0}%"></span>
            </div>
        `;
        const recent = L.recenti
            .map(k => this.byKey.get(k))
            .filter(Boolean)
            .slice(0, 6);
        const disciplines = G.disciplines
            .map(
                D => html`
                    <li>
                        <span class="moduli-titolo">${D.name}</span>
                        <span class="moduli-luogo">
                            ${it(D.read)} letti e ${it(D.started)} iniziati su ${it(D.total)}
                        </span>
                        ${bar(D.read, D.started, D.total)}
                    </li>
                `
            )
            .join('');
        const touched = G.planets.filter(P => P.read || P.started);
        const planets = touched
            .map(
                P => html`
                    <li>
                        <button class="moduli-apri" data-filtra-pianeta="${P.unit}">
                            <span class="moduli-tipo">${DISCIPLINES[P.discipline]} · pianeta ${P.indice + 1}</span>
                            <span class="moduli-titolo">${escapeHtml(P.title)}</span>
                            <span class="moduli-luogo">${P.read} letti e ${P.started} iniziati su ${P.total}</span>
                            ${bar(P.read, P.started, P.total)}
                        </button>
                    </li>
                `
            )
            .join('');
        const review = L.rivedere
            .map(x => {
                const [key, ex] = x.k.split('#'),
                    e = this.byKey.get(key);
                return e
                    ? html`
                          <li class="moduli-voce">
                              <button class="moduli-apri" data-modulo="${key}" data-sezione="${ex}">
                                  <span class="moduli-tipo">
                                      ${escapeHtml(DISCIPLINES[e.discipline])} · ${escapeHtml(e.planet)}
                                  </span>
                                  <span class="moduli-titolo">${escapeHtml(x.t || 'Esercizio')}</span>
                                  <span class="moduli-luogo">Nel modulo «${escapeHtml(e.title)}»</span>
                              </button>
                              <button class="moduli-vai" data-togli="${x.k}">Togli</button>
                          </li>
                      `
                    : '';
            })
            .join('');
        return html`
            <section class="biblioteca-sezione">
                <h2>Riprendi da qui</h2>
                ${
                    recent.length
                        ? html`
                              <ul class="moduli-elenco">
                                  ${recent.map(e => this.card(e)).join('')}
                              </ul>
                          `
                        : '<p class="biblioteca-nota">I moduli che apri compaiono qui, dal più recente.</p>'
                }
            </section>
            <section class="biblioteca-sezione">
                <h2>Per disciplina</h2>
                <ul class="moduli-elenco biblioteca-discipline">
                    ${disciplines}
                </ul>
                <p class="biblioteca-nota">
                    Un modulo conta come letto quando tutte le sue sezioni sono state lette, e come iniziato quando
                    almeno una lo è.
                </p>
            </section>
            <section class="biblioteca-sezione">
                <h2>Pianeti iniziati</h2>
                ${
                    planets
                        ? html`
                              <ul class="moduli-elenco">
                                  ${planets}
                              </ul>
                          `
                        : '<p class="biblioteca-nota">Nessun pianeta ancora iniziato.</p>'
                }
            </section>
            <section class="biblioteca-sezione">
                <h2>Esercizi da rivedere</h2>
                ${
                    review
                        ? html`
                              <ul class="moduli-elenco">
                                  ${review}
                              </ul>
                          `
                        : '<p class="biblioteca-nota">Durante la lettura, il pulsante «Da rivedere» sotto un esercizio lo aggiunge a questo elenco.</p>'
                }
            </section>
        `;
    }
    input(e) {
        const t = e.target;
        // The query answers each key (input); the lists answer once a choice is made (change). The change that the
        // search box fires when it loses the focus is ignored, so a click on a result is not lost under a new list.
        if (t.matches?.('[data-cerca]')) {
            if (e.type !== 'input' || t.value === this.query) return;
            this.query = t.value;
            this.limit = STEP;
            this.results();
            return;
        }
        if (t.matches?.('select[data-filtro]') && e.type === 'change') {
            const k = t.dataset.filtro;
            this.filters[k] = t.value || undefined;
            if (
                k === 'area' &&
                this.filters.unit &&
                !this.planets.some(P => P.unit === this.filters.unit && P.area === this.filters.area)
            )
                this.filters.unit = undefined;
            this.limit = STEP;
            this.visible = false;
            this.show();
            this.root.querySelector(`select[data-filtro="${k}"]`)?.focus?.();
        }
    }
    click(e) {
        const a = e.target.closest('button,a');
        if (!a || !this.root.contains(a)) return;
        if (a.dataset.azione === 'chiudi') {
            e.preventDefault();
            this.onClose?.();
            return;
        }
        if (a.dataset.azione === 'unita') {
            e.preventDefault();
            this.onUnitPaths?.();
            return;
        }
        if (a.dataset.scheda) {
            e.preventDefault();
            this.show(a.dataset.scheda);
            this.root.querySelector(`[data-scheda="${a.dataset.scheda}"]`)?.focus?.();
            return;
        }
        if (a.dataset.azione === 'altri') {
            e.preventDefault();
            this.limit += STEP;
            this.results();
            return;
        }
        if (a.dataset.chip) {
            e.preventDefault();
            const k = a.dataset.chip,
                v = a.dataset.valore;
            this.filters[k] = v === '' ? undefined : k === 'discipline' ? Number(v) : v;
            if (k === 'discipline') {
                this.filters.area = undefined;
                this.filters.unit = undefined;
            }
            this.limit = STEP;
            this.visible = false;
            this.show();
            this.root.querySelector(`[data-chip="${k}"][data-valore="${v}"]`)?.focus?.();
            return;
        }
        if (a.dataset.filtraPianeta) {
            e.preventDefault();
            this.filters = { unit: a.dataset.filtraPianeta };
            this.query = '';
            this.show('cerca');
            return;
        }
        if (a.dataset.togli) {
            e.preventDefault();
            const [key, ex] = a.dataset.togli.split('#');
            this.onReview(key, ex, '', false);
            this.refresh();
            return;
        }
        if (a.dataset.modulo) {
            e.preventDefault();
            this.hide();
            this.openModule(a.dataset.modulo, a.dataset.sezione || null);
            return;
        }
        if (a.dataset.vai) {
            e.preventDefault();
            const entry = this.byKey.get(a.dataset.vai);
            if (entry) {
                this.hide();
                this.goTo?.(entry);
            }
        }
    }
}
