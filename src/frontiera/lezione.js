/** Il formato delle lezioni di frontiera (3.2.0): i blocchi che si aggiungono al dialetto del libro e il loro
 * comportamento. Il testo resta un file Markdown, leggibile e traducibile; il dialetto del libro resta quello che era.
 *
 *   ::: problema Titolo            la domanda che apre la lezione
 *   ::: idea Titolo                l'idea in parole
 *   ::: laboratorio circuiti       una riga di configurazione JSON, `---`, una guida per lo studente
 *   ::: lettura Titolo             una figura in JSON (src/book/figures.js), `---`, la formula, poi i simboli:
 *   [v] $v$ : il vettore           la chiave fra quadre lega la riga, `\parte{v}{…}` nella formula e gli elementi
 *                                  della figura con "parte": "v"; toccandone uno si accendono tutti
 *   ::: previsione Titolo          domanda, alternative e `>>> esito`: prima si sceglie, poi si legge
 *   ::: domanda                    alternative «( ) testo | perché» con una sola «(x)»; nessun voto
 *
 *   ```python Titolo             codice in Python, C++, assembly o SQL, con `>>> uscita` prima di ciò che stampa; il
 *                                  collaudo lo esegue davvero (tests/frontiera/codice.test.mjs)
 *
 * In un esercizio, dentro `>>> soluzione`, righe `---` dividono lo svolgimento in passi che si scoprono uno alla volta.
 * Le voci `applica` e `approfondisci` in testa al file elencano le sezioni dei due livelli di lettura più alti. */
import { renderFigure } from '../book/figures.js';
import { escapeHtml, parseChapter } from '../book/markdown.js';
import { BookReader } from '../book/reader.js';
import { html } from '../ui/html.js';
import { apriLaboratorio, LABORATORI } from './laboratori/indice.js';

const cornice = (tipo, etichetta, titolo, dentro, extra = '') =>
    `<div class="libro-blocco libro-${tipo}"${extra}><div class="libro-intestazione"><span class="libro-etichetta">${etichetta}</span>${titolo ? ` <span class="libro-titolo-blocco">${titolo}</span>` : ''}</div>${dentro}</div>`;
const SCELTA = /^\((x| )\) (.+)$/,
    SIMBOLO = /^\[(\w+)\] (.+?) : (.+)$/;
/** Le alternative di un blocco: testo, motivo e quale è giusta. */
function alternative(righe, tipo) {
    const l = righe
        .filter(r => SCELTA.test(r))
        .map(r => {
            const [, x, t] = r.match(SCELTA),
                i = t.lastIndexOf(' | ');
            return { giusta: x === 'x', testo: i < 0 ? t : t.slice(0, i), perche: i < 0 ? '' : t.slice(i + 3) };
        });
    if (l.length < 2 || l.filter(a => a.giusta).length !== 1)
        throw Error(`Il blocco «${tipo}» vuole almeno due alternative e una sola giusta`);
    if (tipo === 'domanda' && l.some(a => !a.perche))
        throw Error('Ogni alternativa di una domanda spiega il suo perché');
    return l;
}
const elenco = (l, f) => html`
    <ul class="fr-scelte">
        ${l
            .map(
                a => html`
                    <li data-giusta="${a.giusta ? 1 : 0}">
                        <button type="button" data-azione="alternativa" aria-pressed="false">${f(a.testo)}</button>
                        ${a.perche ? `<p class="fr-perche" hidden>${a.giusta ? '<strong>Sì.</strong>' : '<strong>Rivedi.</strong>'} ${f(a.perche)}</p>` : ''}
                    </li>
                `
            )
            .join('')}
    </ul>
`;
/** Le righe JSON in testa a un blocco, fino al separatore. */
function testaJson(righe) {
    const i = righe.findIndex(r => r.trim() === '---');
    return i < 0 || !righe[0].trim().startsWith('{')
        ? [null, righe]
        : [JSON.parse(righe.slice(0, i).join('\n')), righe.slice(i + 1)];
}

/** I linguaggi dei programmi: il nome, come comincia un commento, le parole da colorare. */
const LINGUAGGI = {
    python: {
        nome: 'Python',
        commento: '#',
        parole: 'def return if elif else for while in not and or True False None import from as print len range lambda yield class with is'
    },
    qiskit: {
        nome: 'Python con Qiskit',
        commento: '#',
        parole: 'def return if elif else for while in not and or True False None import from as print len range lambda yield class with is'
    },
    qsharp: {
        nome: 'Q#',
        commento: '//',
        parole: 'operation function use let mutable set return for in while repeat until fixup within apply if elif else and or not is Adj Ctl Adjoint Controlled Unit Qubit Result Int Double Bool String Zero One true false import internal borrow fail'
    },
    cpp: {
        nome: 'C++',
        commento: '//',
        parole: 'int long bool char auto void const return if else for while true false using namespace std vector string struct include cout endl map size_t'
    },
    asm: {
        nome: 'Assembly x86-64',
        commento: '#',
        parole: 'mov movzx movsx lea add sub imul mul div idiv cqo inc dec neg not and or xor cmp test shl shr sar push pop call ret jmp je jne jz jnz jl jle jg jge jb jbe ja jae js jns cmove cmovne cmovl cmovle cmovg cmovge sete setne setl setle setg setge leave syscall nop qword dword word byte ptr'
    },
    sql: {
        nome: 'SQL',
        commento: '--',
        parole: 'select distinct from join left on where group by having order asc desc limit and or not is null as in create table primary key foreign references insert into values update set delete begin commit rollback index integer text real check unique count sum avg min max exists explain query plan with'
    }
};
/** Il codice con pochi colori: parole del linguaggio, commenti, testi e numeri. */
export function colora(testo, lingua) {
    const { commento, parole } = LINGUAGGI[lingua],
        note = new Set(parole.split(' ')),
        r = new RegExp(`(${commento}.*)|("[^"\\n]*"|'[^'\\n]*')|([A-Za-z_]\\w*)|(\\d+(?:\\.\\d+)?)`, 'g'),
        nota = p => note.has(lingua === 'sql' || lingua === 'asm' ? p?.toLowerCase() : p);
    let colorato = '',
        da = 0;
    for (const m of testo.matchAll(r)) {
        const c = m[1] ? 'c' : m[2] ? 's' : m[4] ? 'n' : nota(m[3]) ? 'k' : '';
        colorato +=
            escapeHtml(testo.slice(da, m.index)) +
            (c ? `<span class="${c}">${escapeHtml(m[0])}</span>` : escapeHtml(m[0]));
        da = m.index + m[0].length;
    }
    return colorato + escapeHtml(testo.slice(da));
}

export const BLOCCHI = {
    codice: ({ arg, righe, riga }) => {
        const [lingua, ...titolo] = arg.split(/\s+/),
            i = righe.findIndex(r => /^>>> uscita\s*$/.test(r)),
            codice = righe
                .slice(0, i < 0 ? righe.length : i)
                .join('\n')
                .replace(/\s+$/, '');
        if (!LINGUAGGI[lingua]) throw Error('Linguaggio sconosciuto: ' + lingua);
        return `<figure class="fr-codice"><figcaption><span>${LINGUAGGI[lingua].nome}</span> ${riga(titolo.join(' '))}<button type="button" data-azione="copia">Copia</button></figcaption><pre tabindex="0"><code data-lingua="${lingua}">${colora(codice, lingua)}</code></pre>${
            i < 0
                ? ''
                : html`
                      <p class="fr-uscita-nome">Uscita</p>
                      <pre class="fr-uscita" tabindex="0"><samp>${escapeHtml(
                          righe
                              .slice(i + 1)
                              .join('\n')
                              .replace(/\s+$/, '')
                      )}</samp></pre>
                  `
        }</figure>`;
    },
    problema: ({ arg, righe, corpo, riga }) => cornice('problema', 'Il problema', riga(arg), corpo(righe)),
    idea: ({ arg, righe, corpo, riga }) => cornice('idea', 'L’idea in parole', riga(arg), corpo(righe)),
    laboratorio: ({ arg, righe, corpo, unico }) => {
        if (!LABORATORI[arg]) throw Error('Laboratorio sconosciuto: ' + arg);
        const [conf, guida] = testaJson(righe);
        return html`
            ${corpo(guida)}
            <div
                class="fr-lab"
                id="${unico('laboratorio-' + arg)}"
                data-laboratorio="${arg}"
                data-configurazione="${escapeHtml(JSON.stringify(conf || {}))}"
            ></div>
        `;
    },
    lettura: ({ arg, righe, corpo, riga }) => {
        const [figura, resto] = testaJson(righe),
            voci = resto.filter(r => SIMBOLO.test(r)).map(r => r.match(SIMBOLO).slice(1));
        if (!voci.length) throw Error('Il blocco «lettura» vuole almeno un simbolo spiegato');
        const chiavi = new Set(voci.map(v => v[0])),
            usate = [
                ...JSON.stringify(figura || '').matchAll(/"parte":"(\w+)"/g),
                ...resto.join('\n').matchAll(/\\parte\{(\w+)\}/g)
            ].map(m => m[1]),
            orfana = usate.find(k => !chiavi.has(k));
        if (orfana) throw Error('Nel blocco «lettura» manca il significato di ' + orfana);
        return cornice(
            'lettura',
            'Come si legge',
            riga(arg),
            html`
                <div class="fr-lettura">
                    ${figura ? renderFigure(figura, arg) : ''}
                    <div>${corpo(resto.filter(r => !SIMBOLO.test(r)))}</div>
                </div>
                <ul class="fr-simboli">
                    ${voci
                        .map(
                            ([k, s, t]) => html`
                                <li>
                                    <button type="button" data-azione="parte" data-parte="${k}" aria-pressed="false">
                                        <span>${riga(s)}</span>
                                        <span>${riga(t)}</span>
                                    </button>
                                </li>
                            `
                        )
                        .join('')}
                </ul>
            `,
            ' data-lettura'
        );
    },
    previsione: ({ arg, righe, corpo, riga }) => {
        const i = righe.findIndex(r => /^>>> esito\s*$/.test(r));
        if (i < 0) throw Error('Il blocco «previsione» vuole il suo esito');
        const prima = righe.slice(0, i),
            l = alternative(prima, 'previsione');
        return cornice(
            'previsione',
            'Prima prevedi',
            riga(arg),
            corpo(prima.filter(r => !SCELTA.test(r))) +
                elenco(l, riga) +
                `<div class="fr-esito" hidden>${corpo(righe.slice(i + 1))}</div>`,
            ' data-previsione'
        );
    },
    domanda: ({ arg, righe, corpo, riga }) =>
        cornice(
            'domanda',
            'Domanda',
            riga(arg),
            corpo(righe.filter(r => !SCELTA.test(r))) + elenco(alternative(righe, 'domanda'), riga),
            ' data-domanda'
        )
};
export const LIVELLI = ['base', 'applica', 'approfondisci'];
const NOMI_LIVELLI = {
    base: ['Base', 'Il problema, l’idea, l’esperimento e le domande.'],
    applica: ['Applica', 'Anche le formule, gli esempi svolti e gli esercizi.'],
    approfondisci: ['Approfondisci', 'La lezione intera, con le dimostrazioni.']
};
/** Legge una lezione: come un capitolo, con il livello di ogni sezione. */
export function leggiLezione(testo) {
    const l = parseChapter(testo, { blocchi: BLOCCHI }),
        sezioni = l.toc.filter(t => t.level === 2).map(t => t.id),
        livello = Object.fromEntries(sezioni.map(s => [s, 'base']));
    for (const k of ['applica', 'approfondisci'])
        for (const s of (l.meta[k] || '').split(/\s+/).filter(Boolean)) {
            if (!(s in livello)) throw Error(`Livello «${k}»: manca la sezione ${s}`);
            livello[s] = k;
        }
    // Un rimando a un'altra lezione ha l'indirizzo della frontiera; quelli alle unità del catalogo restano del libro.
    const corpo = l.html.replace(
        /href="#\/libro\?unit=([a-z][a-z0-9-]*-[1-4])(?:&(?:amp;)?sezione=([\w-]+))?"/g,
        (t, u, s) =>
            /^(math|physics|chemistry|biology)-/.test(u)
                ? t
                : `href="#/frontiera?lezione=${u}${s ? '&amp;s=' + s : ''}"`
    );
    return { ...l, html: corpo, sezioni, livello };
}
/** Una scelta: in una domanda si vede il perché di quella presa e si può riprovare; in una previsione compare l'esito. */
export function scegli(pulsante) {
    const li = pulsante.closest('li'),
        blocco = pulsante.closest('[data-domanda],[data-previsione]');
    if (!li || !blocco) return;
    const giusta = li.dataset.giusta === '1';
    if ('previsione' in blocco.dataset) {
        if (blocco.dataset.fatta) return;
        blocco.dataset.fatta = '1';
        blocco.querySelectorAll('.fr-scelte li').forEach(x => x.classList.toggle('giusta', x.dataset.giusta === '1'));
        if (!giusta) li.classList.add('altra');
        blocco.querySelector('.fr-esito').hidden = false;
    } else {
        li.classList.add(giusta ? 'giusta' : 'altra');
        li.querySelector('.fr-perche').hidden = false;
    }
    pulsante.setAttribute('aria-pressed', 'true');
}
/** Scopre il passo seguente di uno svolgimento; l'ultimo toglie il pulsante. */
export function passoDopo(pulsante) {
    const nascosti = [...pulsante.closest('details').querySelector('.fr-svolgimento').children].filter(x => x.hidden);
    if (nascosti.length) nascosti[0].hidden = false;
    if (nascosti.length <= 1) pulsante.hidden = true;
}
const parteDi = e => {
    for (let n = e; n && !n.hasAttribute?.('data-lettura'); n = n.parentElement) {
        if (n.dataset?.parte) return n.dataset.parte;
        const c = [...(n.classList || [])].find(x => /^p-\w+$/.test(x));
        if (c) return c.slice(2);
    }
    return null;
};
/** Accende una parte di un blocco «lettura» nella formula, nella figura e nell'elenco; `null` le spegne tutte. */
export function accendi(blocco, parte) {
    blocco.classList.toggle('fr-accesa', !!parte);
    const nodi = [...blocco.querySelectorAll('[class*="p-"]')].filter(n =>
        [...n.classList].some(x => /^p-\w+$/.test(x))
    );
    for (const n of nodi) {
        n.classList.toggle('fr-qui', !!parte && n.classList.contains('p-' + parte));
        n.classList.remove('fr-spenta');
    }
    // Si attenua il resto, una volta sola quando una parte ne contiene un'altra.
    if (parte)
        for (const n of nodi)
            if (!n.closest('.fr-qui') && !n.querySelector('.fr-qui') && !n.parentElement.closest('.fr-spenta'))
                n.classList.add('fr-spenta');
    for (const b of blocco.querySelectorAll('[data-parte]'))
        b.setAttribute('aria-pressed', String(b.dataset.parte === parte));
}
/** Il lettore delle lezioni: quello del libro, con laboratori, simboli legati alle figure e livelli di lettura. */
export class LettoreLezioni extends BookReader {
    constructor({ livello = () => null, onLivello = null, ...opzioni }) {
        super({
            ...opzioni,
            leggi: leggiLezione,
            labels: {
                region: 'Lezione di frontiera',
                toc: 'Indice della lezione',
                close: 'Torna alla stazione',
                closeShort: 'Stazione',
                risolto:
                    'Risolvi prima su carta. Poi apri la soluzione, che si scopre un passo alla volta, e segna l’esercizio quando ti torna.',
                ...opzioni.labels
            }
        });
        this.leggiLivello = livello;
        this.onLivello = onLivello;
        this.accesi = [];
        this.root.addEventListener?.('pointerover', e => {
            if (e.pointerType !== 'mouse') return;
            const b = e.target.closest?.('[data-lettura]');
            if (b && !b.dataset.ferma) accendi(b, parteDi(e.target));
        });
        this.root.addEventListener?.('pointerout', e => {
            const b = e.target.closest?.('[data-lettura]');
            if (e.pointerType === 'mouse' && b && !b.dataset.ferma && !b.contains(e.relatedTarget)) accendi(b, null);
        });
    }
    monta(lezione) {
        this.spegni();
        this.lezione = lezione;
        const unit = this.unit;
        const posti = [...this.root.querySelectorAll('[data-laboratorio]')],
            accendiLab = async e => {
                if (e.dataset.acceso) return;
                e.dataset.acceso = '1';
                const L = await apriLaboratorio(e, e.dataset.laboratorio, JSON.parse(e.dataset.configurazione || '{}'));
                if (this.unit === unit && e.isConnected) this.accesi.push(L);
                else L.chiudi();
            };
        if (typeof IntersectionObserver !== 'function') posti.forEach(accendiLab);
        else {
            this.vista = new IntersectionObserver(
                v => {
                    for (const x of v)
                        if (x.isIntersecting) {
                            this.vista.unobserve(x.target);
                            accendiLab(x.target);
                        }
                },
                { root: this.page, rootMargin: '600px 0px' }
            );
            posti.forEach(e => this.vista.observe(e));
        }
        const presenti = LIVELLI.filter(l => l === 'base' || Object.values(lezione.livello).includes(l));
        if (presenti.length > 1)
            this.root.querySelector('.libro-testata')?.insertAdjacentHTML(
                'beforeend',
                html`
                    <div class="fr-livelli">
                        <span id="fr-livello">Livello di lettura</span>
                        <div role="group" aria-labelledby="fr-livello">
                            ${presenti
                                .map(
                                    l => html`
                                        <button type="button" data-azione="livello" data-livello="${l}">
                                            ${NOMI_LIVELLI[l][0]}
                                        </button>
                                    `
                                )
                                .join('')}
                        </div>
                        <p role="status" data-nota-livello></p>
                    </div>
                `
            );
        this.livello(presenti.includes(this.leggiLivello()) ? this.leggiLivello() : presenti.at(-1), false);
    }
    /** Mostra le sezioni fino al livello scelto; le altre escono anche dall'indice. */
    livello(quale, salva = true) {
        const fino = LIVELLI.indexOf(quale);
        this.scelto = quale;
        for (const [s, l] of Object.entries(this.lezione.livello)) {
            const via = LIVELLI.indexOf(l) > fino,
                sezione = this.root.querySelector('#' + CSS.escape(s));
            if (sezione) sezione.hidden = via;
            for (const t of [s, ...[...(sezione?.querySelectorAll('h3[id]') || [])].map(h => h.id)]) {
                const a = this.root.querySelector(`.libro-indice a[data-anchor="${t}"]`);
                if (a) a.parentElement.hidden = via;
            }
        }
        for (const b of this.root.querySelectorAll('[data-livello]'))
            b.setAttribute('aria-pressed', String(b.dataset.livello === quale));
        const nota = this.root.querySelector('[data-nota-livello]');
        if (nota) nota.textContent = NOMI_LIVELLI[quale][1];
        this.wideFormulas([...this.root.querySelectorAll('.libro-sezione:not([hidden])')]);
        this.updateProgress();
        if (salva) this.onLivello?.(quale);
    }
    /** Un collegamento a una sezione nascosta porta il livello fin dove serve. */
    scrollTo(id, dolce = false) {
        const s = this.root.querySelector('#' + CSS.escape(id))?.closest('.libro-sezione');
        if (s?.hidden && this.lezione) this.livello(this.lezione.livello[s.id]);
        super.scrollTo(id, dolce);
    }
    spegni() {
        this.vista?.disconnect();
        this.vista = null;
        for (const L of this.accesi || []) L.chiudi();
        this.accesi = [];
    }
    hide() {
        if (this.visible) this.spegni();
        super.hide();
    }
    click(e) {
        const b = e.target.closest?.('[data-azione]'),
            azione = b?.dataset.azione,
            lettura = e.target.closest?.('[data-lettura]');
        if (azione === 'alternativa') {
            e.preventDefault();
            scegli(b);
            this.wideFormulas([b.closest('.libro-blocco')]);
            return;
        }
        if (azione === 'passo') {
            e.preventDefault();
            passoDopo(b);
            this.wideFormulas([b.closest('details')]);
            return;
        }
        if (azione === 'copia') {
            e.preventDefault();
            const t = b.closest('figure').querySelector('code').textContent;
            navigator.clipboard
                ?.writeText(t)
                .then(() => {
                    b.textContent = 'Copiato';
                    setTimeout(() => {
                        b.textContent = 'Copia';
                    }, 1500);
                })
                .catch(() => {});
            return;
        }
        if (azione === 'livello') {
            e.preventDefault();
            this.livello(b.dataset.livello);
            return;
        }
        if (azione === 'segnala') {
            b.href = this.segnalazione();
            return;
        }
        if (lettura && !e.target.closest('a')) {
            const p = parteDi(e.target),
                stessa = lettura.dataset.ferma === p;
            if (p && !stessa) lettura.dataset.ferma = p;
            else delete lettura.dataset.ferma;
            accendi(lettura, p && !stessa ? p : null);
            return;
        }
        super.click(e);
    }
    /** L'indirizzo che apre una segnalazione su GitHub con lezione, sezione e testo selezionato già scritti. */
    segnalazione() {
        const s = String(globalThis.getSelection?.() || '')
                .trim()
                .slice(0, 300),
            t = this.root.querySelector('h1')?.textContent || this.unit,
            dove = this.current ? this.unit + '#' + this.current : this.unit;
        return (
            'https://github.com/marzione00/Gaia_UNION/issues/new?' +
            new URLSearchParams({
                title: `Errore nella lezione «${t}»`,
                body: `Punto: ${dove}\n${s ? `Testo: «${s}»\n` : ''}\nChe cosa non torna:\n`
            })
        );
    }
}
