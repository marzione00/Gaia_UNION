/** Due o tre fili sulle stesse variabili: si sceglie a ogni passo chi va avanti, e a fianco sta l'elenco di tutti i finali
 * possibili, con il numero di alternanze che portano a ciascuno. */
import { avanza, esplora, finito, inizioDi, leggiFili, pronto } from '../../software.js';
import { codice } from '../codice.js';
import { el, pulsante } from '../comune.js';

export const titolo = 'Alternanze di fili: esiti possibili';
export const predefiniti = {
    comuni: { x: 0 },
    fili: [
        ['a = x', 'a = a + 1', 'x = a'],
        ['b = x', 'b = b + 1', 'x = b']
    ],
    /** Una condizione che nessuno stato dovrebbe rendere vera. */
    mai: null,
    passo: 0
};
const valori = v =>
    Object.entries(v)
        .map(([n, x]) => `${n} = ${String(x).replace('-', '−')}`)
        .join(', ');

export function apri(q) {
    const { conf } = q;
    let M, E, s, fatta, colonne;
    const tasti = q.aggiungi(el('div', { class: 'lab-bottoni' }), 'sotto'),
        fila = q.aggiungi(el('div', { class: 'lab-fili-righe' }), 'sotto'),
        storia = q.aggiungi(el('p', { class: 'lab-storia-fili' }), 'sotto'),
        finali = q.aggiungi(el('table', { class: 'lab-righe tabella-finali' }));
    const avanti = k => {
        if (!pronto(M, s, k)) return;
        s = avanza(M, s, k);
        fatta.push(k);
    };
    const segui = strada => {
        s = inizioDi(M);
        fatta = [];
        strada.forEach(avanti);
        q.mostra();
    };
    q.comandi.append(
        pulsante('A caso fino in fondo', () => {
            if (finito(M, s)) segui([]);
            for (;;) {
                const chi = M.fili.map((_, k) => k).filter(k => pronto(M, s, k));
                if (!chi.length) break;
                avanti(chi[Math.floor(Math.random() * chi.length)]);
            }
            q.mostra();
        }),
        pulsante('Da capo', () => segui([]))
    );
    function parti() {
        M = leggiFili(conf);
        E = esplora(M);
        s = inizioDi(M);
        fatta = [];
        colonne = M.fili.map((f, k) => {
            const C = codice(`Filo ${k + 1}`);
            C.scrivi(f.map(r => r.testo));
            return {
                C,
                nodo: el('div', { class: `filo filo-${k}` }, el('p', { class: 'nome-filo' }, `filo ${k + 1}`), C.nodo),
                suoi: el('p', { class: 'suoi-filo' })
            };
        });
        colonne.forEach(c => c.nodo.append(c.suoi));
        // due fili stanno affiancati se le loro righe entrano per intero
        fila.style.setProperty('--riga', `${Math.max(...M.fili.flat().map(r => r.testo.length)) + 7}ch`);
        fila.replaceChildren(...colonne.map(c => c.nodo));
        tasti.replaceChildren(
            ...M.fili.map((_, k) =>
                pulsante(
                    `Avanti il filo ${k + 1}`,
                    () => {
                        avanti(k);
                        q.mostra();
                    },
                    { class: `tasto-filo filo-${k}` }
                )
            )
        );
        (Array.isArray(conf.passo) ? conf.passo : []).forEach(avanti);
    }
    parti();
    return {
        disegna() {
            const fine = finito(M, s),
                chi = M.fili.map((_, k) => pronto(M, s, k)),
                fermi = !fine && !chi.some(Boolean),
                qui = fine ? JSON.stringify(s.comuni) : fermi ? 'stallo' : null;
            colonne.forEach(({ C, suoi }, k) => {
                C.accendi('qui', [s.pc[k]]);
                C.accendi('fatta', [...Array(s.pc[k]).keys()]);
                suoi.textContent = valori(s.suoi[k]);
            });
            [...tasti.children].forEach((b, k) => (b.disabled = !chi[k]));
            storia.replaceChildren(
                ...(fatta.length
                    ? fatta.map(k => el('i', { class: `filo-${k}` }, k + 1))
                    : ['Qui comparirà la sequenza dei turni.'])
            );
            const presi = Object.entries(s.chi).map(([n, k]) => `${n} al filo ${k + 1}`);
            q.conti([
                ['adesso', valori(s.comuni) || '…'],
                ...(M.fili.some(f => f.some(r => r.prende)) ? [['serrature', presi.join(', ') || 'libere']] : []),
                ['alternanze possibili', String(E.intrecci)]
            ]);
            const riga = (voci, classe = '') =>
                el(
                    'tr',
                    { class: classe },
                    voci.map(v => el('td', {}, v))
                );
            finali.replaceChildren(
                el('tr', {}, el('th', {}, 'finale'), el('th', {}, 'alternanze'), el('th', {}, '')),
                ...E.esiti.map(e =>
                    riga(
                        [
                            e.stallo ? 'nessuno può andare avanti' : valori(e.comuni) || 'tutti hanno finito',
                            String(e.quanti),
                            pulsante('Mostra', () => segui(e.strada), { class: 'piccolo' })
                        ],
                        (e.stallo ? 'stallo' : JSON.stringify(e.comuni)) === qui ? 'qui' : ''
                    )
                ),
                ...(conf.mai
                    ? [
                          riga([
                              conf.mai,
                              E.proibito ? 'può succedere' : 'non succede mai',
                              E.proibito && pulsante('Mostra', () => segui(E.proibito), { class: 'piccolo' })
                          ])
                      ]
                    : [])
            );
            return {
                figura: null,
                bene: fine && E.esiti.length === 1,
                frase: fine
                    ? `Finito${valori(s.comuni) && `: ${valori(s.comuni)}`}. ` +
                      (E.esiti.length === 1
                          ? 'Ogni alternanza porta qui.'
                          : `Con un altro ordine i finali possibili sono ${E.esiti.length}.`)
                    : fermi
                      ? 'Nessuno può andare avanti: ciascuno aspetta qualcosa che ha un altro.'
                      : fatta.length
                        ? `Il filo ${fatta.at(-1) + 1} ha eseguito ${M.fili[fatta.at(-1)][s.pc[fatta.at(-1)] - 1].testo}. A chi tocca?`
                        : 'Ogni riga è indivisibile, e fra una riga e l’altra può inserirsi chiunque. Decidi tu chi va avanti.'
            };
        },
        riparti: parti,
        stato: () => ({
            fatta,
            fine: finito(M, s),
            comuni: s.comuni,
            intrecci: Number(E.intrecci),
            esiti: E.esiti.map(e => [e.stallo ? 'stallo' : e.comuni, Number(e.quanti)]),
            proibito: E.proibito
        })
    };
}
