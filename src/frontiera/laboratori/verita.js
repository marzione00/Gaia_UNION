/** Laboratorio «Tavole di verità» (3.8.0): una formula come albero acceso o spento, tutte le sue righe, due formule a
 * confronto, una conclusione che segue o no dalle premesse. Le formule si possono riscrivere. */
import { controesempi, differenze, leggiFormula, lettere, natura, scrivi } from '../discreta.js';
import { casella, el } from './comune.js';
import { quadro } from './quadro.js';
import { alberi } from './verita/albero.js';
import { tavola } from './verita/tavola.js';

const TITOLI = {
    tavola: 'Tavola di verità di una formula',
    confronto: 'Equivalenza logica di due formule',
    segue: 'Conseguenza logica: premesse e conclusione'
};
const PREDEFINITI = {
    tavola: { formule: ['(p -> q) & p'] },
    confronto: { formule: ['p -> q', '!q -> !p'] },
    segue: { formule: ['p -> q', 'p', 'q'] }
};

/** Il giudizio su una formula sola, su due formule, o sul passaggio dalle premesse alla conclusione. */
const GIUDIZI = {
    tavola([f], righe) {
        const n = natura(f);
        if (n === true)
            return [true, 'Vera in ogni riga: è una tautologia, e lo resta qualunque cosa significhino le lettere.'];
        if (n === false) return [false, 'Falsa in ogni riga: è una contraddizione.'];
        const vere = righe.filter(r => r.esiti[0]).length;
        return [false, `Righe in cui è vera: ${vere} su ${righe.length}. Dipende dal valore delle lettere.`];
    },
    confronto([f, g]) {
        const diverse = differenze(f, g).length;
        return diverse
            ? [false, `Righe in cui le due formule hanno valori diversi: ${diverse}. Dicono cose diverse.`]
            : [true, 'Le due colonne sono uguali in ogni riga: le formule sono equivalenti.'];
    },
    segue(formule, righe) {
        const premesse = formule.slice(0, -1),
            contro = controesempi(premesse, formule.at(-1)).length,
            possibili = righe.filter(r => r.esiti.slice(0, -1).every(Boolean)).length;
        if (!possibili) return [false, 'Nessuna riga rende vere tutte le premesse: si contraddicono fra loro.'];
        return contro
            ? [
                  false,
                  `Righe in cui tutte le premesse sono vere: ${possibili}. In ${contro} la conclusione è falsa, quindi non segue.`
              ]
            : [
                  true,
                  `Righe in cui tutte le premesse sono vere: ${possibili}. Lì la conclusione è sempre vera, quindi segue.`
              ];
    }
};
const nomeFormula = (vista, k, quante) =>
    vista === 'segue'
        ? k === quante - 1
            ? 'Conclusione'
            : `Premessa ${k + 1}`
        : quante > 1
          ? `Formula ${k + 1}`
          : 'Formula';

function strumento(vista) {
    return {
        titolo: TITOLI[vista],
        predefiniti: PREDEFINITI[vista],
        apri(q) {
            let formule = [],
                valori = {};
            const spunte = el('div', { class: 'lab-riga' }),
                campi = el('div', { class: 'lab-colonna lab-formule' }),
                avviso = el('p', { class: 'lab-avviso', role: 'alert' }),
                T = tavola(nuovi => {
                    valori = nuovi;
                    q.mostra();
                });

            function leggi() {
                formule = q.conf.formule.map(leggiFormula);
                const nomi = lettere(...formule);
                valori = Object.fromEntries(nomi.map(n => [n, Boolean(q.conf.valori?.[n] ?? valori[n] ?? true)]));
                T.leggi(formule, nomi, vista);
                campi.replaceChildren(
                    ...formule.map((f, k) => {
                        const nome = nomeFormula(vista, k, formule.length),
                            campo = el('input', {
                                type: 'text',
                                value: scrivi(f),
                                'aria-label': nome,
                                spellcheck: 'false',
                                onchange: () => riscrivi(k, campo.value)
                            });
                        return el('label', { class: 'lab-campo' }, el('span', {}, nome), campo);
                    })
                );
            }
            /** Una formula scritta male lascia il disegno com'era e dice che cosa non torna. */
            function riscrivi(k, testo) {
                const prima = q.conf.formule;
                try {
                    q.conf.formule = prima.with(k, testo);
                    if (lettere(...q.conf.formule.map(leggiFormula)).length > 4)
                        throw new Error('al massimo quattro lettere');
                    leggi();
                    avviso.textContent = '';
                    q.mostra();
                } catch (e) {
                    q.conf.formule = prima;
                    avviso.textContent = `Formula da rivedere, ${e.message}.`;
                }
            }
            q.comandi.append(spunte);
            q.aggiungi(campi);
            q.aggiungi(avviso);
            q.aggiungi(
                el('p', { class: 'lab-spiega' }, 'Per scrivere: ! non, & e, | o, -> se… allora, <-> se e solo se.')
            );
            q.aggiungi(T.nodo, 'sotto');
            leggi();

            return {
                disegna() {
                    spunte.replaceChildren(
                        ...Object.keys(valori).map(n =>
                            casella(n, valori[n], x => {
                                valori = { ...valori, [n]: x };
                                q.mostra();
                            })
                        )
                    );
                    T.segna(valori);
                    const [bene, frase] = GIUDIZI[vista](formule, T.righe);
                    q.conti([]);
                    return { figura: alberi(formule, valori), frase, bene };
                },
                riparti: leggi,
                stato: () => ({ valori, righe: T.righe.map(r => r.esiti) })
            };
        }
    };
}

export function crea(radice, configurazione = {}) {
    const vista = configurazione.vista || 'tavola',
        { chiudi, stato } = quadro(radice, strumento(vista), configurazione, {
            classe: 'lab-verita',
            alto: 250,
            scelte: 'Esempio'
        });
    return { chiudi, stato: () => ({ vista, ...stato() }) };
}
