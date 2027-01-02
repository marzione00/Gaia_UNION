/** Laboratorio «Ricorsione» (3.2.0): il codice, la pila delle chiamate e l'albero, un passo alla volta. */
import { ALGORITMI, traccia, disponi } from '../tracce.js';
import { el, sv, scelta, numerico, cornice, passi } from './comune.js';

export function crea(
    radice,
    { algoritmo = 'fattoriale', valori = {}, scelte = Object.keys(ALGORITMI), linguaggio = 'python' } = {}
) {
    const L = cornice(radice, 'Ricorsione: pila e albero delle chiamate', 'lab-ricorsione');
    let id = algoritmo,
        val = { ...valori },
        T,
        D;
    const parametri = el('span', { class: 'lab-parametri' }),
        codice = el('ol', { class: 'lab-codice', 'aria-label': 'Codice' }),
        pila = el('ol', { class: 'lab-pila', 'aria-label': 'Pila delle chiamate' }),
        albero = sv('svg', { class: 'lab-albero', role: 'img' }),
        conti = el('p', { class: 'lab-conti' }),
        dati = el('p', { class: 'lab-dati' }),
        nota = el('p', { class: 'lab-esito' });
    const comandi = passi(mostra, { nome: 'Esecuzione passo per passo' });
    function campi() {
        const A = ALGORITMI[id];
        parametri.replaceChildren(
            ...A.parametri.map(p => {
                const c = numerico(p.k, val[p.k] ?? p.v, {
                    min: p.min,
                    max: p.max,
                    al: v => {
                        val[p.k] = Math.round(v);
                        esegui();
                    }
                });
                return el('label', { class: 'lab-campo' }, el('span', {}, p.k + ' ='), c.nodo);
            })
        );
        dati.textContent = A.dati ? `v = [${A.dati.join(', ')}]` : '';
        dati.hidden = !A.dati;
    }
    function scriviCodice() {
        codice.replaceChildren(...ALGORITMI[id].codice[linguaggio].map(r => el('li', {}, el('code', {}, r))));
    }
    function esegui() {
        T = traccia(id, val);
        D = disponi(T.nodi);
        scriviCodice();
        conti.replaceChildren(
            el('span', {}, `Chiamate: ${T.chiamate}`),
            el('span', {}, `Diverse fra loro: ${T.distinte}`),
            el('span', {}, `Profondità massima della pila: ${T.profondita}`)
        );
        comandi.nuovi(T.mosse.length);
    }
    function mostra(i) {
        const m = T.mosse[i],
            attivi = new Set(m.pila);
        [...codice.children].forEach((r, k) => {
            r.classList.toggle('qui', k === m.riga);
            if (k === m.riga) r.setAttribute('aria-current', 'step');
            else r.removeAttribute('aria-current');
        });
        pila.replaceChildren(
            ...m.pila
                .map((n, k) =>
                    el(
                        'li',
                        { class: k === m.pila.length - 1 ? 'cima' : '' },
                        T.nodi[n].etichetta,
                        k === m.pila.length - 1 && m.tipo === 'ritorna' ? el('em', {}, ' → ' + T.nodi[n].valore) : null
                    )
                )
                .reverse()
        );
        // L'albero cresce con l'esecuzione: compaiono i nodi già nati, con il valore quando sono chiusi.
        const lungo = Math.max(...T.nodi.map(n => n.etichetta.length)),
            dx = Math.max(62, lungo * 7.4 + 14),
            dy = 62,
            W = D.larghezza * dx + 16,
            H = D.altezza * dy + 18,
            X = n => 8 + (D.x[n.id] + 0.5) * dx,
            Y = n => 24 + n.profondita * dy,
            g = [];
        const nati = T.nodi.filter(n => n.nato <= i);
        for (const n of nati)
            if (n.padre !== null) {
                const p = T.nodi[n.padre];
                g.push(
                    sv('line', {
                        x1: X(p),
                        y1: Y(p) + 13,
                        x2: X(n),
                        y2: Y(n) - 13,
                        class: 'ramo' + (attivi.has(n.id) ? ' vivo' : '')
                    })
                );
            }
        for (const n of nati) {
            const chiuso = n.chiuso !== null && (n.chiuso <= i || (n.id === m.nodo && m.tipo === 'ritorna')),
                w = n.etichetta.length * 7.4 + 14;
            g.push(
                sv(
                    'g',
                    {
                        class:
                            'nodo' + (n.id === m.nodo ? ' qui' : attivi.has(n.id) ? ' vivo' : chiuso ? ' chiuso' : '')
                    },
                    sv('rect', { x: X(n) - w / 2, y: Y(n) - 13, width: w, height: 26, rx: 8 }),
                    sv('text', { x: X(n), y: Y(n) + 4.5 }, n.etichetta),
                    chiuso ? sv('text', { x: X(n), y: Y(n) + 26, class: 'valore' }, n.valore) : null
                )
            );
        }
        albero.setAttribute('viewBox', `0 0 ${W} ${H}`);
        albero.style.width = W + 'px';
        albero.setAttribute('aria-label', `Albero delle chiamate: ${nati.length} su ${T.chiamate}`);
        albero.replaceChildren(...g);
        const cassa = albero.parentElement,
            qui = T.nodi[m.nodo];
        if (cassa && cassa.scrollWidth > cassa.clientWidth) cassa.scrollLeft = X(qui) - cassa.clientWidth / 2;
        nota.textContent = m.testo;
        L.di(m.testo);
    }
    if (scelte.length > 1)
        L.comandi.append(
            scelta(
                'Funzione',
                scelte.map(k => [k, ALGORITMI[k].nome]),
                id,
                k => {
                    id = k;
                    val = {};
                    campi();
                    esegui();
                }
            )
        );
    L.comandi.append(
        parametri,
        scelta(
            'Linguaggio',
            [
                ['python', 'Python'],
                ['cpp', 'C++']
            ],
            linguaggio,
            k => {
                linguaggio = k;
                scriviCodice();
                mostra(comandi.i);
            }
        )
    );
    L.corpo.append(
        el('div', { class: 'lab-lato' }, codice, dati),
        el('div', { class: 'lab-lato' }, el('p', { class: 'lab-titoletto' }, 'Pila delle chiamate'), pila),
        el(
            'div',
            { class: 'lab-largo' },
            el(
                'div',
                { class: 'lab-scorre', tabindex: 0, role: 'group', 'aria-label': 'Albero delle chiamate' },
                albero
            ),
            conti
        )
    );
    L.guida.append(nota, comandi.nodo);
    campi();
    esegui();
    return {
        chiudi() {
            comandi.ferma();
            L.chiudi();
        },
        stato: () => ({ id, passo: comandi.i, mosse: T.mosse.length }),
        vai: comandi.vai
    };
}
