/** Laboratorio «Teoremi limite» (3.6.0): la media di una corsa che si assesta e l'istogramma di molte medie, che prende la
 * forma della campana. Cinque sorgenti, una delle quali è priva di media. */
import { SORGENTI, corsa, medie, phi } from '../probabilita.js';
import { numero } from '../calcolo.js';
import { el, sv, pulsante, scelta, cornice } from './comune.js';
import { tacche } from './leggi.js';

const W = 460,
    H = 300,
    X0 = 44,
    Y0 = 266,
    X1 = W - 22,
    ALTO = 250,
    TINTE = ['v', 'av', 'terza', 'quarta', 'quinta'];
const NOMI = {
    moneta: 'Moneta: 0 oppure 1',
    dado: 'Dado: da 1 a 6',
    attesa: 'Attesa esponenziale di media 1',
    raro: 'Evento raro: 1 con probabilità 5%',
    pesante: 'Coda pesante, senza media'
};

export function crea(
    radice,
    {
        vista = 'corse',
        sorgente = 'dado',
        n = vista === 'corse' ? 1000 : 10,
        sorgenti = Object.keys(SORGENTI),
        seme = 3
    } = {}
) {
    const corse = vista === 'corse',
        L = cornice(
            radice,
            corse
                ? 'Legge dei grandi numeri: convergenza della media'
                : 'Teorema del limite centrale: distribuzione della media',
            'lab-campioni'
        );
    let nome = sorgente,
        passo = (corse ? [10, 30, 100, 300, 1000, 3000, 10000] : [1, 2, 3, 5, 10, 20, 30, 50, 100, 200]).indexOf(n),
        s0 = seme;
    const SCALA = corse ? [10, 30, 100, 300, 1000, 3000, 10000] : [1, 2, 3, 5, 10, 20, 30, 50, 100, 200];
    if (passo < 0) passo = 4;
    const disegno = sv('svg', { viewBox: `0 0 ${W} ${H}`, class: 'lab-piano lab-legge', role: 'img' }),
        esito = el('p', { class: 'lab-esito' }),
        conti = el('dl', { class: 'lab-somme' }),
        conto = el('output', { class: 'lab-conto' }),
        nota = el('p', { class: 'lab-legenda' });
    const cursore = el('input', {
        type: 'range',
        min: 0,
        max: SCALA.length - 1,
        step: 1,
        value: passo,
        'aria-label': corse ? 'Quante estrazioni' : 'Quante estrazioni in ogni media',
        oninput: () => {
            passo = Number(cursore.value);
            mostra();
        }
    });
    const linea = (x1, y1, x2, y2, c) => sv('line', { x1, y1, x2, y2, class: c }),
        via = l => 'M' + l.map(p => p.map(z => z.toFixed(1)).join(' ')).join('L');
    function tabella(voci) {
        conti.replaceChildren(...voci.flatMap(([k, v]) => [el('dt', {}, k), el('dd', {}, v)]));
    }
    function mostraCorse(N, S) {
        const C = TINTE.map((_, k) => corsa(nome, N, s0 * 100 + k)),
            fine = C.map(c => c.at(-1)),
            centro = S.media ?? 0,
            raggio = S.sigma ? (2.2 * S.sigma) / Math.sqrt(3) : 4,
            y0 = S.sigma ? centro - raggio : -4,
            y1 = S.sigma ? centro + raggio : 4,
            X = k => X0 + (Math.log(k) / Math.log(N)) * (X1 - X0),
            Y = y => Y0 - ((Math.min(y1, Math.max(y0, y)) - y0) / (y1 - y0)) * ALTO,
            g = [];
        for (const y of tacche(y0, y1, 6))
            g.push(
                linea(X0, Y(y), X1, Y(y), 'fine'),
                sv('text', { x: X0 - 6, y: Y(y) + 4, class: 'tacca destra' }, numero(y, 3))
            );
        for (let k = 1; k <= N; k *= 10)
            g.push(
                linea(X(k), Y0, X(k), Y0 - ALTO, 'fine'),
                sv('text', { x: X(k), y: Y0 + 17, class: 'tacca' }, numero(k, 0))
            );
        if (S.sigma) {
            const k = Array.from({ length: 61 }, (_, i) => N ** (i / 60)),
                l = z => k.map(x => [X(x), Y(centro + (z * S.sigma) / Math.sqrt(x))]);
            g.push(
                sv('path', { d: via([...l(2), ...l(-2).reverse()]) + 'Z', class: 'sotto' }),
                linea(X0, Y(centro), X1, Y(centro), 'livella')
            );
        }
        C.forEach((c, j) => {
            const p = [];
            let ultimo = 0;
            for (let k = 1; k <= N; k++) {
                const x = X(k);
                if (k < 60 || x - ultimo > 0.8 || k === N) {
                    p.push([x, Y(c[k - 1])]);
                    ultimo = x;
                }
            }
            g.push(sv('path', { d: via(p), class: 'corsa ' + TINTE[j] }));
        });
        disegno.replaceChildren(...g);
        const t = S.sigma
            ? `Dopo ${N} estrazioni le cinque medie stanno fra ${numero(Math.min(...fine), 3)} e ${numero(Math.max(...fine), 3)}; il valore atteso è ${numero(centro, 3)}.`
            : `Dopo ${N} estrazioni le cinque medie stanno fra ${numero(Math.min(...fine), 3)} e ${numero(Math.max(...fine), 3)}: i salti continuano, perché questa legge è priva di valore atteso.`;
        tabella(
            S.sigma
                ? [
                      ['valore atteso', numero(centro, 4)],
                      ['deviazione di una estrazione', numero(S.sigma, 4)],
                      ['deviazione della media', numero(S.sigma / Math.sqrt(N), 4)]
                  ]
                : [
                      ['valore atteso', 'assente'],
                      ['deviazione standard', 'assente']
                  ]
        );
        return t;
    }
    function mostraForma(N, S) {
        const QUANTE = 4000,
            M = medie(nome, N, QUANTE, s0 * 100 + 7),
            sd = S.sigma ? S.sigma / Math.sqrt(N) : 1.5,
            m = S.media ?? 0,
            reticolo = { moneta: 1, dado: 1, raro: 1 }[nome],
            x0 = m - 4 * sd,
            x1 = m + 4 * sd;
        let largo = (8 * sd) / 41;
        if (reticolo) largo = Math.max(1, Math.round(largo * N)) / N;
        const inizio = reticolo ? Math.floor(x0 * N) / N - 0.5 / N : x0,
            quanti = Math.ceil((x1 - inizio) / largo),
            B = new Array(quanti).fill(0);
        for (const x of M) {
            const i = Math.floor((x - inizio) / largo + 1e-9);
            if (i >= 0 && i < quanti) B[i]++;
        }
        const d = B.map(b => b / QUANTE / largo),
            campana = x => Math.exp(-(((x - m) / sd) ** 2) / 2) / (sd * Math.sqrt(2 * Math.PI)),
            picco = Math.max(...d, S.sigma ? campana(m) : 0) * 1.04,
            X = x => X0 + ((x - x0) / (x1 - x0)) * (X1 - X0),
            Y = y => Y0 - (y / picco) * ALTO,
            g = [];
        g.push(linea(X0, Y0, X1, Y0, 'asse'));
        for (const x of tacche(x0, x1)) g.push(sv('text', { x: X(x), y: Y0 + 17, class: 'tacca' }, numero(x, 3)));
        d.forEach((v, i) => {
            const a = Math.max(X0, X(inizio + i * largo)),
                b = Math.min(X1, X(inizio + (i + 1) * largo));
            if (v && b > a)
                g.push(
                    sv('rect', {
                        x: a + 0.4,
                        y: Y(v),
                        width: Math.max(0.5, b - a - 0.8),
                        height: Y0 - Y(v),
                        class: 'colonna scelta'
                    })
                );
        });
        if (S.sigma)
            g.push(
                sv('path', {
                    d: via(
                        Array.from({ length: 121 }, (_, i) => {
                            const x = x0 + ((x1 - x0) * i) / 120;
                            return [X(x), Y(campana(x))];
                        })
                    ),
                    class: 'curva'
                })
            );
        disegno.replaceChildren(...g);
        const dentro = M.filter(x => Math.abs(x - m) <= sd * (1 + 1e-9)).length / QUANTE;
        tabella(
            [
                ['media delle medie', S.sigma ? numero(M.reduce((a, b) => a + b, 0) / QUANTE, 4) : 'instabile'],
                ['deviazione prevista', S.sigma ? numero(sd, 4) : 'assente'],
                ['entro una deviazione', S.sigma ? `${numero(dentro * 100, 1)}%` : 'assente'],
                ['campana, entro una deviazione', numero((2 * phi(1) - 1) * 100, 1) + '%']
            ].slice(0, S.sigma ? 4 : 2)
        );
        return S.sigma
            ? N === 1
                ? 'Una estrazione per media: l’istogramma ha la forma della sorgente.'
                : `Quattromila medie di ${N} estrazioni: l’istogramma si avvicina alla campana disegnata sopra.`
            : `Quattromila medie di ${N} estrazioni: la forma resta larga come quella di una estrazione sola, qualunque sia il numero.`;
    }
    function mostra() {
        const N = SCALA[passo],
            S = SORGENTI[nome],
            t = corse ? mostraCorse(N, S) : mostraForma(N, S);
        conto.textContent = `n = ${N}`;
        nota.textContent = !S.sigma
            ? 'Le medie oltre il bordo restano fuori dal disegno.'
            : corse
              ? 'La zona chiara contiene due deviazioni standard della media. L’asse orizzontale cresce per potenze di dieci.'
              : 'Le colonne sono le medie estratte, la linea è la legge normale con la stessa media e la stessa deviazione.';
        esito.textContent = t;
        disegno.setAttribute('aria-label', t);
        L.di(t);
    }
    if (sorgenti.length > 1)
        L.comandi.append(
            scelta(
                'Sorgente',
                sorgenti.map(k => [k, NOMI[k]]),
                nome,
                x => {
                    nome = x;
                    mostra();
                }
            )
        );
    L.corpo.append(
        el('div', { class: 'lab-figura' }, disegno, nota),
        el(
            'div',
            { class: 'lab-lato' },
            el('div', { class: 'lab-corsa lab-stretta' }, 'n', cursore, conto),
            esito,
            conti,
            el(
                'div',
                { class: 'lab-riga' },
                pulsante('Estrai di nuovo', () => {
                    s0++;
                    mostra();
                })
            )
        )
    );
    mostra();
    return { chiudi: L.chiudi, stato: () => ({ nome, n: SCALA[passo] }) };
}
