/** Laboratorio «Successioni e serie» (3.7.0): i termini uno per uno, la fascia larga ε attorno al limite proposto e il primo
 * indice da cui nessun termine ne esce più. La stessa vista mostra le somme parziali di una serie. */
import { inTeX, leggi, soglia, termini } from '../analisi.js';
import { numero, numeroTeX } from '../calcolo.js';
import { casella, cornice, corsa, el, elenco, formula, numerico, PER_POTENZE, scelta, sv } from './comune.js';
import { LARGO, Piano } from './piano.js';

const QUANTI = [10, 20, 40, 80, 200, 500, 1000, 5000],
    /** Quanti termini si calcolano per cercare l'indice N, anche se se ne disegnano meno. */
    CALCOLATI = 20000,
    /** Fino a quanti termini si disegnano anche gli addendi, sotto le somme. */
    ADDENDI = 80,
    PREDEFINITI = { termine: '1/n', vista: 'termini', limite: 0, eps: 0.2, da: 1, quanti: 40 };

/** Nelle somme l'indice che corre si chiama k, perché n è quello dell'ultimo termine. */
function conIndiceK(A) {
    if (A.v === 'n') return { v: 'k' };
    if (!A.a) return A;
    return { ...A, a: conIndiceK(A.a), ...(A.b && { b: conIndiceK(A.b) }) };
}

/** La frase sotto il disegno. `N` è l'indice trovato, null se i valori escono sempre; `limite` null se è da scoprire. */
function frase({ somme, limite, eps, N, quanti, ultimo, fine }) {
    if (limite === null) {
        const dove = somme ? `Dopo ${quanti} termini la somma vale` : `Il termine di posto ${fine} vale`;
        return `${dove} ${numero(ultimo, 4)}. Aumenta il numero dei termini e guarda se si ferma.`;
    }
    const inizio = `Con ε = ${numero(eps, 4)}`;
    if (N === null)
        return somme
            ? `${inizio} le somme escono dalla fascia anche dopo ${CALCOLATI / 2} termini.`
            : `${inizio} i termini escono dalla fascia anche dopo ${CALCOLATI / 2} passi.`;
    return `${inizio}, da N = ${N} in poi ${somme ? 'tutte le somme calcolate restano' : 'tutti i termini calcolati restano'} nella fascia attorno a ${numero(limite, 4)}.`;
}

export function crea(radice, configurazione = {}) {
    const conf = { ...PREDEFINITI, ...configurazione },
        L = cornice(
            radice,
            conf.vista === 'somme'
                ? 'Serie numeriche: somme parziali'
                : 'Limite di una successione: verifica della definizione',
            'lab-successioni'
        ),
        disegno = sv('svg', { viewBox: `0 0 ${LARGO} 316`, class: 'lab-piano lab-legge', role: 'img' }),
        scritta = el('div', { class: 'lab-formula' }),
        esito = el('p', { class: 'lab-esito' }),
        conti = elenco();
    let somme = conf.vista === 'somme',
        /** Il limite proposto; `daScoprire` quando la lezione lascia la domanda aperta. */
        limite,
        daScoprire,
        eps,
        quanti,
        addendi,
        parziali;

    const tolleranza = corsa('tolleranza ε', conf.eps, {
            min: -4,
            max: 0.5,
            passo: 0.02,
            ...PER_POTENZE,
            scritto: x => numero(x, 4),
            al: v => {
                eps = v;
                mostra();
            }
        }),
        disegnati = corsa('termini disegnati', conf.quanti, {
            min: 0,
            max: QUANTI.length - 1,
            da: k => QUANTI[k],
            a: n => Math.max(0, QUANTI.indexOf(n)),
            al: v => {
                quanti = v;
                mostra();
            }
        }),
        proposto = numerico('limite proposto L', 0, {
            min: -1000,
            max: 1000,
            passo: 0.1,
            al: v => {
                limite = v;
                mostra();
            }
        });

    /** Prende la configurazione corrente dall'inizio. */
    function riparti() {
        limite = conf.limite ?? 0;
        daScoprire = conf.limite === null;
        eps = conf.eps;
        quanti = conf.quanti;
        tolleranza.scrivi(eps);
        disegnati.scrivi(quanti);
        proposto.scrivi(+limite.toFixed(4));
        addendi = termini(conf.termine, CALCOLATI, { da: conf.da });
        parziali = termini(conf.termine, CALCOLATI, { da: conf.da, somme: true });
    }
    const valori = () => (somme ? parziali : addendi),
        indice = () => (daScoprire ? null : soglia(valori(), limite, eps, conf.da));

    /** Il piano che contiene i valori disegnati, lo zero e, se c'è, la fascia. */
    function piano(visti) {
        const finiti = visti.filter(y => Number.isFinite(y) && Math.abs(y) < 1e12),
            // Una fascia larghissima schiaccerebbe i punti: oltre questa misura esce dal disegno.
            fascia = Math.min(eps, 1.5),
            tutti = [0, ...finiti, ...(daScoprire ? [] : [limite - fascia, limite + fascia])],
            basso = Math.min(...tutti),
            massimo = Math.max(...tutti),
            alto = massimo - basso < 1e-9 ? basso + 1 : massimo,
            bordo = (alto - basso) * 0.07,
            lato = quanti * 0.02 + 0.4;
        return new Piano([conf.da - lato, conf.da + quanti - 1 + lato], [basso - bordo, alto + bordo]);
    }

    function figura(visti, N) {
        const P = piano(visti),
            raggio = Math.max(1.3, Math.min(5, 150 / quanti)),
            vicino = y => daScoprire || Math.abs(y - limite) < eps;
        return [
            ...P.assi({ nx: 6 }),
            ...P.dentro(
                !daScoprire && P.rettangolo(P.x0, P.x1, limite - eps, limite + eps, 'fascia-y'),
                !daScoprire && P.orizzontale(limite, 'livella'),
                N !== null && N <= conf.da + quanti - 1 && P.verticale(N, 'guida'),
                somme &&
                    quanti <= ADDENDI &&
                    addendi.slice(0, quanti).map((a, i) => P.linea([conf.da + i, 0], [conf.da + i, a], 'fuscello')),
                visti.map((y, i) => P.punto(conf.da + i, y, vicino(y) ? 'granello' : 'granello lontano', raggio))
            )
        ];
    }

    function mostra() {
        const visti = valori().slice(0, quanti),
            ultimo = visti.at(-1),
            fine = conf.da + quanti - 1,
            N = indice(),
            detto = frase({ somme, limite: daScoprire ? null : limite, eps, N, quanti, ultimo, fine });
        disegno.replaceChildren(...figura(visti, N));
        disegno.setAttribute('aria-label', detto);
        esito.textContent = detto;
        esito.className = 'lab-esito' + (N !== null ? ' si' : '');
        L.di(detto);
        conti.scrivi([
            ['ultimo valore disegnato', numero(ultimo, 6)],
            ...(daScoprire
                ? []
                : [
                      ['distanza dal limite proposto', numero(Math.abs(ultimo - limite), 6)],
                      ['indice N trovato', N === null ? 'nessuno' : String(N)]
                  ])
        ]);
        const albero = leggi(conf.termine),
            valore = numeroTeX(ultimo, 5);
        formula(
            scritta,
            somme
                ? `S_n=\\sum_{k=${conf.da}}^{n}${inTeX(conIndiceK(albero))},\\qquad S_{${fine}}=${valore}`
                : `a_n=${inTeX(albero)},\\qquad a_{${fine}}=${valore}`
        );
    }

    if (conf.scelte?.length > 1)
        L.comandi.append(
            scelta(
                'Successione',
                conf.scelte.map((s, i) => [i, s.nome || s.termine]),
                0,
                i => {
                    Object.assign(conf, conf.scelte[i]);
                    riparti();
                    mostra();
                }
            )
        );
    L.comandi.append(
        el('label', { class: 'lab-campo' }, el('span', {}, 'limite proposto L'), proposto.nodo),
        casella('Somme parziali', somme, x => {
            somme = x;
            mostra();
        })
    );
    riparti();
    L.corpo.append(
        el('div', { class: 'lab-figura' }, disegno, scritta),
        el(
            'div',
            { class: 'lab-lato' },
            el('div', { class: 'lab-corse' }, tolleranza.nodo, disegnati.nodo),
            esito,
            conti.nodo
        )
    );
    mostra();
    return {
        chiudi: L.chiudi,
        stato: () => ({
            termine: conf.termine,
            vista: somme ? 'somme' : 'termini',
            L: limite,
            eps,
            N: soglia(valori(), limite, eps, conf.da)
        })
    };
}
