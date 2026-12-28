/** Un programma con i comandi di Qiskit che si riscrive e si esegue qui: a sinistra il circuito che costruisce, a destra che cosa
 * si legge misurandolo. */
import { etichetta, finale, misura, probabilita } from '../../circuiti.js';
import { leggiQiskit, profondita } from '../../quantistica.js';
import { el, pulsante, sv } from '../comune.js';
import { percento } from '../punti.js';
import { altezzaSchema, schema } from '../registro/schema.js';

export const titolo = 'Esecuzioni: un programma che scrive un circuito';
export const predefiniti = {
    codice: ['qc = QuantumCircuit(2)', 'qc.h(1)', 'qc.cx(1, 0)', 'qc.measure_all()'],
    colpi: 1000
};

export function apri(q) {
    const { conf } = q;
    let letto = leggiQiskit(['qc = QuantumCircuit(1)']),
        seme = 1;
    const campo = el('textarea', {
            class: 'lab-editor',
            rows: 8,
            spellcheck: 'false',
            autocapitalize: 'off',
            'aria-label': 'Programma con i comandi di Qiskit'
        }),
        avviso = el('p', { class: 'lab-avviso', role: 'alert' }),
        uscita = el('p', { class: 'lab-uscita' });
    /** Esegue il testo. Con uno sbaglio resta il circuito di prima, e si dice quale riga rivedere. */
    const esegui = () => {
        let nuovo;
        try {
            nuovo = leggiQiskit(campo.value.trimEnd().split('\n'));
        } catch (e) {
            nuovo = { guasto: { riga: e.riga, motivo: e.message } };
        }
        const { guasto } = nuovo;
        if (guasto || !nuovo.circuito) {
            avviso.textContent = guasto
                ? `${guasto.riga ? `Riga ${guasto.riga}, da` : 'Da'} rivedere: ${guasto.motivo}.`
                : 'Il programma non costruisce nessun circuito.';
            return false;
        }
        avviso.textContent = '';
        letto = nuovo;
        uscita.textContent = nuovo.uscita ? `Scritto a video: ${nuovo.uscita.trimEnd().replaceAll('\n', ' ⏎ ')}` : '';
        return true;
    };
    const parti = () => {
        campo.value = conf.codice.join('\n');
        campo.rows = Math.min(14, conf.codice.length + 2);
        esegui();
    };
    parti();
    q.aggiungi(
        el(
            'div',
            {},
            campo,
            el(
                'div',
                { class: 'lab-riga' },
                pulsante('Esegui il programma', () => {
                    if (esegui()) q.mostra();
                }),
                pulsante(`Altre ${conf.colpi} esecuzioni`, () => {
                    seme++;
                    q.mostra();
                })
            ),
            avviso,
            uscita
        ),
        'sotto'
    );
    return {
        disegna() {
            const C = letto.circuito,
                s = finale(C),
                P = probabilita(s),
                conti = letto.misure.length ? misura(s, conf.colpi, seme) : null,
                possibili = P.filter(p => p > 1e-9).length,
                vive = P.map((p, i) => i)
                    .filter(i => P[i] > 1e-9)
                    .toSorted((a, b) => P[b] - P[a] || a - b)
                    .slice(0, 8)
                    .toSorted((a, b) => a - b),
                passo = Math.min(34, 190 / C.n),
                alto = Math.max(altezzaSchema(C.n, passo), 52 + 26 * vive.length + (possibili > 8 ? 20 : 0));
            q.conti([
                ['qubit', String(C.n)],
                ['porte', String(C.porte.length)],
                ['profondità', String(profondita(C))],
                ['risultati possibili', String(possibili)]
            ]);
            return {
                figura: [
                    schema(C, { a: 250, passo, ket: false, stretto: 36 }),
                    sv('text', { x: 268, y: 20, class: 'tacca sinistra' }, 'esito, quota, conteggio'),
                    ...vive.flatMap((i, k) => {
                        const y = 34 + 26 * k;
                        return [
                            sv('text', { x: 322, y: y + 13, class: 'tacca destra cifre-q' }, etichetta(C.n, i)),
                            sv('rect', { x: 328, y, width: 60, height: 18, rx: 3, class: 'corsia-q' }),
                            sv('rect', { x: 328, y, width: 60 * P[i], height: 18, rx: 3, class: 'barra-q uno' }),
                            sv(
                                'text',
                                { x: 394, y: y + 13, class: 'tacca sinistra' },
                                conti ? `${percento(P[i], 0)}  ${conti[i]}` : percento(P[i], 0)
                            )
                        ];
                    }),
                    possibili > 8
                        ? sv('text', { x: 268, y: 258, class: 'tacca sinistra' }, `e altri ${possibili - 8}`)
                        : null
                ],
                alto,
                frase: conti
                    ? `Il programma ha costruito il circuito, e il simulatore lo ha eseguito ${conf.colpi} volte.`
                    : 'Il programma ha costruito il circuito. Senza measure le esecuzioni non danno conteggi.'
            };
        },
        riparti: parti,
        stato: () => ({
            qubit: letto.circuito.n,
            porte: letto.circuito.porte.length,
            avviso: avviso.textContent,
            quote: probabilita(finale(letto.circuito))
        })
    };
}
