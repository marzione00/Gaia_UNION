/** Chi usa il processore in ogni istante: un rigo per processo, con l'arrivo, il lavoro e l'attesa. */
import { pianifica } from '../../sistemi.js';
import { numero } from '../../calcolo.js';
import { el, scelta, sv } from '../comune.js';
import { LARGO } from '../piano.js';

export const titolo = 'Un processore, molti processi';
export const predefiniti = {
    processi: [
        ['A', 0, 8],
        ['B', 1, 4],
        ['C', 2, 2],
        ['D', 3, 1]
    ],
    politica: 'arrivo',
    quanto: 2,
    cambio: 0
};
const X0 = 40,
    RIGO = 42;

export function apri(q) {
    const { conf } = q;
    let { politica, quanto } = conf,
        esito = null;
    const processi = () => conf.processi.map(([nome, arrivo, durata]) => ({ nome, arrivo, durata })),
        calcola = () => (esito = pianifica(processi(), { politica, quanto, cambio: conf.cambio }));
    const campo = scelta(
            'Regola',
            [
                ['arrivo', 'chi arriva prima'],
                ['breve', 'il più breve'],
                ['resto', 'chi ha meno da fare'],
                ['giro', 'a turno']
            ],
            politica,
            v => {
                politica = v;
                calcola();
                q.mostra();
            }
        ),
        corsaQ = q.corsa('durata di un turno', quanto, { min: 1, max: 8, al: v => ((quanto = v), calcola()) }),
        righe = el('tbody'),
        tavola = el(
            'table',
            { class: 'lab-righe stretta' },
            el(
                'thead',
                {},
                el(
                    'tr',
                    {},
                    ['processo', 'lavoro', 'attesa', 'risposta', 'totale'].map(t => el('th', { scope: 'col' }, t))
                )
            ),
            righe
        );
    q.comandi.append(campo);
    q.aggiungi(el('div', { class: 'lab-scorre' }, tavola));
    calcola();

    function disegna() {
        const { tratti, esiti, medie, cambi, fine } = esito,
            n = esiti.length,
            W = (LARGO - X0 - 12) / fine,
            X = t => X0 + t * W,
            y = k => 14 + k * RIGO,
            ogni = fine > 24 ? 5 : fine > 12 ? 2 : 1;
        corsaQ.nodo.hidden = politica !== 'giro';
        righe.replaceChildren(
            ...esiti.map(e =>
                el(
                    'tr',
                    {},
                    [e.nome, e.durata, e.attesa, e.risposta, e.giro].map((v, k) =>
                        el('td', { class: k === 2 ? 'forte' : '' }, String(v))
                    )
                )
            )
        );
        q.conti([
            ['attesa media', numero(medie.attesa, 2)],
            ['prima risposta, in media', numero(medie.risposta, 2)],
            ['cambi di processo', String(cambi)]
        ]);
        return {
            figura: [
                Array.from({ length: Math.floor(fine / ogni) + 1 }, (_, k) => [
                    sv('line', { x1: X(k * ogni), y1: 10, x2: X(k * ogni), y2: y(n) - 6, class: 'fine' }),
                    sv('text', { x: X(k * ogni), y: y(n) + 12, class: 'tacca' }, k * ogni)
                ]),
                esiti.map((e, k) => [
                    sv('text', { x: 22, y: y(k) + 21, class: 'nome-rigo' }, e.nome),
                    sv('rect', {
                        x: X(e.arrivo),
                        y: y(k) + 11,
                        width: X(e.fine) - X(e.arrivo),
                        height: 9,
                        rx: 4,
                        class: 'linea-attesa'
                    }),
                    sv('path', { d: `M${X(e.arrivo)} ${y(k) + 2}v27`, class: 'arrivo' })
                ]),
                tratti.map(t => {
                    if (!t.nome) return null;
                    const k = esiti.findIndex(e => e.nome === t.nome);
                    return sv('rect', {
                        x: X(t.da) + 0.8,
                        y: y(k),
                        width: X(t.a) - X(t.da) - 1.6,
                        height: 31,
                        rx: 5,
                        class: `lavoro tinta-${k % 6}`
                    });
                })
            ],
            alto: y(n) + 24,
            bene: false,
            frase: {
                arrivo: 'Chi arriva prima finisce prima, e chi ha poco da fare aspetta anche i lavori lunghi.',
                breve: 'Fra chi è pronto passa il lavoro più breve, e chi ha cominciato finisce.',
                resto: 'Un arrivo con meno lavoro davanti prende il posto subito: è l’attesa media più piccola possibile.',
                giro: `Ognuno lavora al più ${quanto} e torna in fondo alla fila: tutti cominciano presto, e finiscono più tardi.`
            }[politica]
        };
    }
    return {
        disegna,
        riparti() {
            ({ politica, quanto } = conf);
            campo.querySelector('select').value = politica;
            corsaQ.scrivi(quanto);
            calcola();
        },
        stato: () => ({ politica, quanto, medie: esito.medie, cambi: esito.cambi })
    };
}
