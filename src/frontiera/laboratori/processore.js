/** Laboratorio «Processore» (3.9.0): un programma in assembly x86-64 eseguito un'istruzione alla volta. A sinistra i registri,
 * i segnalatori, i dati e la pila; a destra il codice, che si può riscrivere. */
import { esegui, REGISTRI } from '../sistemi.js';
import { el, pulsante } from './comune.js';
import { macchina } from './processore/disegno.js';
import { racconta } from './processore/racconto.js';
import { quadro } from './quadro.js';

const FATTORIALE = [
    'mov rdi, 5        # il numero',
    'mov rax, 1        # il prodotto',
    'ciclo:',
    'imul rax, rdi',
    'dec rdi',
    'cmp rdi, 1',
    'jg ciclo          # ancora, se rdi > 1'
];
const strumento = {
    titolo: 'Processore: esecuzione delle istruzioni',
    predefiniti: { codice: FATTORIALE, registri: {}, passo: 0 },
    apri(q) {
        let corsa = null,
            righe = [];
        const P = q.passi({ ritmo: 900, nome: 'Istruzioni eseguite' }),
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
                    pulsante('Esegui', () => prova(campo.value.split('\n'), true))
                ),
                avviso
            ),
            'sotto'
        );

        /** Esegue un programma nuovo; se è scritto male resta quello di prima e si dice che cosa non torna. */
        function prova(codice, mostra) {
            try {
                corsa = esegui(codice, { registri: q.conf.registri });
            } catch (e) {
                avviso.textContent = `Da rivedere: ${e.message}.`;
                return;
            }
            avviso.textContent = '';
            righe = corsa.programma.righe.map(r => el('li', {}, el('code', {}, r || ' ')));
            lista.replaceChildren(...righe);
            P.nuovi(corsa.passi.length, mostra ? 0 : Math.min(q.conf.passo, corsa.passi.length - 1));
            if (mostra) q.mostra();
        }
        const leggi = () => {
            const codice = q.conf.codice;
            campo.value = codice.join('\n');
            campo.rows = Math.min(22, codice.length + 2);
            prova(codice, false);
        };
        leggi();

        return {
            disegna() {
                const p = corsa.passi[P.i],
                    prima = corsa.passi[P.i - 1],
                    ultimo = P.i === corsa.passi.length - 1;
                righe.forEach((r, k) => r.classList.toggle('qui', k === p.prossima));
                uscita.textContent = p.uscita ? `Scritto a video: ${p.uscita}` : '';
                q.conti([]);
                return {
                    ...macchina(corsa, p, prima),
                    bene: ultimo && !corsa.guasto && !corsa.sospeso,
                    frase:
                        ultimo && corsa.guasto
                            ? `La macchina si ferma: ${corsa.guasto}.`
                            : ultimo && corsa.sospeso
                              ? 'Dopo quattrocento istruzioni il programma gira ancora: la dimostrazione si ferma qui.'
                              : racconta(p, prima)
                };
            },
            riparti: leggi,
            stato: () => ({
                passo: P.i,
                quanti: corsa.passi.length,
                registri: Object.fromEntries(REGISTRI.map(r => [r, String(BigInt.asIntN(64, corsa.passi[P.i].r[r]))]))
            })
        };
    }
};

export function crea(radice, configurazione = {}) {
    const { chiudi, stato } = quadro(radice, strumento, configurazione, {
        classe: 'lab-processore',
        alto: 380,
        scelte: 'Programma'
    });
    return { chiudi, stato };
}
