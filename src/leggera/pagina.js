// La versione leggera di GAIA (2.7.0): le unità, i moduli, i capitoli, le prove, il ripasso e la pagina del docente in
// HTML, per chi manca di WebGL 2, ha una connessione lenta oppure usa un lettore di schermo. Il diario è lo stesso
// del sito 3D, quindi letture, prove e padronanza dei concetti si ritrovano da entrambe le parti.
import '../compat.js';
import { BookReader, loadMathJax } from '../book/reader.js';
import { escapeHtml as e } from '../book/markdown.js';
import { ModuleView, splitKey } from '../moduli/vista.js';
import { touchRecent, setReview } from '../moduli/biblioteca.js';
import { setSolved, solvedKey } from '../navigation/expeditions.js';
import { openStore } from '../store.js';
import { store as bankStore, knownScope } from '../quiz/banche.js';
import { compose, score, scopeLabel, defaultLength, SCORING } from '../quiz/simulazione.js';
import { aggiorna, deboli, conta, modelliDaRipassare, unitaDaRipassare, moduloPer, AMBITO_RIPASSO } from '../quiz/padronanza.js';
import { quesito, leggi, indirizzo, impronta, ambitoBreve } from './prova.js';
import { semi, foglioTesto, foglioSoluzioni } from './docente.js';
import { qrSvg } from './qr.js';

const main = document.querySelector('#contenuto'), annuncio = document.querySelector('#annuncio');
const json = async p => { const r = await fetch(p); if (!r.ok) throw Error('Risorsa mancante: ' + p); return r.json(); };
const testo = async p => { const r = await fetch(p); if (!r.ok) throw Error('Risorsa mancante: ' + p); return r.text(); };
const diario = openStore(), banche = bankStore(json), oggi = () => new Date().toISOString().slice(0, 10);
const NOMI = ['Matematica', 'Fisica', 'Chimica', 'Biologia'], num = v => String(v).replace('.', ',');
const base = location.href.replace(/leggera\.html.*$/, '').replace(/[?#].*$/, '');
let catalogo, capitoli, lettore = null, scaffale = null, indiceModuli = null, giro = 0;
const di = s => { annuncio.textContent = ''; setTimeout(() => { annuncio.textContent = s; }, 60); };
const titoloDi = u => catalogo.modules.find(m => m.id === u)?.title || u;

/** Compone le formule di un nodo; senza il compositore il testo resta leggibile in TeX. */
async function componi(nodo) { if (!/\$[^$]+\$/.test(nodo.textContent)) return; try { const M = await loadMathJax(); await M.typesetPromise([nodo]); } catch { /* resta il testo */ } }
function mostra(titolo, html) { document.title = titolo + ' · GAIA'; main.innerHTML = html; main.focus({ preventScroll: true }); scrollTo(0, 0); return componi(main); }
const segnaLetto = k => { if (!diario.data.read.includes(k)) { diario.data.read.push(k); diario.save(); } };
const alto = () => document.querySelector('.testa').offsetHeight;
async function moduli() { return indiceModuli ||= await json('content/moduli/index.json'); }

async function apriModuli(unit, id) {
    const index = await moduli();
    scaffale ||= new ModuleView({
        index, fetchText: testo, onClose: () => { if (location.hash.startsWith('#/moduli')) location.hash = '#/'; }, onChapter: u => { location.hash = '#/capitolo?unit=' + u; },
        onRead: (key, s) => segnaLetto('modulo:' + key + '#' + s), isRead: (key, s) => diario.data.read.includes('modulo:' + key + '#' + s),
        onSolved: (key, x, v) => { const p = splitKey(key); if (setSolved(diario.data, p.unit, p.id + '-' + x, v)) diario.save(); }, isSolved: (key, x) => { const p = splitKey(key); return diario.data.solved.includes(solvedKey(p.unit, p.id + '-' + x)); },
        onReview: (key, x, t, v) => { if (setReview(diario.data.moduli, key + '#' + x, t, v)) diario.save(); }, isReview: (key, x) => diario.data.moduli.rivedere.some(r => r.k === key + '#' + x),
        onOpen: key => { touchRecent(diario.data.moduli, key); diario.save(); const p = splitKey(key), h = `#/moduli?unit=${p.unit}&m=${p.id}`; if (location.hash !== h) history.replaceState(null, '', h); }, onLibrary: () => { location.hash = '#/'; }, top: alto
    });
    main.innerHTML = '';
    if (id) scaffale.openModule(unit + '/' + id); else scaffale.showList(unit);
    document.title = 'Moduli · ' + titoloDi(unit) + ' · GAIA';
}
function apriCapitolo(unit) {
    lettore ||= new BookReader({
        index: capitoli, fetchText: testo, onClose: () => { location.hash = '#/'; }, onUnit: u => { location.hash = '#/capitolo?unit=' + u; },
        onRead: (u, s) => segnaLetto('libro:' + u + '#' + s), isRead: (u, s) => diario.data.read.includes('libro:' + u + '#' + s),
        onSolved: (u, x, v) => { if (setSolved(diario.data, u, x, v)) diario.save(); }, isSolved: (u, x) => diario.data.solved.includes(solvedKey(u, x)),
        unitInfo: u => ({ title: titoloDi(u), area: '' }), top: alto, labels: { close: 'Elenco delle unità', closeShort: 'Unità' }
    });
    main.innerHTML = ''; lettore.show(unit); document.title = 'Capitolo · ' + titoloDi(unit) + ' · GAIA';
}

function unita() {
    const gruppi = NOMI.map((d, i) => {
        const l = catalogo.modules.filter(m => m.disciplineId === ['math', 'physics', 'chemistry', 'biology'][i]);
        return `<details><summary>${d} · ${l.length} unità</summary><ul class="unita">${l.map(m => `<li><strong>${e(m.title)}</strong><div class="azioni"><a href="#/moduli?unit=${m.id}" aria-label="Moduli: ${e(m.title)}">Moduli</a>${capitoli.some(c => c.unit === m.id) ? `<a href="#/capitolo?unit=${m.id}" aria-label="Capitolo: ${e(m.title)}">Capitolo del libro</a>` : ''}<a href="#/prova?ambito=${m.id}" aria-label="Prova: ${e(m.title)}">Prova di 20 quesiti</a></div></li>`).join('')}</ul></details>`;
    }).join('');
    const n = conta(diario.data.padronanza);
    return mostra('Unità', `<h1>Le unità di GAIA</h1><p>Lezioni, moduli e prove delle quattro discipline, senza grafica 3D. Letture ed esiti restano nel diario di questo browser, lo stesso del sito 3D.</p>
${n.debole ? `<p class="avviso">Hai ${n.debole} concetti da riprendere. <a href="#/ripasso">Apri il ripasso</a>.</p>` : ''}${gruppi}`);
}

/** Le caselle delle unità, una disciplina per riquadro; `prese` sono quelle già scelte. */
function caselle(registro, avanzati, prese = new Set()) {
    return NOMI.map(d => { const l = registro.banche.filter(b => b.discipline === d && (avanzati || b.livello !== 'avanzato')).sort((a, b) => a.planet - b.planet);
        return `<details${l.some(b => prese.has(b.unit)) ? ' open' : ''}><summary>${d} · ${l.length} unità</summary><div><label class="spunta"><input type="checkbox" data-tutte="${d}"${l.every(b => prese.has(b.unit)) ? ' checked' : ''}> Tutta la disciplina</label><div class="griglia">${l.map(b => `<label><input type="checkbox" name="unita" data-d="${d}" value="${b.unit}"${prese.has(b.unit) ? ' checked' : ''}><span>${e(titoloDi(b.unit))}</span></label>`).join('')}</div></div></details>`; }).join('');
}
function collegaCaselle(form) {
    form.addEventListener('change', ev => {
        const t = ev.target;
        if (t.dataset.tutte) form.querySelectorAll(`[data-d="${t.dataset.tutte}"]`).forEach(x => { x.checked = t.checked; });
        else if (t.name === 'unita') form.querySelector(`[data-tutte="${t.dataset.d}"]`).checked = [...form.querySelectorAll(`[data-d="${t.dataset.d}"]`)].every(x => x.checked);
    });
}
const scelte = form => [...form.querySelectorAll('[name=unita]:checked')].map(x => x.value);

async function scegliProva() {
    const reg = await banche.register();
    await mostra('Prova', `<h1>Scegli la prova</h1><form><p>Prendi una disciplina intera oppure alcune unità.</p>${caselle(reg, true)}
<div class="riga"><label>Quesiti<input type="number" name="quesiti" min="1" max="100" value="20" required></label><label class="spunta"><input type="checkbox" name="avanzati"> Includi gli argomenti avanzati</label></div><button>Comincia</button></form>`);
    const f = main.querySelector('form'); collegaCaselle(f);
    f.addEventListener('submit', ev => { ev.preventDefault(); const a = ambitoBreve(reg, scelte(f), true); if (!a) { di('Prendi almeno una unità.'); return; } location.hash = `#/prova?ambito=${a}&seme=${Math.floor(Math.random() * 1e6)}&quesiti=${f.quesiti.value}${f.avanzati.checked ? '&avanzati=1' : ''}`; });
}

/** Una prova: i quesiti uno sotto l'altro, la consegna, poi la correzione sugli stessi quesiti. */
async function svolgi(sim, { nome, nota = '', chiave, registra = true }) {
    const memoria = 'gaia.leggera.' + chiave; let risposte = {};
    try { risposte = JSON.parse(sessionStorage.getItem(memoria) || '{}'); } catch { /* si ricomincia */ }
    const qs = sim.questions;
    await mostra('Prova', `<h1>Prova: ${e(nome)}</h1>${nota}<p>${qs.length} quesiti. Un punto per ogni risposta esatta, zero per le omesse, ${num(SCORING.errata).replace('-', '−')} per le errate. Nessun limite di tempo.</p><form>${qs.map((q, i) => quesito(q, i, { data: risposte[q.id] })).join('')}<p id="conto" class="tenue"></p><button>Consegna</button></form>`);
    const f = main.querySelector('form'), conto = () => { f.querySelector('#conto').textContent = `Risposte date: ${qs.filter(q => risposte[q.id]).length} su ${qs.length}.`; };
    conto();
    f.addEventListener('change', ev => { const i = Number(ev.target.name.slice(1)); risposte[qs[i].id] = ev.target.value; try { sessionStorage.setItem(memoria, JSON.stringify(risposte)); } catch { /* restano in pagina */ } conto(); });
    f.addEventListener('submit', async ev => {
        ev.preventDefault();
        const r = score(qs, risposte), index = await moduli().catch(() => null);
        if (registra) {
            aggiorna(diario.data.padronanza, qs, risposte, oggi());
            diario.data.simulazioni = [...diario.data.simulazioni, { scope: sim.scope, centesimi: r.centesimi, total: r.total, correct: r.correct, wrong: r.wrong, unanswered: r.unanswered, seed: sim.seed, at: oggi() }].slice(-60);
            diario.save();
        }
        try { sessionStorage.removeItem(memoria); } catch { /* niente da togliere */ }
        const via = (u, c) => { const m = moduloPer(index, u, c); return m ? { titolo: m.titolo, href: `#/moduli?unit=${m.key.replace('/', '&m=')}` } : null; };
        const da = r.concetti.filter(c => c.correct < c.total);
        await mostra('Esito', `<h1>Esito: ${e(nome)}</h1><p class="voto ${r.centesimi >= 60 ? 'ok' : 'no'}">${num(r.centesimi)}<span class="tenue" style="font-size:20px"> su 100</span></p><p>Esatte ${r.correct}, errate ${r.wrong}, omesse ${r.unanswered}.</p>
${da.length ? `<h2>Concetti da riprendere</h2><ul>${da.slice(0, 10).map(c => { const v = via(c.unita, c.concetto); return `<li>${e(c.concetto)}, ${c.correct} su ${c.total}${v ? `: <a href="${v.href}">${e(v.titolo)}</a>` : ''}</li>`; }).join('')}</ul>` : '<p>Nessun concetto lasciato indietro.</p>'}
<p class="niente-stampa"><a class="bottone" href="#/ripasso">Ripasso</a> <button type="button" class="secondario" id="stampa">Stampa la correzione</button></p><h2>Correzione</h2>${qs.map((q, i) => quesito(q, i, { data: risposte[q.id], corretto: true, studia: via(q.unita, q.concetti[0]) })).join('')}`);
        main.querySelector('#stampa').onclick = () => print();
        di(`Valutazione ${num(r.centesimi)} su 100.`);
    });
}
async function prova(q) {
    const p = leggi(q); if (!p) return scegliProva();
    const reg = await banche.register(), ambito = p.ambito.toLowerCase() === p.ambito || knownScope(reg, p.ambito) ? p.ambito : p.ambito.toLowerCase();
    if (!knownScope(reg, ambito)) return mostra('Prova', `<h1>Prova sconosciuta</h1><p>Il collegamento nomina un'unità che manca dal sito. <a href="#/prova">Scegli una prova</a>.</p>`);
    if (p.seme === null) { location.replace(`#/prova?ambito=${ambito}&seme=${Math.floor(Math.random() * 1e6)}&quesiti=${p.quesiti || (ambito.includes(',') || !/-/.test(ambito) ? 40 : 20)}`); return; }
    const l = await banche.need(ambito, p.avanzati), sim = compose(l, { scope: ambito, seed: p.seme, length: p.quesiti || defaultLength(l, ambito, p.avanzati), avanzati: p.avanzati });
    const cambiata = p.impronta && p.impronta !== impronta(reg, ambito, p.avanzati);
    const nome = /-/.test(ambito) && !ambito.includes(',') ? titoloDi(ambito) : scopeLabel(ambito, true);
    return svolgi(sim, { nome, chiave: location.hash, nota: cambiata ? '<p class="avviso">Le banche dei quesiti sono cambiate dopo la creazione di questo collegamento: i quesiti possono essere diversi da quelli stampati dal docente.</p>' : '' });
}

async function ripasso(q) {
    const p = diario.data.padronanza, n = conta(p), d = deboli(p);
    if (q.get('via') && unitaDaRipassare(p).length) {
        const us = unitaDaRipassare(p), l = await banche.need(us.join(','), true), quali = modelliDaRipassare(p, l);
        if (quali.length) return svolgi(compose(l, { scope: AMBITO_RIPASSO, seed: Math.floor(Date.now() / 1000) % 1e6, modelli: quali }), { nome: 'ripasso degli errori', chiave: 'ripasso', nota: '<p>Sono i quesiti che hai sbagliato e i concetti deboli, con numeri nuovi.</p>' });
    }
    const index = d.length ? await moduli().catch(() => null) : null;
    return mostra('Ripasso', `<h1>Ripasso</h1>${n.debole + n.avviato + n.saldo ? `<p>Concetti da riprendere: ${n.debole}. Avviati: ${n.avviato}. Acquisiti: ${n.saldo}. Contano gli ultimi sei esiti di ciascuno.</p>` : '<p>Il ripasso nasce dalle prove consegnate: comincia da <a href="#/prova">una prova</a>.</p>'}
${unitaDaRipassare(p).length ? '<p><a class="bottone" href="#/ripasso?via=1">Prova sugli errori passati</a></p>' : ''}${d.length ? `<ul class="unita" style="padding:0">${d.slice(0, 40).map(c => { const m = moduloPer(index, c.unita, c.concetto); return `<li><strong>${e(c.concetto)}</strong><div class="azioni"><span class="tenue">${e(titoloDi(c.unita))}, ${Math.round(c.quota * c.esiti)} su ${c.esiti}</span>${m ? `<a href="#/moduli?unit=${m.key.replace('/', '&m=')}">${e(m.titolo)}</a>` : ''}</div></li>`; }).join('')}</ul>` : ''}`);
}

async function docente() {
    const reg = await banche.register();
    await mostra('Prova per la classe', `<div class="niente-stampa"><h1>Prova per la classe</h1><p>Scegli le unità: ottieni un collegamento e un codice QR che danno a tutti gli stessi quesiti, e i fogli da stampare con le soluzioni a parte. Il voto resta sul dispositivo di ciascuno studente.</p><form>
<div class="riga"><label>Titolo<input type="text" name="titolo" maxlength="80" value="Verifica"></label><label>Quesiti<input type="number" name="quesiti" min="1" max="60" value="20" required></label><label>Versioni<select name="versioni"><option>1</option><option>2</option><option>3</option><option>4</option></select></label><label>Seme<input type="number" name="seme" min="0" max="999999" value="${Math.floor(Math.random() * 1e6)}" required></label><label class="spunta"><input type="checkbox" name="avanzati"> Argomenti avanzati</label></div>
${caselle(reg, true)}<button>Prepara la prova</button></form><p class="tenue">Chi conosce il collegamento può rifare la prova e leggerne le soluzioni: per una verifica con voto usa i fogli stampati e un seme tenuto per te.</p></div><div id="fogli"></div>`);
    const f = main.querySelector('form'), out = main.querySelector('#fogli'); collegaCaselle(f);
    f.addEventListener('submit', async ev => {
        ev.preventDefault();
        const avanzati = f.avanzati.checked, ambito = ambitoBreve(reg, scelte(f), true);
        if (!ambito) { di('Prendi almeno una unità.'); out.innerHTML = '<p class="avviso">Prendi almeno una unità.</p>'; return; }
        if (scelte(f).length > 60 && ambito.includes(',')) { out.innerHTML = '<p class="avviso">Un collegamento porta al più sessanta unità: prendi una disciplina intera oppure meno unità.</p>'; return; }
        const l = await banche.need(ambito, avanzati), n = Number(f.quesiti.value), titolo = f.titolo.value.trim() || 'Verifica', v = impronta(reg, ambito, avanzati);
        const versioni = semi(Number(f.seme.value), Number(f.versioni.value)).map(x => { const p = { ambito, seme: x.seme, quesiti: n, avanzati, impronta: v }; return { ...x, link: indirizzo(base, p), console: indirizzo(base, p, 'console'), prova: compose(l, { scope: ambito, seed: x.seme, length: n, avanzati }) }; });
        const sola = versioni.length === 1;
        out.innerHTML = `<div class="niente-stampa"><h2>Collegamenti</h2>${versioni.map((x, i) => `<div class="riga">${qrSvg(x.link, 'Codice QR della prova, versione ' + x.lettera)}<div style="flex:1 1 280px"><h3>${sola ? 'Prova' : 'Versione ' + x.lettera}</h3><p class="link"><a href="${e(x.link)}">${e(x.link)}</a></p><p><button type="button" data-copia="${i}">Copia il collegamento</button> <a href="${e(x.console)}">Aprila nella console 3D</a></p></div></div>`).join('')}
<h2>Fogli</h2><p><button type="button" id="st">Stampa i testi</button> <button type="button" id="ss">Stampa le soluzioni</button></p></div>${versioni.map(x => foglioTesto({ titolo, versione: x, sola, prova: x.prova, link: x.link })).join('')}${foglioSoluzioni({ titolo, versioni })}`;
        const pronto = componi(out);
        out.querySelectorAll('[data-copia]').forEach(b => { b.onclick = async () => { try { await navigator.clipboard.writeText(versioni[b.dataset.copia].link); di('Collegamento copiato.'); b.textContent = 'Copiato'; } catch { di('Copia non riuscita: seleziona il collegamento.'); } }; });
        const stampa = c => async () => { await pronto; document.body.classList.remove('solo-testi', 'solo-soluzioni'); document.body.classList.add(c); print(); };
        out.querySelector('#st').onclick = stampa('solo-testi'); out.querySelector('#ss').onclick = stampa('solo-soluzioni');
        di(`Prova pronta: ${versioni.length === 1 ? 'una versione' : versioni.length + ' versioni'} da ${n} quesiti.`);
        out.querySelector('h2').scrollIntoView();
    });
}

async function vai() {
    const io = ++giro, [via, query = ''] = (location.hash.replace(/^#\/?/, '') || '').split('?'), q = new URLSearchParams(query);
    if (via === 'contenuto') { main.focus(); return; }
    document.body.classList.toggle('pagina', !['moduli', 'capitolo'].includes(via)); lettore?.hide(); if (via !== 'moduli' && scaffale?.open) scaffale.close(); if (io !== giro) return;
    document.body.classList.remove('solo-testi', 'solo-soluzioni');
    document.querySelectorAll('nav a').forEach(a => { if (a.getAttribute('href') === '#/' + (via === 'moduli' || via === 'capitolo' ? '' : via)) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    const unit = catalogo.modules.some(m => m.id === q.get('unit')) ? q.get('unit') : null;
    try {
        if (via === 'moduli' && unit) { const id = /^m\d\d$/.test(q.get('m') || '') ? q.get('m') : null; await apriModuli(unit, id); }
        else if (via === 'capitolo' && unit) apriCapitolo(unit);
        else if (via === 'prova') await prova(q);
        else if (via === 'ripasso') await ripasso(q);
        else if (via === 'docente') await docente();
        else await unita();
    } catch (err) { await mostra('Errore', `<h1>Pagina non disponibile</h1><p>${e(err.message)}</p><p><button type="button" onclick="location.reload()">Ricarica</button></p>`); }
}
try {
    [catalogo, capitoli] = await Promise.all([json('content/catalogue.json'), json('content/libro/index.json').then(x => x.capitoli)]);
    addEventListener('hashchange', vai); await vai();
    globalThis.GAIA_LEGGERA = { diario, compose };
} catch (err) { main.innerHTML = `<h1>GAIA non si è caricata</h1><p>${e(err.message)}</p>`; }
