/** Un testo scritto una parola alla volta: le ultime parole decidono le quote della prossima, la temperatura e i tagli
 * decidono come sceglierla. */
import { numero } from '../../calcolo.js';
import { dopo, filtra, inFila, parole, perplessita, scrivi, seguiti } from '../../neurali.js';
import { el, pulsante, sv } from '../comune.js';
import { percento } from '../punti.js';
import { aspetta, testo } from './testo.js';

export const titolo = 'Generazione di un testo: temperatura e tagli';
export const predefiniti = { contesto: 1, temperatura: 1, prime: 40, massa: 1, seme: 1, quante: 24 };
const modelli = new Map();
/** Il modello che guarda le ultime `contesto` parole, con la sua perplessità sul testo nuovo. */
export function modello({ visto, nuovo }, contesto) {
    if (!modelli.has(contesto)) {
        const M = seguiti(visto, contesto + 1);
        modelli.set(contesto, { M, perplessa: perplessita(M, parole(nuovo)) });
    }
    return modelli.get(contesto);
}

export function apri(q) {
    const { conf } = q;
    let { contesto, temperatura, prime, massa, seme } = conf;
    const P = q.passi({ ritmo: 450 }),
        cc = q.corsa('parole guardate indietro', contesto, { min: 1, max: 3, al: v => (contesto = v) }),
        ct = q.corsa('temperatura', temperatura, {
            min: 0.1,
            max: 2,
            passo: 0.1,
            scritto: v => numero(v, 1),
            al: v => (temperatura = v)
        }),
        cp = q.corsa('parole tenute, al massimo', prime, { min: 1, max: 40, al: v => (prime = v) }),
        cm = q.corsa('quota da raccogliere', massa, {
            min: 0.1,
            max: 1,
            passo: 0.05,
            scritto: v => percento(v, 0),
            al: v => (massa = v)
        }),
        pagina = q.aggiungi(el('p', { class: 'testo-scritto' }), 'sotto');
    P.nuovi(conf.quante + 1, conf.quante);
    q.comandi.append(
        pulsante('Un altro testo', () => {
            seme++;
            q.mostra();
        })
    );
    const conti = () => {
        const T = testo(q.mostra);
        if (!T) return null;
        const { M, perplessa } = modello(T, contesto),
            scelta = { temperatura, prime, massa },
            fila = scrivi(M, ['.'], conf.quante, { seme, ...scelta }),
            qui = fila.slice(0, P.i + 1),
            { voci, viste } = dopo(M, qui),
            quote = filtra(
                voci.map(v => v.p),
                scelta
            );
        return { fila, qui, voci, viste, quote, perplessa };
    };
    return {
        disegna() {
            const C = conti();
            if (!C) return aspetta();
            const { fila, qui, voci, viste, quote, perplessa } = C,
                presa = fila[P.i + 1],
                prime10 = voci.slice(0, 10),
                tenute = quote.filter(v => v > 0).length;
            pagina.textContent = `${inFila(qui.slice(1))} …`;
            q.conti([
                ['parole possibili qui', String(voci.length)],
                ['parole tenute dopo i tagli', String(tenute)],
                ['volte in cui questo inizio compare', String(viste)],
                ['perplessità su un testo nuovo', numero(perplessa, 0)]
            ]);
            return {
                figura: [
                    sv(
                        'text',
                        { x: 20, y: 22, class: 'tacca sinistra' },
                        `dopo «${inFila(qui.slice(-contesto))}», la parola che segue`
                    ),
                    ...prime10.flatMap(({ parola, p }, k) => [
                        sv(
                            'text',
                            { x: 128, y: 52 + k * 24, class: `tacca destra ${parola === presa ? 'nome-tappa' : ''}` },
                            parola
                        ),
                        sv('rect', {
                            x: 136,
                            y: 41 + k * 24,
                            width: Math.max(0.5, 240 * p).toFixed(1),
                            height: 6,
                            class: 'quota spento'
                        }),
                        sv('rect', {
                            x: 136,
                            y: 48 + k * 24,
                            width: Math.max(0.5, 240 * quote[k]).toFixed(1),
                            height: 8,
                            class: `quota ${parola === presa ? 'tre' : 'uno'}`
                        }),
                        sv(
                            'text',
                            { x: 142 + 240 * Math.max(p, quote[k]), y: 53 + k * 24, class: 'tacca sinistra' },
                            quote[k] ? percento(quote[k], 0) : 'tagliata'
                        )
                    ]),
                    sv(
                        'text',
                        { x: 20, y: 298, class: 'tacca sinistra' },
                        'sopra: quota contata nel testo; sotto: quota usata'
                    )
                ],
                alto: 308,
                frase:
                    voci.length === 1
                        ? 'Qui il testo offre una sola continuazione: il modello ricopia.'
                        : tenute === 1
                          ? 'Resta una parola sola: la scelta è obbligata.'
                          : `La parola si estrae a sorte fra ${tenute}, con le quote disegnate.`
            };
        },
        riparti() {
            ({ contesto, temperatura, prime, massa, seme } = conf);
            cc.scrivi(contesto);
            ct.scrivi(temperatura);
            cp.scrivi(prime);
            cm.scrivi(massa);
            P.nuovi(conf.quante + 1, conf.quante);
        },
        stato: () => {
            const C = conti();
            return {
                contesto,
                temperatura,
                prime,
                massa,
                passo: P.i,
                possibili: C?.voci.length,
                tenute: C?.quote.filter(v => v > 0).length,
                perplessa: C?.perplessa
            };
        }
    };
}
