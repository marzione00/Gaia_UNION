/** Lo stesso circuito in tre linguaggi, con la riga della porta accesa: Qiskit, Q# e OpenQASM. */
import { daTesto, qiskit } from '../../circuiti.js';
import { qasm, qsharp } from '../../quantistica.js';
import { el, scelta } from '../comune.js';
import { altezzaSchema, nomeDi, schema } from '../registro/schema.js';

export const titolo = 'Circuito tradotto in Qiskit, Q# e OpenQASM';
export const predefiniti = { qubit: 2, porte: 'H 1; CNOT 1 0; Sdg 0; CP(pi/4) 1 0', lingua: 'qiskit', passo: 1 };
/** Come si scrive il programma, e a quale riga comincia la prima porta. */
const LINGUE = {
    qiskit: ['Qiskit', C => [...qiskit(C).split('\n'), 'qc.measure_all()'], r => /^qc = /.test(r)],
    qsharp: ['Q#', C => qsharp(C).split('\n'), r => /use q = /.test(r)],
    qasm: ['OpenQASM 3', C => qasm(C).split('\n'), r => /^bit/.test(r)]
};

export function apri(q) {
    const { conf } = q;
    let { lingua } = conf,
        C;
    const lista = el('ol', { class: 'lab-codice' }),
        P = q.passi({ nome: 'Porte', ritmo: 1200 }),
        parti = () => {
            C = daTesto(conf.qubit, conf.porte);
            P.nuovi(C.porte.length + 1, Math.min(conf.passo, C.porte.length));
        };
    parti();
    const menu = scelta(
        'Linguaggio',
        Object.entries(LINGUE).map(([k, [nome]]) => [k, nome]),
        lingua,
        v => {
            lingua = v;
            q.mostra();
        }
    );
    q.comandi.append(menu);
    q.aggiungi(lista, 'sotto');
    return {
        disegna() {
            const [nome, scrive, inizio] = LINGUE[lingua],
                righe = scrive(C),
                prima = righe.findIndex(inizio) + 1,
                g = C.porte[P.i - 1];
            lista.replaceChildren(
                ...righe.map((r, k) =>
                    el('li', { class: P.i && k === prima + P.i - 1 ? 'qui' : null }, el('code', {}, r || ' '))
                )
            );
            q.conti([
                ['righe del programma', String(righe.length)],
                ['righe che posano porte', String(C.porte.length)]
            ]);
            return {
                figura: [
                    schema(C, {
                        ket: false,
                        stretto: 50,
                        classe: k => (k === P.i - 1 ? 'qui' : k >= P.i ? 'dopo' : '')
                    })
                ],
                alto: altezzaSchema(C.n),
                frase: g
                    ? `La porta ${nomeDi(g.p)}${g.con.length ? ' controllata' : ''} è la riga accesa in ${nome}.`
                    : `In ${nome} il programma comincia preparando ${C.n} qubit a 0.`
            };
        },
        riparti() {
            ({ lingua } = conf);
            menu.querySelector('select').value = lingua;
            parti();
        },
        stato: () => ({ lingua, passo: P.i, righe: LINGUE[lingua][1](C).length })
    };
}
