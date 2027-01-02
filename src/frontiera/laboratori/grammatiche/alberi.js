/** Tutti gli alberi di una parola: se sono più d'uno la grammatica è ambigua, e il valore può cambiare. */
import { alberi, leggiGrammatica, pezziDi, scriviRegola, valoreDi } from '../../teorica.js';
import { numero } from '../../calcolo.js';
import { campoParola, disegnaAlbero, elencoRegole } from './disegno.js';

export const titolo = 'Ambiguità: alberi di derivazione di una parola';
export const predefiniti = { regole: ['E -> E + E | E · E | 1 | 2 | 3'], parola: '1+2·3', valori: true };
const MASSIMO = 60;

export function apri(q) {
    const { conf } = q;
    let G,
        tutti,
        parola = conf.parola,
        elenco = null;
    const P = q.passi({ ritmo: 1600, nome: 'Alberi trovati' }),
        casella = campoParola('Parola', parola, v => {
            parola = v;
            cerca();
            q.mostra();
        });
    q.comandi.append(casella.nodo);
    function cerca() {
        const pezzi = pezziDi(G, parola);
        tutti = pezzi.length > 13 ? null : alberi(G, pezzi, MASSIMO);
        P.nuovi(tutti?.length || 1);
    }
    function parti() {
        G = leggiGrammatica(conf.regole);
        ({ parola } = conf);
        casella.campo.value = parola;
        elenco?.nodo.remove();
        elenco = elencoRegole(G, scriviRegola);
        q.aggiungi(elenco.nodo);
        cerca();
    }
    parti();
    const valori = () => [...new Set(tutti.map(valoreDi))];
    return {
        disegna() {
            if (!tutti?.length)
                return {
                    figura: null,
                    frase: tutti
                        ? 'Nessun albero ricava questa parola: è fuori dal linguaggio.'
                        : 'Una parola così lunga ha troppi alberi da cercare: accorciala.'
                };
            const a = tutti[P.i],
                quanti = tutti.length,
                v = conf.valori ? valori() : [];
            q.conti([
                ['alberi', quanti >= MASSIMO ? `almeno ${MASSIMO}` : String(quanti)],
                ...(conf.valori ? [['valore di questo albero', numero(valoreDi(a))]] : [])
            ]);
            return {
                ...disegnaAlbero(a),
                bene: quanti === 1,
                frase:
                    quanti === 1
                        ? 'Un albero solo: questa parola si legge in un modo.'
                        : conf.valori && v.length > 1
                          ? `Albero ${P.i + 1} di ${quanti}: qui il conto fa ${numero(valoreDi(a))}. Fra tutti gli alberi i valori sono ${v
                                .slice(0, 6)
                                .map(x => numero(x))
                                .join(', ')}.`
                          : `Albero ${P.i + 1} di ${quanti}: la grammatica è ambigua.`
            };
        },
        riparti: parti,
        stato: () => ({ parola, quanti: tutti?.length ?? 0, valori: conf.valori && tutti ? valori() : [] })
    };
}
