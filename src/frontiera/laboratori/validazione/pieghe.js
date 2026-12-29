/** Le parti a rotazione: a turno una resta fuori, si adatta sulle altre e si misura su quella. La media dei giri dice quale
 * manopola scegliere senza toccare i dati dell'esame finale. */
import { aRotazione, erroreDi, misure, parti, polinomio } from '../../apprendimento.js';
import { numero } from '../../calcolo.js';
import { pulsante, scelta, sv } from '../comune.js';
import { Piano } from '../piano.js';
import { assi, pallino } from '../punti.js';

export const titolo = 'Validazione incrociata: scelta di un parametro';
export const predefiniti = { curva: 'onda', n: 20, rumore: 0.35, seme: 2, k: 5, manopola: 'grado', valore: 3, giro: 0 };
/** Le due manopole, con i valori da provare e il modello che ne esce. */
const MANOPOLE = {
    grado: { valori: [0, 1, 2, 3, 4, 5, 6, 7, 8], scrivi: String, impara: v => (x, y) => polinomio(x, y, v).f },
    freno: {
        valori: [-5, -4, -3, -2, -1, 0, 1, 2].map(e => 10 ** e),
        scrivi: v => numero(v, 5),
        impara: v => (x, y) => polinomio(x, y, 9, { freno: v }).f
    }
};

export function apri(q) {
    const { conf } = q;
    let { k, manopola, giro, seme } = conf,
        quale,
        dati,
        nuovi,
        parte,
        prove;
    const prepara = () => {
        const M = MANOPOLE[manopola];
        dati = misure(conf.curva, conf.n, conf.rumore, seme);
        nuovi = misure(conf.curva, 2000, conf.rumore, 500 + seme);
        parte = parti(conf.n, k, seme + 1);
        prove = M.valori.map(v => ({
            ...aRotazione(dati.x, dati.y, parte, M.impara(v)),
            vero: erroreDi(M.impara(v)(dati.x, dati.y), nuovi.x, nuovi.y)
        }));
        giro = Math.min(giro, k - 1);
    };
    const dalValore = () =>
        (quale = Math.max(
            0,
            MANOPOLE[manopola].valori.findIndex(v => Math.abs(v - conf.valore) < 1e-12)
        ));
    dalValore();
    prepara();
    const cv = q.corsa('manopola', quale, {
            min: 0,
            max: 8,
            scritto: i =>
                MANOPOLE[manopola].scrivi(MANOPOLE[manopola].valori[Math.min(i, MANOPOLE[manopola].valori.length - 1)]),
            al: v => (quale = Math.min(v, MANOPOLE[manopola].valori.length - 1))
        }),
        cp = q.corsa('parte lasciata fuori', giro + 1, {
            min: 1,
            max: 20,
            scritto: v => `${Math.min(v, k)} di ${k}`,
            al: v => (giro = Math.min(v, k) - 1)
        }),
        ck = q.corsa('numero delle parti', k, {
            min: 2,
            max: 20,
            al: v => {
                k = v;
                prepara();
                cp.scrivi(giro + 1);
            }
        }),
        campo = scelta(
            'Manopola',
            [
                ['grado', 'il grado del polinomio'],
                ['freno', 'il freno, con grado 9']
            ],
            manopola,
            v => {
                manopola = v;
                quale = Math.min(quale, MANOPOLE[v].valori.length - 1);
                prepara();
                cv.scrivi(quale);
                q.mostra();
            }
        );
    q.comandi.append(campo);
    q.aggiungi(
        pulsante('Altri dati', () => {
            seme++;
            prepara();
            q.mostra();
        })
    );
    return {
        disegna() {
            const M = MANOPOLE[manopola],
                P = new Piano([0, 1], [-2, 2], { alto: 10, basso: 206 }),
                dentro = dati.x.map((_, i) => parte[i] !== giro),
                f = M.impara(M.valori[quale])(
                    dati.x.filter((_, i) => dentro[i]),
                    dati.y.filter((_, i) => dentro[i])
                ),
                scelto = prove.reduce((m, p, i) => (p.media < prove[m].media ? i : m), 0),
                sobrio = prove.findIndex(p => p.media <= prove[scelto].media + prove[scelto].incerto),
                tetto = Math.min(1.2, Math.max(0.5, prove[scelto].media * 4)),
                E = new Piano([-0.5, M.valori.length - 0.5], [0, tetto], { alto: 258, basso: 372 }),
                quota = v => Math.min(tetto * 1.2, v);
            q.conti([
                ['errore sulla parte lasciata fuori', numero(prove[quale].errori[giro], 3)],
                [`media delle ${k} parti`, `${numero(prove[quale].media, 3)} ± ${numero(prove[quale].incerto, 3)}`],
                ['errore su 2000 dati nuovi', numero(prove[quale].vero, 3)],
                ['scelta della media più bassa', M.scrivi(M.valori[scelto])]
            ]);
            return {
                figura: [
                    ...P.assi({ nx: 6, ny: 5 }),
                    ...P.dentro(
                        P.curva(f, 'migliore', { salto: 9 }),
                        ...dati.x.map((x, i) => (dentro[i] ? null : P.linea([x, dati.y[i]], [x, f(x)], 'scarto-fuori')))
                    ),
                    ...dati.x.map((x, i) => pallino({ x: P.X(x), y: P.Y(dati.y[i]), r: 5 }, dentro[i] ? 'uno' : 'due')),
                    // la striscia delle parti: un quadretto per dato
                    ...dati.x.map((_, i) =>
                        sv('rect', {
                            x: (P.X(0) + (i * (P.destra - P.sinistra)) / conf.n + 1).toFixed(1),
                            y: 228,
                            width: ((P.destra - P.sinistra) / conf.n - 2).toFixed(1),
                            height: 8,
                            class: `quota ${parte[i] === giro ? 'due' : 'uno'}`
                        })
                    ),
                    E.verticale(quale, 'livella'),
                    ...assi(E, { segni: M.valori.map((_, i) => i), scrivi: i => M.scrivi(M.valori[i]) }),
                    ...E.assi({ nx: 0, ny: 4 }).filter(n => n.getAttribute('class')?.includes('destra')),
                    ...E.dentro(
                        ...prove.map((p, i) =>
                            E.linea([i, quota(p.media - p.incerto)], [i, quota(p.media + p.incerto)], 'baffo')
                        ),
                        E.spezzata(
                            prove.map((p, i) => [i, quota(p.media)]),
                            'spezzata due'
                        ),
                        E.spezzata(
                            prove.map((p, i) => [i, quota(p.vero)]),
                            'curva-vera'
                        ),
                        ...prove.map((p, i) => E.punto(i, quota(p.media), 'dato due', i === quale ? 5.5 : 3.5))
                    ),
                    sv('text', { x: 52, y: 254, class: 'tacca sinistra nome-due' }, 'a rotazione'),
                    sv('text', { x: 152, y: 254, class: 'tacca sinistra' }, 'su 2000 dati nuovi')
                ],
                alto: 396,
                bene: quale === scelto,
                frase:
                    quale === scelto
                        ? `Qui la media delle parti è la più bassa. ${sobrio < scelto && manopola === 'grado' ? `Il grado ${M.scrivi(M.valori[sobrio])} è più semplice e sta entro l’incertezza.` : 'Nessun modello più semplice sta entro l’incertezza.'}`
                        : `Resta fuori la parte ${giro + 1}, in giallo: la curva è stata adattata senza di lei.`
            };
        },
        riparti() {
            ({ k, manopola, giro, seme } = conf);
            dalValore();
            prepara();
            campo.querySelector('select').value = manopola;
            cv.scrivi(quale);
            ck.scrivi(k);
            cp.scrivi(giro + 1);
        },
        stato: () => ({ manopola, quale, k, medie: prove.map(p => p.media), veri: prove.map(p => p.vero) })
    };
}
