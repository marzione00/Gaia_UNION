/** Un programma come una tabella, un tipo per riga e un'operazione per colonna. I file raccolgono le caselle per righe oppure per
 * colonne, e da questo dipende che cosa si riapre quando arriva qualcosa di nuovo. */
import { aggiunta } from '../../software.js';
import { pulsante, scelta, sv } from '../comune.js';
import { LARGO } from '../piano.js';

export const titolo = 'Costo di un’estensione: tipi e operazioni';
export const predefiniti = {
    tipi: ['cerchio', 'quadrato', 'triangolo', 'rombo', 'trapezio', 'ellisse'],
    operazioni: ['area', 'disegna', 'sposta', 'salva', 'stampa', 'ruota'],
    partenza: [2, 2],
    stile: 'classi'
};
const [SINISTRA, SOPRA, RIGA] = [98, 44, 42];

export function apri(q) {
    const { conf } = q;
    let nt, no, stile, storia, ultimo;
    const quale = scelta(
        'Un file per ogni',
        [
            ['classi', 'tipo (classi)'],
            ['funzioni', 'operazione (funzioni)']
        ],
        'classi',
        x => {
            stile = x;
            ricomincia();
            q.mostra();
        }
    );
    const cresci = che => () => {
        const [quanti, massimo] = che === 'tipo' ? [nt, conf.tipi.length] : [no, conf.operazioni.length];
        if (quanti === massimo) ultimo = { pieno: true };
        else {
            const a = aggiunta(stile, che, { tipi: nt, operazioni: no });
            if (che === 'tipo') nt++;
            else no++;
            storia.nuovi += a.nuovi;
            storia.riaperti += a.riaperti;
            ultimo = { che, ...a };
        }
        q.mostra();
    };
    q.comandi.append(
        quale,
        pulsante('Aggiungi un tipo', cresci('tipo')),
        pulsante('Aggiungi un’operazione', cresci('operazione')),
        pulsante('Da capo', () => {
            ricomincia();
            q.mostra();
        })
    );
    function ricomincia() {
        [nt, no] = conf.partenza;
        storia = { nuovi: 0, riaperti: 0 };
        ultimo = null;
    }
    function parti() {
        ({ stile } = conf);
        quale.querySelector('select').value = stile;
        ricomincia();
    }
    parti();
    return {
        disegna() {
            const largo = Math.min(88, (LARGO - SINISTRA - 8) / no),
                X = c => SINISTRA + c * largo,
                Y = r => SOPRA + r * RIGA,
                classi = stile === 'classi',
                nuova = (r, c) => ultimo && !ultimo.pieno && (ultimo.che === 'tipo' ? r === nt - 1 : c === no - 1),
                quanti = classi ? nt : no;
            q.conti([
                ['file nuovi', String(storia.nuovi)],
                ['file riaperti', String(storia.riaperti)]
            ]);
            const cornici = Array.from({ length: quanti }, (_, k) => {
                const appena = ultimo && !ultimo.pieno && ultimo.nuovi && k === quanti - 1,
                    riaperto = ultimo && !ultimo.pieno && ultimo.riaperti,
                    base = classi
                        ? { x: 6, y: Y(k) + 1, width: X(no) - 4, height: RIGA - 4 }
                        : { x: X(k) + 1, y: 10, width: largo - 3, height: Y(nt) - 10 };
                return sv('rect', {
                    ...base,
                    rx: 9,
                    class: `file-codice ${appena ? 'nuovo' : riaperto ? 'riaperto' : ''}`
                });
            });
            return {
                figura: [
                    cornici,
                    conf.operazioni
                        .slice(0, no)
                        .map((o, c) => sv('text', { x: X(c) + largo / 2, y: 30, class: 'testata operazione' }, o)),
                    conf.tipi
                        .slice(0, nt)
                        .map((t, r) => sv('text', { x: 14, y: Y(r) + 25, class: 'didascalia tipo' }, t)),
                    Array.from({ length: nt * no }, (_, k) => [Math.floor(k / no), k % no]).map(([r, c]) =>
                        sv('rect', {
                            x: X(c) + 9,
                            y: Y(r) + 8,
                            width: largo - 19,
                            height: RIGA - 18,
                            rx: 5,
                            class: `pezzo-codice ${nuova(r, c) ? 'nuovo' : ''}`
                        })
                    )
                ],
                alto: Y(nt) + 14,
                bene: Boolean(ultimo?.nuovi),
                frase: !ultimo
                    ? `Ogni casella è un pezzo di codice, ogni cornice un file. Qui i file sono ${classi ? 'le righe' : 'le colonne'}: aggiungi qualcosa e guarda quali cornici si riaprono.`
                    : ultimo.pieno
                      ? 'La tabella è piena: ricomincia da capo.'
                      : ultimo.nuovi
                        ? `Un file nuovo con ${ultimo.caselle} pezzi, e i file di prima restano chiusi.`
                        : `Nessun file nuovo: i ${ultimo.caselle} pezzi vanno scritti in ${ultimo.riaperti} file che esistevano già.`
            };
        },
        riparti: parti,
        stato: () => ({ stile, tipi: nt, operazioni: no, ...storia })
    };
}
