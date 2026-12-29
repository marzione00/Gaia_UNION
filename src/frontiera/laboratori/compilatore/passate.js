/** Le passate di un compilatore su un tratto di codice: ciascuna cambia le righe e lascia intatto il risultato, che si ricalcola
 * ogni volta con gli stessi ingressi. */
import { leggiProgramma } from '../../algoritmi.js';
import { eseguiTratto, finoInFondo, operazioni, passata, scriviRiga, treIndirizzi } from '../../software.js';
import { el, pulsante } from '../comune.js';
import { scritto } from './scritto.js';

export const titolo = 'Ottimizzazione del codice: passate successive';
export const predefiniti = {
    codice: ['ora = 60 * 60', 'a = x * ora', 'b = ora * x', 'c = b * 2 + 0', 'prova = a - b', 'y = a + c'],
    valori: { x: 3 },
    escono: ['y'],
    fatte: []
};
const NOMI = {
    propaga: 'Copia i valori noti',
    piega: 'Calcola i numeri',
    semplifica: 'Usa l’algebra',
    riprendi: 'Riprendi i calcoli già fatti',
    pota: 'Togli ciò che nessuno legge'
};

export function apri(q) {
    const { conf } = q;
    let storia, dopo;
    const tabella = q.aggiungi(el('div', { class: 'lab-due-colonne' }), 'sotto'),
        tasti = q.aggiungi(el('div', { class: 'lab-bottoni passate' })),
        ora = () => storia.at(-1).righe,
        applica = nome => {
            const prima = ora(),
                righe = nome === 'tutte' ? finoInFondo(prima, conf.escono) : passata(nome, prima, conf.escono);
            dopo = { nome, uguale: JSON.stringify(prima) === JSON.stringify(righe) };
            if (!dopo.uguale) storia.push({ nome, righe });
        },
        mio = scritto('Righe da migliorare', testo => {
            prepara(testo.split('\n'));
            q.mostra();
        });
    tasti.append(
        ...Object.entries(NOMI).map(([k, t]) =>
            pulsante(t, () => {
                applica(k);
                q.mostra();
            })
        )
    );
    q.comandi.append(
        pulsante('Tutte, finché niente cambia', () => {
            applica('tutte');
            q.mostra();
        }),
        pulsante('Annulla', () => {
            if (storia.length > 1) storia.pop();
            dopo = null;
            q.mostra();
        }),
        pulsante('Da capo', () => {
            storia = storia.slice(0, 1);
            dopo = null;
            q.mostra();
        })
    );
    q.aggiungi(mio.nodo, 'sotto');
    function prepara(righe) {
        const tre = treIndirizzi(leggiProgramma(righe.join('\n')));
        eseguiTratto(tre, conf.valori);
        storia = [{ nome: null, righe: tre }];
        dopo = null;
    }
    function parti() {
        mio.metti(conf.codice.join('\n'));
        prepara(conf.codice);
        conf.fatte.forEach(applica);
    }
    parti();
    const elencoRighe = (nome, righe, prima) => {
        const vecchie = new Set(prima?.map(scriviRiga));
        return el(
            'div',
            {},
            el('p', { class: 'nome-filo' }, nome),
            el(
                'ol',
                { class: 'lab-codice' },
                righe.map(r => {
                    const t = scriviRiga(r);
                    return el('li', { class: prima && !vecchie.has(t) ? 'cambiata' : '' }, el('code', {}, t));
                })
            )
        );
    };
    return {
        disegna() {
            const partenza = storia[0].righe,
                prima = storia.at(-2)?.righe,
                esce = righe =>
                    conf.escono
                        .map(n => `${n} = ${String(eseguiTratto(righe, conf.valori)[n]).replace('-', '−')}`)
                        .join(', '),
                ingressi = Object.entries(conf.valori)
                    .map(([n, v]) => `${n} = ${v}`)
                    .join(', ');
            tabella.replaceChildren(
                elencoRighe('all’inizio', partenza),
                elencoRighe(
                    storia.length > 1
                        ? `dopo ${storia.length - 1} ${storia.length === 2 ? 'passata' : 'passate'}`
                        : 'adesso',
                    ora(),
                    prima
                )
            );
            q.conti([
                ['righe', `${ora().length} (erano ${partenza.length})`],
                ['operazioni', `${operazioni(ora())} (erano ${operazioni(partenza)})`],
                [`con ${ingressi}`, esce(ora())]
            ]);
            const fine = JSON.stringify(finoInFondo(ora(), conf.escono)) === JSON.stringify(ora());
            return {
                figura: null,
                bene: fine && storia.length > 1,
                frase: !dopo
                    ? `Dopo questo tratto serve soltanto ${conf.escono.join(', ')}. Scegli una passata: il risultato deve restare lo stesso.`
                    : dopo.uguale
                      ? fine
                          ? 'Questa passata non trova niente, e nemmeno le altre: il codice è arrivato in fondo.'
                          : 'Questa passata non trova niente da fare adesso. Un’altra potrebbe prepararle il terreno.'
                      : fine
                        ? `Il codice è arrivato in fondo: da ${partenza.length} righe a ${ora().length}, con lo stesso risultato.`
                        : 'Le righe accese sono cambiate, il risultato è lo stesso. Che cosa si può fare ancora?'
            };
        },
        riparti: parti,
        stato: () => ({
            righe: ora().map(scriviRiga),
            passate: storia.length - 1,
            operazioni: operazioni(ora()),
            esce: conf.escono.map(n => eseguiTratto(ora(), conf.valori)[n])
        })
    };
}
