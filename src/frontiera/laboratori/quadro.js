/** La forma comune dei laboratori con un disegno, la formula, i cursori, una frase e i numeri (3.7.0). Ogni strumento è un
 * modulo che esporta:
 * - `titolo` e `predefiniti`, la configurazione di partenza;
 * - `apri(q)`, che riceve il quadro e restituisce `disegna()`, `riparti()` quando cambia la scelta in alto, `stato()` per
 *   il collaudo e, se servono, `scritta()` con la formula da mostrare e `tocca([x, y])` per rispondere a un tocco sul
 *   piano. `disegna()` restituisce la figura (null se il laboratorio non ne ha), la frase, `bene` se la frase è un
 *   traguardo e il piano da toccare, cioè un oggetto con `valori(disegno, evento)`; `alto` cambia l'altezza del disegno. */
import { cornice, corsa, el, elenco, formula, passi, scelta, sv } from './comune.js';
import { LARGO } from './piano.js';

/** `prepara(q)` legge le formule della configurazione ogni volta che cambia. */
export function quadro(
    radice,
    strumento,
    configurazione,
    { classe, alto = 316, scelte: nomeScelte = 'Funzione', prepara, diSolito = {} }
) {
    const L = cornice(radice, strumento.titolo, classe),
        disegno = sv('svg', { viewBox: `0 0 ${LARGO} ${alto}`, class: 'lab-piano lab-legge', role: 'img' }),
        scritta = el('div', { class: 'lab-formula' }),
        esito = el('p', { class: 'lab-esito' }),
        conti = elenco(),
        corse = el('div', { class: 'lab-corse' }),
        lato = el('div', { class: 'lab-lato' }, corse, esito, conti.nodo),
        sotto = el('div', { class: 'lab-largo' });
    /** Ciò che vale per tutte le scelte: le voci che almeno una scelta decide per sé restano fuori. */
    const proprie = new Set((configurazione.scelte || []).flatMap(Object.keys)),
        comune = Object.fromEntries(Object.entries(configurazione).filter(([voce]) => !proprie.has(voce))),
        conScelta = nuova => ({ ...diSolito, ...strumento.predefiniti, ...comune, ...nuova });
    let piano = null;
    L.corpo.append(el('div', { class: 'lab-figura' }, disegno, scritta), lato, sotto);

    const q = {
        /** Si parte dalla prima scelta: la configurazione può limitarsi a elencarle. */
        conf: conScelta(configurazione.scelte?.[0]),
        comandi: L.comandi,
        conti: conti.scrivi,
        mostra,
        /** Mette un elemento sotto i numeri (`lato`), a tutta larghezza (`sotto`) o nella guida in fondo (`guida`). */
        aggiungi(nodo, dove = 'lato') {
            (dove === 'guida' ? L.guida : dove === 'sotto' ? sotto : lato).append(nodo);
            return nodo;
        },
        /** Un cursore che ridisegna a ogni movimento. */
        corsa(nome, valore, opzioni) {
            const c = corsa(nome, valore, {
                ...opzioni,
                al: v => {
                    opzioni.al(v);
                    mostra();
                }
            });
            corse.append(c.nodo);
            return c;
        },
        /** I comandi per andare avanti e indietro, nella guida in fondo: `i` è il passo, `nuovi(quanti, da)` ricomincia senza
         * ridisegnare. */
        passi(opzioni) {
            let zitto = true;
            const P = passi(() => zitto || mostra(), opzioni);
            q.aggiungi(P.nodo, 'guida');
            return {
                get i() {
                    return P.i;
                },
                nuovi(quanti, da = 0) {
                    zitto = true;
                    P.nuovi(quanti, da);
                    zitto = false;
                }
            };
        }
    };
    prepara?.(q);
    const aperto = strumento.apri(q);

    function mostra() {
        const { figura, frase, bene, toccato = null, alto: suo = alto } = aperto.disegna();
        piano = toccato;
        disegno.parentElement.hidden = !figura;
        disegno.setAttribute('viewBox', `0 0 ${LARGO} ${suo}`);
        disegno.replaceChildren(...(figura || []).flat(4).filter(Boolean));
        disegno.setAttribute('aria-label', frase);
        esito.textContent = frase;
        esito.className = 'lab-esito' + (bene ? ' si' : '');
        L.di(frase);
        const tex = aperto.scritta?.();
        if (tex) formula(scritta, tex);
    }

    /** Passa a un'altra scelta, senza eredità dalla precedente. L'oggetto resta lo stesso: gli strumenti lo tengono. */
    function cambia(nuova) {
        for (const voce of Object.keys(q.conf)) delete q.conf[voce];
        Object.assign(q.conf, conScelta(nuova));
        prepara?.(q);
        aperto.riparti();
        mostra();
    }

    const { scelte } = q.conf;
    if (scelte?.length > 1)
        L.comandi.prepend(
            scelta(
                nomeScelte,
                scelte.map((s, i) => [i, s.nome || s.f]),
                0,
                i => cambia(scelte[i])
            )
        );
    if (aperto.tocca) {
        disegno.classList.add('da-toccare');
        disegno.addEventListener('click', e => {
            const punto = piano?.valori(disegno, e);
            if (!punto) return;
            aperto.tocca(punto);
            mostra();
        });
    }
    mostra();
    return { chiudi: L.chiudi, stato: () => aperto.stato() };
}
