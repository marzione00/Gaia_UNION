/** La tabella di una struttura finita: un colore per elemento, le potenze di un elemento in risalto, le righe raccolte in
 * classi laterali. */
import { assiomi, generato, inversoIn, laterali, potenze, struttura } from '../../discreta.js';
import { casella, sv } from '../comune.js';
import { LARGO, toccato } from '../piano.js';

export const titolo = 'Tabella di una struttura: sottogruppi e classi';
/** I nomi delle strutture sono quelli di `struttura()` in discreta/gruppi.js. */
export const predefiniti = { struttura: 'Z6+', scelto: 2, classi: false };

const MARGINE = 46;

export function apri(q) {
    const { conf } = q;
    let G = struttura(conf.struttura),
        { scelto, classi } = conf;
    const corsaE = q.corsa('elemento scelto', scelto, {
        min: 0,
        max: 15,
        scritto: v => G.nomi[Math.min(v, G.n - 1)],
        al: v => {
            scelto = Math.min(v, G.n - 1);
            corsaE.scrivi(scelto);
        }
    });
    const spunta = casella('Raccogli in classi laterali', classi, x => {
        classi = x;
        q.mostra();
    });
    q.comandi.append(spunta);
    // nella tabella c'è posto per nomi corti: 101 sta per x² + 1
    const sigla = x => (G.sigle || G.nomi)[x];
    const lato = () => (LARGO - MARGINE - 8) / G.n;

    /** L'ordine in cui scrivere gli elementi: come sono, oppure una classe laterale dopo l'altra. */
    const fila = H => (classi && H ? laterali(G, H).flat() : Array.from({ length: G.n }, (_, k) => k));

    function disegna() {
        const A = assiomi(G),
            gruppo = A.neutro !== null && A.inversi,
            H = gruppo ? generato(G, [scelto]) : null,
            ordineElementi = fila(H),
            l = lato(),
            parte = gruppo && classi ? laterali(G, H) : null,
            tinta = x => (parte ? parte.findIndex(c => c.includes(x)) % 6 : x % 6),
            corpo = Math.min(19, l * 0.38),
            testo = (x, y, s, classe) =>
                sv(
                    'text',
                    {
                        x: x.toFixed(1),
                        y: (y + corpo * 0.35).toFixed(1),
                        class: classe,
                        style: `font-size:${corpo.toFixed(1)}px`
                    },
                    s
                ),
            centro = k => MARGINE + (k + 0.5) * l,
            via = gruppo ? potenze(G, scelto) : [];
        q.conti([
            ['elementi', String(G.n)],
            ['elemento neutro', A.neutro === null ? 'manca' : G.nomi[A.neutro]],
            [
                'inversi',
                gruppo
                    ? `quello di ${G.nomi[scelto]} è ${G.nomi[inversoIn(G, scelto)]}`
                    : `${G.nomi[A.senzaInverso]} è senza`
            ],
            ['commutativa', A.commutativa ? 'sì' : 'no'],
            ...(gruppo
                ? [
                      ['ripetendo l’elemento scelto', via.map(x => G.nomi[x]).join(', ')],
                      ['classi laterali', `${G.n / H.length} da ${H.length}`]
                  ]
                : [])
        ]);
        return {
            toccato: { valori: toccato },
            figura: [
                ...ordineElementi.flatMap((x, k) => [
                    testo(centro(k), MARGINE / 2, sigla(x), x === scelto ? 'capo scelto' : 'capo'),
                    testo(MARGINE / 2, centro(k), sigla(x), x === scelto ? 'capo scelto' : 'capo')
                ]),
                ...ordineElementi.flatMap((a, i) =>
                    ordineElementi.map((b, j) => {
                        const c = G.op(a, b);
                        return [
                            sv('rect', {
                                x: (MARGINE + j * l + 0.7).toFixed(1),
                                y: (MARGINE + i * l + 0.7).toFixed(1),
                                width: (l - 1.4).toFixed(1),
                                height: (l - 1.4).toFixed(1),
                                rx: 2,
                                class: `cella-op tinta-${tinta(c)}${gruppo && !parte && !H.includes(c) ? ' pallida' : ''}`
                            }),
                            G.n <= 12 && testo(centro(j), centro(i), sigla(c), 'dentro')
                        ];
                    })
                )
            ],
            bene: gruppo && H.length === G.n,
            frase: !gruppo
                ? `Con questa operazione ${G.nomi[A.senzaInverso]} è senza inverso: la struttura non è un gruppo.`
                : H.length === G.n
                  ? `Ripetendo ${G.nomi[scelto]} si ottengono tutti i ${G.n} elementi: il gruppo è ciclico e questo è un generatore.`
                  : `Ripetendo ${G.nomi[scelto]} si resta in un sottogruppo di ${H.length} elementi, e ${H.length} divide ${G.n}.`
        };
    }
    return {
        disegna,
        riparti() {
            G = struttura(conf.struttura);
            ({ scelto, classi } = conf);
            spunta.querySelector('input').checked = classi;
            corsaE.scrivi(scelto);
        },
        tocca([x, y]) {
            // si sceglie l'elemento toccato: in testa a una riga o a una colonna, oppure il risultato in una casella
            const l = lato(),
                [j, i] = [Math.floor((x - MARGINE) / l), Math.floor((y - MARGINE) / l)],
                A = assiomi(G),
                f = fila(A.inversi ? generato(G, [scelto]) : null);
            if (j >= G.n || i >= G.n || (i < 0 && j < 0)) return;
            scelto = i < 0 ? f[j] : j < 0 ? f[i] : G.op(f[i], f[j]);
            corsaE.scrivi(scelto);
        },
        stato: () => ({ struttura: conf.struttura, scelto, ...assiomi(G) })
    };
}
