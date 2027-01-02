/** Un albero di ricerca che cresce una chiave alla volta, con o senza le rotazioni che lo tengono basso. */
import { altezza, cammini, cresci, discesa, inFila } from '../../algoritmi.js';
import { numero } from '../../calcolo.js';
import { casella } from '../comune.js';
import { albero } from './disegno.js';

export const titolo = 'Albero di ricerca: inserimento e bilanciamento';
export const predefiniti = { chiavi: [50, 30, 70, 20, 40, 60, 80], pari: false, cerca: null, passo: undefined };

export function apri(q) {
    const { conf } = q;
    let { pari, cerca } = conf;
    const P = q.passi({ ritmo: 1100, nome: 'Chiavi inserite' }),
        spunta = casella('si tiene in pari', pari, v => {
            pari = v;
            q.mostra();
        });
    q.comandi.append(spunta);
    P.nuovi(conf.chiavi.length + 1, conf.passo ?? conf.chiavi.length);

    function frase(p, trovata, strada) {
        if (!p) return 'L’albero è vuoto. La prima chiave farà da radice.';
        if (cerca !== null)
            return trovata
                ? `La chiave ${cerca} è trovata. Nodi letti: ${strada.length}, e a ogni nodo si è abbandonato un intero ramo.`
                : `La chiave ${cerca} manca. Nodi letti: ${strada.length}, poi il ramo in cui starebbe è vuoto.`;
        const [g] = p.giri;
        if (!g) return `La chiave ${p.chiave} scende fino al suo posto. Confronti fatti: ${p.strada.length}.`;
        const verso = g.verso === 'destra' ? 'verso destra' : 'verso sinistra';
        return g.doppia
            ? `Entrata la chiave ${p.chiave}, il nodo ${g.attorno} pendeva di due piani: due rotazioni, l’ultima ${verso}, lo rimettono in pari.`
            : `Entrata la chiave ${p.chiave}, il nodo ${g.attorno} pendeva di due piani: una rotazione ${verso} lo rimette in pari.`;
    }
    function disegna() {
        const corsa = cresci(conf.chiavi, pari),
            p = corsa[P.i - 1],
            radice = p?.radice ?? null,
            strada = cerca === null ? [] : discesa(radice, cerca),
            trovata = strada.at(-1) === cerca && cerca !== null,
            quante = inFila(radice).length;
        const classe = k => {
                if (cerca !== null) return k === cerca ? 'trovato' : strada.includes(k) ? 'qui' : '';
                return k === p?.chiave ? 'nuovo' : p?.giri.some(g => g.attorno === k) ? 'girato' : '';
            },
            A = albero(radice, { classe });
        q.conti([
            ['chiavi', String(quante)],
            ['piani', String(altezza(radice))],
            ['confronti per trovarne una, in media', quante ? numero(cammini(radice) / quante, 2) : '0'],
            [
                'rotazioni fatte finora',
                String(corsa.slice(0, P.i).reduce((s, x) => s + x.giri.reduce((t, g) => t + (g.doppia ? 2 : 1), 0), 0))
            ]
        ]);
        return {
            figura: A.figura,
            alto: A.basso + 30,
            bene: trovata,
            frase: frase(p, trovata, strada),
            toccato: {
                valori(svg, evento) {
                    const m = new DOMPoint(evento.clientX, evento.clientY).matrixTransform(
                            svg.getScreenCTM().inverse()
                        ),
                        n = A.nodi.find(x => Math.hypot(x.x - m.x, x.y - m.y) < A.raggio + 6);
                    return { k: n?.n.k ?? null };
                }
            }
        };
    }
    return {
        disegna,
        riparti() {
            ({ pari, cerca } = conf);
            spunta.querySelector('input').checked = pari;
            P.nuovi(conf.chiavi.length + 1, conf.passo ?? conf.chiavi.length);
        },
        /** Toccando un nodo se ne segue la ricerca; toccando altrove si torna alla crescita. */
        tocca({ k }) {
            cerca = k === cerca ? null : k;
        },
        stato: () => ({ pari, cerca, piani: altezza(cresci(conf.chiavi, pari)[P.i - 1]?.radice) })
    };
}
