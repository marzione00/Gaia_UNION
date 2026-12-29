/** Laboratorio «Esecuzione di un programma» (3.10.0): un piccolo Python eseguito una riga alla volta. Si vedono i nomi, gli oggetti a cui
 * puntano, le funzioni aperte, quante volte agisce ogni riga e, se promessa, una proprietà del ciclo. Il codice si riscrive. */
import { eseguiPassi } from '../algoritmi.js';
import { el, pulsante } from './comune.js';
import { memoria } from './programma/disegno.js';
import { racconta } from './programma/racconto.js';
import { quadro } from './quadro.js';

const SOMMA = ['dati = [4, 7, 1]', 'somma = 0', 'for x in dati:', '    somma = somma + x', 'print(somma)'];
const strumento = {
    titolo: 'Esecuzione di un programma, riga per riga',
    predefiniti: { codice: SOMMA, invariante: null, visite: false, passo: 0 },
    apri(q) {
        let corsa = null,
            righe = [];
        const P = q.passi({ ritmo: 1000, nome: 'Righe eseguite' }),
            lista = el('ol', { class: 'lab-codice' }),
            avviso = el('p', { class: 'lab-avviso', role: 'alert' }),
            campo = el('textarea', {
                class: 'lab-editor',
                rows: 10,
                spellcheck: 'false',
                autocapitalize: 'off',
                'aria-label': 'Programma da eseguire'
            }),
            uscita = el('p', { class: 'lab-uscita' });
        q.aggiungi(lista);
        q.aggiungi(uscita);
        q.aggiungi(
            el(
                'details',
                { class: 'lab-altro' },
                el('summary', {}, 'Cambia il programma'),
                campo,
                el(
                    'div',
                    { class: 'lab-riga' },
                    pulsante('Esegui', () => prova(campo.value.trimEnd().split('\n'), true))
                ),
                avviso
            ),
            'sotto'
        );

        /** Esegue un programma nuovo; se è scritto male resta quello di prima e si dice quale riga rivedere. */
        function prova(codice, mostra) {
            const { invariante } = q.conf;
            try {
                corsa = eseguiPassi(codice, { invariante });
            } catch (e) {
                avviso.textContent = e.riga
                    ? `Riga ${e.riga}, da rivedere: ${e.message}.`
                    : `Da rivedere: ${e.message}.`;
                return;
            }
            avviso.textContent = '';
            righe = corsa.righe.map((r, k) =>
                el(
                    'li',
                    {},
                    el('code', {}, r || ' '),
                    q.conf.visite && corsa.conta[k + 1] && el('span', { class: 'visite' }, `× ${corsa.conta[k + 1]}`)
                )
            );
            lista.replaceChildren(...righe);
            P.nuovi(corsa.passi.length, mostra ? 0 : Math.min(q.conf.passo, corsa.passi.length - 1));
            if (mostra) q.mostra();
        }
        const leggi = () => {
            const { codice } = q.conf;
            campo.value = codice.join('\n');
            campo.rows = Math.min(20, codice.length + 2);
            prova(codice, false);
        };
        leggi();

        return {
            disegna() {
                const p = corsa.passi[P.i],
                    ultimo = P.i === corsa.passi.length - 1;
                righe.forEach((r, k) => r.classList.toggle('qui', k + 1 === p.riga));
                uscita.textContent = p.uscita ? `Scritto a video: ${p.uscita.trimEnd().replaceAll('\n', ' ⏎ ')}` : '';
                q.conti([]);
                return {
                    ...memoria(p, corsa.passi[P.i - 1]),
                    bene: ultimo && !corsa.guasto && !corsa.sospesa,
                    frase:
                        ultimo && corsa.sospesa
                            ? 'Dopo seicento passi il programma gira ancora: la dimostrazione si ferma qui.'
                            : racconta(corsa, P.i, q.conf.invariante)
                };
            },
            riparti: leggi,
            stato: () => ({
                passo: P.i,
                quanti: corsa.passi.length,
                uscita: corsa.uscita,
                conta: corsa.conta,
                guasto: corsa.guasto
            })
        };
    }
};

export function crea(radice, configurazione = {}) {
    const { chiudi, stato } = quadro(radice, strumento, configurazione, {
        classe: 'lab-programma',
        alto: 200,
        scelte: 'Programma'
    });
    return { chiudi, stato };
}
