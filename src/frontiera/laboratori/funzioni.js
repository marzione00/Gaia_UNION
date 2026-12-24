/** Laboratorio «Funzioni da vicino» (3.7.0): la stessa curva guardata con sei strumenti. Il limite con le due fasce, la
 * secante che diventa tangente, lo studio con la derivata, i polinomi di Taylor, le strisce di un'area, l'area senza fine.
 *
 * Ogni strumento è un modulo di src/frontiera/laboratori/funzioni/ con:
 * - `titolo` e `predefiniti`, la configurazione di partenza;
 * - `apri(q)`, che riceve il quadro qui sotto e restituisce `disegna()`, `riparti()` quando cambia la funzione,
 *   `stato()` per il collaudo e, se serve, `scritta()` con la formula da mostrare. */
import { funzione, leggi, inTeX } from '../analisi.js';
import { cornice, corsa, el, elenco, formula, scelta, sv } from './comune.js';
import { LARGO } from './piano.js';
import * as area from './funzioni/area.js';
import * as improprio from './funzioni/improprio.js';
import * as limite from './funzioni/limite.js';
import * as studio from './funzioni/studio.js';
import * as tangente from './funzioni/tangente.js';
import * as taylor from './funzioni/taylor.js';

const STRUMENTI = { limite, tangente, studio, taylor, area, improprio };
const DI_SOLITO = { f: 'x^2', x: [-3, 3] };
/** Lo studio disegna due piani, uno sopra l'altro. */
const ALTEZZE = { studio: 420 };

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'tangente',
        strumento = STRUMENTI[vista],
        L = cornice(radice, strumento.titolo, 'lab-funzioni'),
        disegno = sv('svg', {
            viewBox: `0 0 ${LARGO} ${ALTEZZE[vista] || 316}`,
            class: 'lab-piano lab-legge',
            role: 'img'
        }),
        scritta = el('div', { class: 'lab-formula' }),
        esito = el('p', { class: 'lab-esito' }),
        conti = elenco(),
        corse = el('div', { class: 'lab-corse' });

    /** Il quadro che lo strumento riceve: la funzione, la configurazione e i posti dove aggiungere comandi. */
    const q = {
        conf: { ...DI_SOLITO, ...strumento.predefiniti, ...configurazione },
        comandi: L.comandi,
        conti: conti.scrivi,
        mostra,
        scegli(testo) {
            q.testo = testo;
            q.albero = leggi(testo);
            q.f = funzione(q.albero);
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
        }
    };
    q.scegli(q.conf.f);
    const aperto = strumento.apri(q);

    function mostra() {
        const { figura, frase, bene } = aperto.disegna();
        disegno.replaceChildren(...figura.flat().filter(Boolean));
        disegno.setAttribute('aria-label', frase);
        esito.textContent = frase;
        esito.className = 'lab-esito' + (bene ? ' si' : '');
        L.di(frase);
        formula(scritta, aperto.scritta?.() ?? `f(x)=${inTeX(q.albero)}`);
    }

    /** Passa a un'altra funzione: ciò che la nuova non dice torna com'è di solito, senza eredità dalla precedente. */
    function cambia(nuova) {
        for (const voce of new Set(q.conf.scelte.flatMap(Object.keys))) delete q.conf[voce];
        Object.assign(q.conf, { ...DI_SOLITO, ...strumento.predefiniti, ...nuova });
        q.scegli(q.conf.f);
        aperto.riparti();
        mostra();
    }

    const { scelte } = q.conf;
    if (scelte?.length > 1)
        L.comandi.prepend(
            scelta(
                'Funzione',
                scelte.map((s, i) => [i, s.nome || s.f]),
                0,
                i => cambia(scelte[i])
            )
        );
    L.corpo.append(
        el('div', { class: 'lab-figura' }, disegno, scritta),
        el('div', { class: 'lab-lato' }, corse, esito, conti.nodo)
    );
    mostra();
    return { chiudi: L.chiudi, stato: () => ({ vista, f: q.testo, ...aperto.stato() }) };
}
