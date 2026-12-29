/** La macchina a pila al lavoro: a sinistra il programma, in mezzo le istruzioni con il conto di quante volte hanno agito, a
 * destra la pila e i nomi. */
import { leggiProgramma } from '../../algoritmi.js';
import { giraPila, perPila } from '../../software.js';
import { codice } from '../codice.js';
import { el } from '../comune.js';
import { scritto, scriviPasso, segno } from './scritto.js';

export const titolo = 'Macchina a pila: esecuzione delle istruzioni';
export const predefiniti = { codice: ['area = (a + b) * h // 2'], valori: { a: 3, b: 5, h: 4 }, passo: 0 };

export function apri(q) {
    const { conf } = q;
    let righe, C, G;
    const P = q.passi({ ritmo: 700, nome: 'Istruzioni eseguite' }),
        fonte = codice('Programma'),
        macchina = codice('Istruzioni'),
        pila = el('ol', { class: 'lab-pila', 'aria-label': 'Pila' }),
        mio = scritto('Programma da tradurre', testo => {
            prepara(testo.split('\n'), 0);
            q.mostra();
        });
    q.aggiungi(
        el(
            'div',
            { class: 'lab-tre-colonne' },
            el('div', {}, el('p', { class: 'nome-filo' }, 'programma'), fonte.nodo),
            el('div', { class: 'colonna-codice' }, el('p', { class: 'nome-filo' }, 'istruzioni'), macchina.nodo),
            el('div', { class: 'colonna-pila' }, el('p', { class: 'nome-filo' }, 'pila'), pila)
        ),
        'sotto'
    );
    q.aggiungi(mio.nodo, 'sotto');
    function prepara(nuove, da) {
        const albero = leggiProgramma(nuove.join('\n')),
            istruzioni = perPila(albero),
            corsa = giraPila(istruzioni, conf.valori, 1200);
        [righe, C, G] = [nuove, istruzioni, corsa];
        fonte.scrivi(righe);
        macchina.scrivi(C.map(scriviPasso));
        P.nuovi(G.passi.length, da);
    }
    function parti() {
        mio.metti(conf.codice.join('\n'));
        prepara(conf.codice, conf.passo);
    }
    parti();
    return {
        disegna() {
            const p = G.passi[P.i],
                fatte = G.passi.slice(0, P.i).map(x => x.i),
                volte = C.map(() => 0);
            fatte.forEach(i => volte[i]++);
            const ultima = C[fatte.at(-1)],
                fine = P.i === G.passi.length - 1;
            macchina.accendi('qui', [p.i]);
            fonte.accendi('qui', C[p.i] ? [C[p.i].riga - 1] : []);
            volte.forEach((v, k) => macchina.annota(k, v ? `× ${v}` : ''));
            pila.replaceChildren(
                ...p.pila.toReversed().map((v, k) => el('li', { class: k ? '' : 'cima' }, segno(v))),
                ...(p.pila.length ? [] : [el('li', { class: 'niente' }, 'vuota')])
            );
            const n = k => (k === 1 ? '1 istruzione' : `${k} istruzioni`);
            q.conti([
                [
                    'nomi',
                    Object.entries(p.nomi)
                        .map(([k, v]) => `${k} = ${segno(v)}`)
                        .join(', ')
                ],
                ['eseguite', `${n(P.i)} su ${G.passi.length - 1}`],
                ['pila più alta', String(G.massima)]
            ]);
            return {
                figura: null,
                bene: fine && !G.sospesa,
                frase: !ultima
                    ? 'La riga accesa è la prossima istruzione. I valori si appoggiano sulla pila, e ogni operazione prende i due in cima.'
                    : fine
                      ? G.sospesa
                          ? 'Troppe istruzioni: il programma non sembra finire.'
                          : `Finito: ${C.length} istruzioni scritte, ${G.passi.length - 1} eseguite.`
                      : ultima.cosa === 'metti'
                        ? `Il numero ${segno(ultima.x)} sale in cima alla pila.`
                        : ultima.cosa === 'leggi'
                          ? `Il valore di ${ultima.x} sale in cima alla pila.`
                          : ultima.cosa === 'scrivi'
                            ? `La cima della pila scende in ${ultima.x}.`
                            : ultima.cosa === 'salta'
                              ? `Si torna o si va all’istruzione ${ultima.x + 1}.`
                              : ultima.cosa === 'evita'
                                ? p.i === ultima.x
                                    ? `La condizione è falsa: si salta all’istruzione ${ultima.x + 1}.`
                                    : 'La condizione è vera: si prosegue.'
                                : `I due valori in cima lasciano il posto al risultato, ${segno(p.pila.at(-1))}.`
            };
        },
        riparti: parti,
        stato: () => ({ passo: P.i, scritte: C.length, eseguite: G.passi.length - 1, nomi: G.nomi, massima: G.massima })
    };
}
