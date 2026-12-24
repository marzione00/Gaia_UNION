// La versione leggera di GAIA (2.7.0): le unità, i moduli, i capitoli, le prove, il ripasso e la pagina del docente in
// HTML, per chi manca di WebGL 2, ha una connessione lenta oppure usa un lettore di schermo. Il diario è lo stesso
// del sito 3D, quindi letture, prove e padronanza dei concetti si ritrovano da entrambe le parti.
import '../compat.js';
import { escapeHtml as e } from '../book/markdown.js';
import { BookReader, loadMathJax } from '../book/reader.js';
import { creaAmmasso, indirizzo as indirizzoFrontiera, leggiIndirizzo } from '../frontiera/ammasso.js';
import { avviso, cambiaLingua, parola } from '../lingua.js';
import { setReview, touchRecent } from '../moduli/biblioteca.js';
import { ModuleView, splitKey } from '../moduli/vista.js';
import { setSolved, solvedKey } from '../navigation/expeditions.js';
import { entriesFor, knownScope, store as bankStore } from '../quiz/banche.js';
import {
    aggiorna,
    AMBITO_RIPASSO,
    conta,
    deboli,
    modelliDaRipassare,
    moduloPer,
    nomeConcetto,
    registraNomi,
    unitaDaRipassare
} from '../quiz/padronanza.js';
import { compose, defaultLength, scopeLabel, score, SCORING } from '../quiz/simulazione.js';
import { openStore } from '../store.js';
import { html } from '../ui/html.js';
import { foglioSoluzioni, foglioTesto, semi } from './docente.js';
import { ambitoBreve, impronta, indirizzo, leggi, MASSIMO_UNITA, quesito } from './prova.js';
import { qrSvg } from './qr.js';

const main = document.querySelector('#contenuto'),
    annuncio = document.querySelector('#annuncio');
const json = async p => {
    const r = await fetch(p);
    if (!r.ok) throw Error('Risorsa mancante: ' + p);
    return r.json();
};
const testo = async p => {
    const r = await fetch(p);
    if (!r.ok) throw Error('Risorsa mancante: ' + p);
    return r.text();
};
const diario = openStore(),
    banche = bankStore(json),
    oggi = () => new Date().toISOString().slice(0, 10);
const DISCIPLINE = [
    ['math-', 'Matematica'],
    ['physics-', 'Fisica'],
    ['chemistry-', 'Chimica'],
    ['biology-', 'Biologia']
];
const num = v => String(v).replace('.', ',').replace('-', '−'),
    aCaso = () => Math.floor(Math.random() * 1e6);
const base = location.href.replace(/[?#].*$/, '').replace(/leggera(\.html)?$/, '');
let catalogo,
    capitoli,
    lettore = null,
    scaffale = null,
    indiceModuli = null,
    giro = 0,
    composizione = Promise.resolve();
const di = s => {
    annuncio.textContent = '';
    setTimeout(() => {
        annuncio.textContent = s;
    }, 60);
};
const titoloDi = u => catalogo.modules.find(m => m.id === u)?.title || u;
const viaModulo = (indice, u, c) => {
    const m = moduloPer(indice, u, c);
    return m ? { titolo: m.titolo, href: `#/moduli?unit=${m.key.replace('/', '&m=')}` } : null;
};

/** Una formula più larga della sua riga, sul telefono, scorre da sola di lato invece di uscire dallo schermo. */
function formuleLarghe(nodo) {
    for (const c of nodo.querySelectorAll('mjx-container')) {
        const riga = c.closest('p,span,li,td') || nodo;
        if (
            (c.getBoundingClientRect().width > riga.clientWidth && riga.clientWidth) ||
            c.getBoundingClientRect().right > innerWidth
        )
            c.classList.add('larga');
    }
}
/** Compone le formule di un nodo, un nodo alla volta; senza il compositore il testo resta leggibile in TeX. */
function componi(nodo) {
    if (!/\$[^$]+\$/.test(nodo.textContent)) return Promise.resolve();
    return (composizione = composizione
        .then(async () => {
            if (!nodo.isConnected) return;
            await (await loadMathJax()).typesetPromise([nodo]);
            formuleLarghe(nodo);
        })
        .catch(err => console.warn('GAIA leggera:', err.message)));
}
/** Scrive una pagina. Le formule si compongono dopo, così i pulsanti rispondono subito. */
function mostra(titolo, html) {
    document.title = titolo + ' · GAIA';
    main.innerHTML = html;
    main.focus({ preventScroll: true });
    scrollTo(0, 0);
    const corpo = document.createElement('div');
    corpo.append(...main.childNodes);
    main.append(corpo);
    componi(corpo);
}
const segnaLetto = k => {
    if (!diario.data.read.includes(k)) {
        diario.data.read.push(k);
        diario.save();
    }
};
const alto = () => document.querySelector('.testa').offsetHeight;
async function moduli() {
    return (indiceModuli ||= registraNomi(await json('content/moduli/index.json')));
}
/** Le banche di un ambito, tutte: con una di meno lo stesso seme darebbe altri quesiti. */
async function carica(ambito, avanzati) {
    const l = await banche.need(ambito, avanzati),
        n = banche.manca(ambito, avanzati).length;
    if (n)
        throw Error(
            n === 1
                ? 'Una banca dei quesiti è irraggiungibile: controlla la connessione.'
                : `${n} banche dei quesiti sono irraggiungibili: controlla la connessione.`
        );
    return l;
}
/** Una voce nella cronologia, così il tasto Indietro ripercorre le pagine aperte dentro il lettore. */
const segna = h => {
    if (location.hash !== h) history.pushState(null, '', h);
};

async function apriModuli(unit, id, vivo) {
    const index = await moduli();
    if (!vivo()) return;
    scaffale ||= new ModuleView({
        index,
        fetchText: testo,
        onClose: () => {
            if (location.hash.startsWith('#/moduli')) location.hash = '#/';
        },
        onChapter: (u, s) => {
            location.hash = '#/capitolo?unit=' + u + (s ? '&s=' + s : '');
        },
        onRead: (key, s) => segnaLetto('modulo:' + key + '#' + s),
        isRead: (key, s) => diario.data.read.includes('modulo:' + key + '#' + s),
        onSolved: (key, x, v) => {
            const p = splitKey(key);
            if (setSolved(diario.data, p.unit, p.id + '-' + x, v)) diario.save();
        },
        isSolved: (key, x) => {
            const p = splitKey(key);
            return diario.data.solved.includes(solvedKey(p.unit, p.id + '-' + x));
        },
        onReview: (key, x, t, v) => {
            if (setReview(diario.data.moduli, key + '#' + x, t, v)) diario.save();
        },
        isReview: (key, x) => diario.data.moduli.rivedere.some(r => r.k === key + '#' + x),
        onOpen: key => {
            touchRecent(diario.data.moduli, key);
            diario.save();
            const p = splitKey(key);
            segna(`#/moduli?unit=${p.unit}&m=${p.id}`);
            titola(p.unit, p.id);
        },
        onList: u => {
            segna('#/moduli?unit=' + u);
            titola(u);
        },
        onLibrary: () => {
            location.hash = '#/';
        },
        top: alto,
        labels: { chiudi: 'Torna alle unità', chiudiBreve: 'Unità', biblioteca: null }
    });
    main.innerHTML = '';
    if (id && scaffale.entry(unit + '/' + id)) {
        scaffale.openModule(unit + '/' + id);
        return;
    }
    // Un modulo sconosciuto porta all'elenco, senza lasciare nella cronologia l'indirizzo sbagliato.
    if (id) history.replaceState(null, '', '#/moduli?unit=' + unit);
    scaffale.showList(unit);
}
const titola = (u, id) => {
    document.title = (id ? scaffale?.entry(u + '/' + id)?.titolo || 'Modulo' : 'Moduli · ' + titoloDi(u)) + ' · GAIA';
};
function apriCapitolo(unit, sezione) {
    lettore ||= new BookReader({
        index: capitoli,
        fetchText: testo,
        onClose: () => {
            location.hash = '#/';
        },
        onUnit: (u, s) => {
            location.hash = '#/capitolo?unit=' + u + (s ? '&s=' + s : '');
        },
        onRead: (u, s) => segnaLetto('libro:' + u + '#' + s),
        isRead: (u, s) => diario.data.read.includes('libro:' + u + '#' + s),
        onSolved: (u, x, v) => {
            if (setSolved(diario.data, u, x, v)) diario.save();
        },
        isSolved: (u, x) => diario.data.solved.includes(solvedKey(u, x)),
        unitInfo: u => ({ title: titoloDi(u), area: '' }),
        top: alto,
        labels: { close: 'Elenco delle unità', closeShort: 'Unità' }
    });
    main.innerHTML = '';
    lettore.show(unit, sezione);
    document.title = 'Capitolo · ' + titoloDi(unit) + ' · GAIA';
}

/** La frontiera (3.2.0): la stessa pagina del sito 3D, sotto l'intestazione della versione leggera. */
let frontiera = null;
async function apriFrontiera(dove, vivo) {
    if (!frontiera) {
        const [{ Frontiera }, registro] = await Promise.all([
            import('../frontiera/pagina.js'),
            json('content/frontiera/index.json')
        ]);
        if (!vivo()) return;
        frontiera ||= new Frontiera({
            ammasso: creaAmmasso(registro, catalogo.modules),
            fetchText: testo,
            vai: d => {
                location.hash = indirizzoFrontiera(d);
            },
            esci: () => {
                location.hash = '#/';
            },
            unita: (u, s) => {
                location.hash = '#/capitolo?unit=' + u + (s ? '&s=' + s : '');
            },
            uscita: 'Elenco delle unità',
            top: alto,
            livello: () => diario.data.preferences.lettura,
            onLivello: l => {
                diario.data.preferences.lettura = l;
                diario.save();
            },
            onRead: (l, s) => segnaLetto('frontiera:' + l + '#' + s),
            isRead: (l, s) => diario.data.read.includes('frontiera:' + l + '#' + s),
            onSolved: (l, x, v) => {
                if (setSolved(diario.data, l, x, v)) diario.save();
            },
            isSolved: (l, x) => diario.data.solved.includes(solvedKey(l, x))
        });
    }
    main.innerHTML = '';
    frontiera.mostra(dove);
    document.title = frontiera.titolo() + ' · GAIA';
}

function unita() {
    const gruppi = DISCIPLINE.map(([codice, nome]) => {
        const l = catalogo.modules.filter(m => m.id.startsWith(codice));
        return html`
            <details>
                <summary>${parola(nome)} · ${l.length} unità</summary>
                <ul class="unita">
                    ${l
                        .map(
                            m => html`
                                <li>
                                    <strong>${e(m.title)}</strong>
                                    <div class="azioni">
                                        <a href="#/moduli?unit=${m.id}" aria-label="Moduli: ${e(m.title)}">Moduli</a>
                                        ${
                                            capitoli.some(c => c.unit === m.id)
                                                ? html`
                                                      <a
                                                          href="#/capitolo?unit=${m.id}"
                                                          aria-label="Capitolo del libro: ${e(m.title)}"
                                                      >
                                                          Capitolo del libro
                                                      </a>
                                                  `
                                                : ''
                                        }
                                        <a
                                            href="#/prova?ambito=${m.id}"
                                            aria-label="Prova di 20 quesiti: ${e(m.title)}"
                                        >
                                            Prova di 20 quesiti
                                        </a>
                                    </div>
                                </li>
                            `
                        )
                        .join('')}
                </ul>
            </details>
        `;
    }).join('');
    const n = conta(diario.data.padronanza).debole;
    mostra(
        'Unità',
        html`
            <h1>Le unità di GAIA</h1>
            <p>
                Lezioni, moduli e prove delle quattro discipline, senza grafica 3D. Letture ed esiti restano nel diario
                di questo browser, lo stesso del sito 3D.
            </p>
            ${
                n
                    ? html`
                          <p class="avviso">
                              Hai ${n === 1 ? 'un concetto' : n + ' concetti'} da riprendere.
                              <a href="#/ripasso">Apri il ripasso</a>
                              .
                          </p>
                      `
                    : ''
            }${diario.persistent ? '' : '<p class="avviso">Questo browser nega la memoria al sito: letture ed esiti si perdono alla chiusura della pagina.</p>'}${gruppi}
        `
    );
}

/** Le caselle delle unità, una disciplina per riquadro. Quelle avanzate portano il loro livello scritto accanto. */
function caselle(registro) {
    return DISCIPLINE.map(([, d]) => {
        const l = registro.banche.filter(b => b.discipline === d).sort((a, b) => a.planet - b.planet);
        return `<details><summary>${parola(d)} · ${l.length} unità</summary><div><label class="spunta"><input type="checkbox" data-tutte="${d}"> Tutta la disciplina</label><div class="griglia">${l
            .map(
                b => html`
                    <label>
                        <input
                            type="checkbox"
                            name="unita"
                            data-d="${d}"
                            ${b.livello === 'avanzato' ? ' data-avanzata' : ''}
                            value="${b.unit}"
                        />
                        <span>
                            ${e(titoloDi(b.unit))}${b.livello === 'avanzato' ? ' <span class="tenue">(avanzata)</span>' : ''}
                        </span>
                    </label>
                `
            )
            .join('')}</div></div></details>`;
    }).join('');
}
/** «Tutta la disciplina» prende le unità di base, e quelle avanzate quando la prova include gli argomenti avanzati. */
function collegaCaselle(form) {
    const unitaDi = d => [...form.querySelectorAll(`[data-d="${d}"]`)],
        tutte = d => form.querySelector(`[data-tutte="${d}"]`);
    const allinea = d => {
        tutte(d).checked = unitaDi(d).every(x => x.checked || ('avanzata' in x.dataset && !form.avanzati.checked));
    };
    form.addEventListener('change', ev => {
        const t = ev.target;
        if (t.dataset.tutte)
            unitaDi(t.dataset.tutte).forEach(x => {
                x.checked = t.checked && (!('avanzata' in x.dataset) || form.avanzati.checked);
            });
        else if (t.name === 'unita') allinea(t.dataset.d);
        else if (t.name === 'avanzati')
            for (const [, d] of DISCIPLINE)
                if (tutte(d).checked)
                    unitaDi(d)
                        .filter(x => 'avanzata' in x.dataset)
                        .forEach(x => {
                            x.checked = t.checked;
                        });
    });
}
/** L'ambito scelto nelle caselle, oppure il motivo per cui manca. */
function ambitoScelto(reg, form) {
    const prese = [...form.querySelectorAll('[name=unita]:checked')].map(x => x.value),
        ambito = ambitoBreve(reg, prese, form.avanzati.checked);
    if (!ambito) return { errore: 'Prendi almeno una unità.' };
    if (ambito.split(',').length > MASSIMO_UNITA)
        return {
            errore: `Una prova prende al più ${MASSIMO_UNITA} unità scelte a mano: togline qualcuna, oppure prendi una sola disciplina intera.`
        };
    return { ambito };
}
const CAMPO_ERRORE = '<p class="avviso" data-errore role="alert" hidden></p>';
const segnala = (form, s) => {
    const p = form.querySelector('[data-errore]');
    p.hidden = !s;
    p.textContent = s || '';
};

async function scegliProva(vivo) {
    const reg = await banche.register();
    if (!vivo()) return;
    mostra(
        'Prova',
        `<h1>Scegli la prova</h1><form><p>Prendi una disciplina intera oppure alcune unità.</p>${caselle(reg)}
<div class="riga"><label>Quesiti<input type="number" name="quesiti" min="1" max="100" value="20" required></label><label class="spunta"><input type="checkbox" name="avanzati"> Includi gli argomenti avanzati</label></div>${CAMPO_ERRORE}<button>Comincia</button></form>`
    );
    const f = main.querySelector('form');
    collegaCaselle(f);
    f.addEventListener('submit', ev => {
        ev.preventDefault();
        const s = ambitoScelto(reg, f);
        segnala(f, s.errore);
        if (s.ambito)
            location.hash = `#/prova?ambito=${s.ambito}&seme=${aCaso()}&quesiti=${f.quesiti.value}${f.avanzati.checked ? '&avanzati=1' : ''}`;
    });
}

/** Le risposte di una prova restano nella scheda del browser: si ritrovano ricaricando o tornando da un modulo. */
const cassetto = chiave => ({
    leggi() {
        try {
            const v = JSON.parse(sessionStorage.getItem('gaia.leggera.' + chiave));
            return v && typeof v === 'object' ? v : {};
        } catch {
            return {};
        }
    },
    scrivi(v) {
        try {
            sessionStorage.setItem('gaia.leggera.' + chiave, JSON.stringify(v));
        } catch {
            /* restano in pagina */
        }
    }
});
/** Una prova: i quesiti uno sotto l'altro, la consegna, poi la correzione sugli stessi quesiti. */
async function svolgi(sim, { nome, nota = '', chiave, vivo, extra = {} }) {
    const memoria = cassetto(chiave),
        stato = memoria.leggi(),
        risposte = stato.risposte || {},
        qs = sim.questions;
    if (stato.consegnata) return correggi(sim, risposte, { nome, nota, chiave, vivo });
    mostra(
        'Prova',
        html`
            <h1>Prova: ${e(nome)}</h1>
            ${nota}${banche.loaded().some(b => avviso(b) && sim.unita.includes(b.unit)) ? '<p class="avviso">I quesiti di questa prova per ora esistono soltanto in italiano.</p>' : ''}
            <p>
                ${qs.length === 1 ? 'Un quesito' : qs.length + ' quesiti'}. Un punto per ogni risposta esatta, zero per
                le omesse, ${num(SCORING.errata)} per le errate. Nessun limite di tempo.
            </p>
            <form>
                ${qs.map((q, i) => quesito(q, i, { data: risposte[q.id] })).join('')}
                <p id="conto" class="tenue"></p>
                <button>Consegna</button>
            </form>
        `
    );
    const f = main.querySelector('form'),
        date = () => qs.filter(q => risposte[q.id]).length,
        conto = () => {
            f.querySelector('#conto').textContent = `Risposte date: ${date()} su ${qs.length}.`;
        };
    conto();
    f.addEventListener('change', ev => {
        const i = Number(ev.target.name.slice(1));
        if (!qs[i]) return;
        risposte[qs[i].id] = ev.target.value;
        memoria.scrivi({ ...extra, risposte });
        conto();
    });
    f.addEventListener('submit', ev => {
        ev.preventDefault();
        if (memoria.leggi().consegnata || f.dataset.chiusa) return;
        f.dataset.chiusa = '1';
        const r = score(qs, risposte);
        aggiorna(diario.data.padronanza, qs, risposte, oggi());
        diario.data.simulazioni = [
            ...diario.data.simulazioni,
            {
                scope: sim.scope,
                centesimi: r.centesimi,
                total: r.total,
                correct: r.correct,
                wrong: r.wrong,
                unanswered: r.unanswered,
                seed: sim.seed,
                at: oggi()
            }
        ].slice(-60);
        diario.save();
        memoria.scrivi({ ...extra, risposte, consegnata: true });
        di(`Prova consegnata. Valutazione ${num(r.centesimi)} su 100.`);
        correggi(sim, risposte, { nome, nota, chiave, vivo });
    });
}
async function correggi(sim, risposte, { nome, nota, chiave, vivo }) {
    const index = await moduli().catch(() => null);
    if (!vivo()) return;
    const qs = sim.questions,
        r = score(qs, risposte),
        da = r.concetti.filter(c => c.correct < c.total);
    mostra(
        'Esito',
        `<h1>Esito: ${e(nome)}</h1>${nota}<p class="voto ${r.centesimi >= 60 ? 'ok' : 'no'}">${num(r.centesimi)}<span class="su tenue"> su 100</span></p><p>Esatte ${r.correct}, errate ${r.wrong}, omesse ${r.unanswered}.</p>
${
    da.length
        ? html`
              <h2>Concetti da riprendere</h2>
              <ul>
                  ${da
                      .slice(0, 10)
                      .map(c => {
                          const v = viaModulo(index, c.unita, c.concetto);
                          return html`
                              <li>
                                  ${e(nomeConcetto(c.concetto))}, ${c.correct} su
                                  ${c.total}${
                                      v
                                          ? html`
                                                :
                                                <a href="${v.href}">${e(v.titolo)}</a>
                                            `
                                          : ''
                                  }
                              </li>
                          `;
                      })
                      .join('')}
              </ul>
          `
        : '<p>Nessun concetto lasciato indietro.</p>'
}
<p class="niente-stampa azioni-esito"><a class="bottone" href="#/ripasso">Ripasso</a> <button type="button" class="secondario" id="stampa">Stampa la correzione</button> <button type="button" class="secondario" id="rifai">Svuota e rifai</button></p><h2>Correzione</h2>${qs.map((q, i) => quesito(q, i, { data: risposte[q.id], corretto: true, studia: viaModulo(index, q.unita, q.concetti[0]) })).join('')}`
    );
    main.querySelector('#stampa').onclick = async () => {
        await composizione;
        print();
    };
    main.querySelector('#rifai').onclick = () => {
        cassetto(chiave).scrivi({});
        vai();
    };
}
async function prova(q, vivo) {
    const p = leggi(q);
    if (!p) return scegliProva(vivo);
    const reg = await banche.register(),
        ambito = knownScope(reg, p.ambito) ? p.ambito : p.ambito.toLowerCase();
    if (!vivo()) return;
    if (!knownScope(reg, ambito))
        return mostra(
            'Prova',
            '<h1>Prova sconosciuta</h1><p>Il collegamento nomina un\'unità che manca dal sito. <a href="#/prova">Scegli una prova</a>.</p>'
        );
    if (p.seme === null || p.quesiti === null) {
        const l = entriesFor(reg, ambito, p.avanzati).length;
        location.replace(
            `#/prova?ambito=${ambito}&seme=${p.seme ?? aCaso()}&quesiti=${p.quesiti ?? (l === 1 ? 20 : 40)}${p.avanzati ? '&avanzati=1' : ''}`
        );
        return;
    }
    const l = await carica(ambito, p.avanzati);
    if (!vivo()) return;
    const sim = compose(l, {
        scope: ambito,
        seed: p.seme,
        length: p.quesiti || defaultLength(l, ambito, p.avanzati),
        avanzati: p.avanzati
    });
    const cambiata = p.impronta && p.impronta !== impronta(sim),
        unica = entriesFor(reg, ambito, p.avanzati),
        nome = unica.length === 1 ? titoloDi(unica[0].unit) : scopeLabel(ambito, true);
    return svolgi(sim, {
        nome,
        vivo,
        chiave: `${ambito}|${p.seme}|${p.quesiti}|${p.avanzati ? 1 : 0}`,
        nota: cambiata
            ? '<p class="avviso">I quesiti del sito sono cambiati dopo la creazione di questo collegamento, quindi questa prova può essere diversa da quella stampata dal docente.</p>'
            : ''
    });
}

async function ripasso(q, vivo) {
    const p = diario.data.padronanza,
        n = conta(p),
        d = deboli(p),
        seme = Number(q.get('seme'));
    if (/^\d{1,6}$/.test(q.get('seme') || '')) {
        // La prova di ripasso nomina i suoi modelli una volta sola: la consegna cambia la padronanza, la prova no.
        const chiave = 'ripasso|' + seme,
            prima = cassetto(chiave).leggi();
        let quali = prima.modelli,
            us = prima.unita;
        if (!quali?.length || !us?.length) {
            us = unitaDaRipassare(p);
            quali = us.length ? modelliDaRipassare(p, await carica(us.join(','), true)) : [];
        }
        if (quali.length) {
            const l = await carica(us.join(','), true);
            if (!vivo()) return;
            cassetto(chiave).scrivi({ ...prima, modelli: quali, unita: us });
            return svolgi(compose(l, { scope: AMBITO_RIPASSO, seed: seme, modelli: quali }), {
                nome: 'ripasso degli errori',
                chiave,
                vivo,
                extra: { modelli: quali, unita: us },
                nota: '<p>Riprende i quesiti sbagliati e i concetti deboli, con numeri nuovi.</p>'
            });
        }
    }
    const index = d.length ? await moduli().catch(() => null) : null;
    if (!vivo()) return;
    mostra(
        'Ripasso',
        html`
            <h1>Ripasso</h1>
            ${
                n.debole + n.avviato + n.saldo
                    ? html`
                          <p>
                              Concetti da riprendere: ${n.debole}. Avviati: ${n.avviato}. Acquisiti: ${n.saldo}. Contano
                              gli ultimi sei esiti di ciascuno.
                          </p>
                      `
                    : '<p>Il ripasso nasce dalle prove consegnate: comincia da <a href="#/prova">una prova</a>.</p>'
            }
            ${
                unitaDaRipassare(p).length
                    ? html`
                          <p><a class="bottone" href="#/ripasso?seme=${aCaso()}">Prova sugli errori passati</a></p>
                      `
                    : ''
            }${
                d.length
                    ? html`
                          <h2>Concetti da riprendere</h2>
                          ${
                              d.length > 40
                                  ? html`
                                        <p class="tenue">I primi 40 di ${d.length}, dal più debole.</p>
                                    `
                                  : ''
                          }
                          <ul class="unita concetti">
                              ${d
                                  .slice(0, 40)
                                  .map(c => {
                                      const m = viaModulo(index, c.unita, c.concetto);
                                      return html`
                                          <li>
                                              <strong>${e(nomeConcetto(c.concetto))}</strong>
                                              <div class="azioni">
                                                  <span class="tenue">
                                                      ${e(titoloDi(c.unita))}, ${Math.round(c.quota * c.esiti)} su
                                                      ${c.esiti}
                                                  </span>
                                                  ${
                                                      m
                                                          ? html`
                                                                <a href="${m.href}">${e(m.titolo)}</a>
                                                            `
                                                          : ''
                                                  }
                                              </div>
                                          </li>
                                      `;
                                  })
                                  .join('')}
                          </ul>
                      `
                    : ''
            }
        `
    );
}

async function docente(vivo) {
    const reg = await banche.register();
    if (!vivo()) return;
    mostra(
        'Prova per la classe',
        `<div class="niente-stampa"><h1>Prova per la classe</h1><p>Scegli le unità: ottieni un collegamento e un codice QR che danno a tutti gli stessi quesiti, e i fogli da stampare con le soluzioni a parte. Il voto resta sul dispositivo di ciascuno studente.</p><form>
<div class="riga"><label>Titolo<input type="text" name="titolo" maxlength="80" value="Verifica"></label><label>Quesiti<input type="number" name="quesiti" min="1" max="60" value="20" required></label><label>Versioni<select name="versioni"><option>1</option><option>2</option><option>3</option><option>4</option></select></label><label>Seme<input type="number" name="seme" min="0" max="999999" value="${aCaso()}" required></label><label class="spunta"><input type="checkbox" name="avanzati"> Argomenti avanzati</label><label class="spunta"><input type="checkbox" name="codice" checked> Codice QR sui fogli</label></div>
${caselle(reg)}${CAMPO_ERRORE}<button>Prepara la prova</button></form><p class="tenue">Chi apre il collegamento legge le soluzioni dopo la consegna, e chi conosce unità, seme e numero di quesiti ricostruisce la prova. Per una verifica con voto stampa i fogli senza codice QR e tieni il seme per te.</p></div><div id="fogli"></div>`
    );
    const f = main.querySelector('form'),
        out = main.querySelector('#fogli');
    collegaCaselle(f);
    f.addEventListener('submit', async ev => {
        ev.preventDefault();
        const s = ambitoScelto(reg, f),
            avanzati = f.avanzati.checked,
            conQr = f.codice.checked;
        segnala(f, s.errore);
        if (!s.ambito) {
            out.innerHTML = '';
            return;
        }
        const n = Number(f.quesiti.value),
            titolo = f.titolo.value.trim() || 'Verifica',
            tasto = f.querySelector('button');
        let l;
        tasto.disabled = true;
        try {
            l = await carica(s.ambito, avanzati);
        } catch (err) {
            segnala(f, err.message);
            return;
        } finally {
            tasto.disabled = false;
        }
        if (!vivo()) return;
        const versioni = semi(Number(f.seme.value), Number(f.versioni.value)).map(x => {
            const sim = compose(l, { scope: s.ambito, seed: x.seme, length: n, avanzati }),
                p = { ambito: s.ambito, seme: x.seme, quesiti: n, avanzati, impronta: impronta(sim) };
            return { ...x, prova: sim, link: indirizzo(base, p), console: indirizzo(base, p, 'console') };
        });
        const sola = versioni.length === 1;
        out.innerHTML = `<div class="niente-stampa"><h2 tabindex="-1">Collegamenti</h2>${versioni.map((x, i) => `<div class="riga">${qrSvg(x.link, 'Codice QR della prova, versione ' + x.lettera)}<div class="accanto"><h3>${sola ? 'Prova' : 'Versione ' + x.lettera}</h3><p class="link"><a href="${e(x.link)}">${e(x.link)}</a></p><p><button type="button" data-copia="${i}">Copia il collegamento</button> <a href="${e(x.console)}">Aprila nella console 3D</a></p></div></div>`).join('')}
<h2>Fogli</h2><p><button type="button" id="st">Stampa i testi</button> <button type="button" id="ss">Stampa le soluzioni</button></p></div>${versioni.map(x => foglioTesto({ titolo, versione: x, sola, prova: x.prova, link: conQr ? x.link : '' })).join('')}${foglioSoluzioni({ titolo, versioni })}`;
        componi(out);
        out.querySelectorAll('[data-copia]').forEach(b => {
            b.onclick = async () => {
                try {
                    await navigator.clipboard.writeText(versioni[b.dataset.copia].link);
                    di('Collegamento copiato.');
                    b.textContent = 'Copiato';
                } catch {
                    di('Copia non riuscita: seleziona il collegamento.');
                    b.textContent = 'Seleziona il collegamento a mano';
                }
            };
        });
        const stampa = c => async () => {
            await composizione;
            document.body.classList.remove('solo-testi', 'solo-soluzioni');
            document.body.classList.add(c);
            print();
        };
        out.querySelector('#st').onclick = stampa('solo-testi');
        out.querySelector('#ss').onclick = stampa('solo-soluzioni');
        di(
            `Prova pronta: ${sola ? 'una versione' : versioni.length + ' versioni'} da ${n === 1 ? 'un quesito' : n + ' quesiti'}.`
        );
        const h = out.querySelector('h2');
        h.focus({ preventScroll: true });
        h.scrollIntoView();
    });
}

async function vai() {
    const io = ++giro,
        vivo = () => io === giro,
        [via, query = ''] = location.hash.replace(/^#\/?/, '').split('?'),
        q = new URLSearchParams(query);
    const unit = catalogo.modules.some(m => m.id === q.get('unit')) ? q.get('unit') : null,
        allaFrontiera = via === 'frontiera',
        nelLettore = allaFrontiera || (!!unit && (via === 'moduli' || via === 'capitolo'));
    // Dentro il lettore la pagina ha già il suo contenuto principale; fuori, il lettore si chiude.
    main.hidden = nelLettore;
    document.body.classList.toggle('pagina', !nelLettore);
    document.body.classList.remove('solo-testi', 'solo-soluzioni');
    if (!(unit && via === 'capitolo')) lettore?.hide();
    if (!allaFrontiera) frontiera?.nascondi();
    if (!(unit && via === 'moduli') && scaffale?.open) scaffale.close();
    const voce = ['prova', 'ripasso', 'docente', 'frontiera'].includes(via) ? via : '';
    document.querySelectorAll('nav a').forEach(a => {
        if (a.getAttribute('href') === '#/' + voce) a.setAttribute('aria-current', 'page');
        else a.removeAttribute('aria-current');
    });
    try {
        if (allaFrontiera) await apriFrontiera(leggiIndirizzo(q), vivo);
        else if (nelLettore && via === 'moduli') await apriModuli(unit, q.get('m'), vivo);
        else if (nelLettore) apriCapitolo(unit, /^[\w-]{1,80}$/.test(q.get('s') || '') ? q.get('s') : null);
        else if (via === 'prova') await prova(q, vivo);
        else if (via === 'ripasso') await ripasso(q, vivo);
        else if (via === 'docente') await docente(vivo);
        else unita();
    } catch (err) {
        if (!vivo()) return;
        main.hidden = false;
        document.body.classList.add('pagina');
        mostra(
            'Errore',
            html`
                <h1>Pagina non disponibile</h1>
                <p>${e(err.message)}</p>
                <p><button type="button">Riprova</button></p>
            `
        );
        main.querySelector('button').onclick = vai;
    }
}
// Il salto al contenuto lascia stare l'indirizzo, che qui dice quale pagina è aperta.
document.querySelector('.salta').addEventListener('click', ev => {
    ev.preventDefault();
    ([...document.querySelectorAll('.libro:not([hidden]) .libro-pagina')].at(-1) || main).focus();
});
addEventListener('afterprint', () => document.body.classList.remove('solo-testi', 'solo-soluzioni'));
document.querySelector('[data-lingua]').addEventListener('click', ev => {
    ev.preventDefault();
    cambiaLingua('leggera.html');
});
try {
    [catalogo, capitoli] = await Promise.all([
        json('content/catalogue.json'),
        json('content/libro/index.json').then(x => x.capitoli)
    ]);
    addEventListener('hashchange', vai);
    await vai();
} catch (err) {
    main.innerHTML = html`
        <h1>GAIA non si è caricata</h1>
        <p>${e(err.message)}</p>
    `;
}
