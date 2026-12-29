/** Il volume sotto una superficie come somma di colonne: più sono sottili, meglio la riempiono. */
import { colonne, doppio, funzione, inTeX } from '../../analisi.js';
import { numero } from '../../calcolo.js';
import { casella } from '../comune.js';
import { Spazio } from '../spazio.js';

export const titolo = 'Integrale doppio: approssimazione con colonne';
/** `sotto` e `sopra` chiudono la regione quando è diversa dal rettangolo. */
export const predefiniti = {
    f: '4-x^2-y^2',
    x: [0, 1],
    y: [0, 1],
    n: 4,
    giro: 35,
    rete: true,
    sotto: undefined,
    sopra: undefined
};

const n4 = x => numero(x, 4),
    MAGLIE = 14,
    /** Le quattro pareti di una colonna: direzione verso fuori e i due spigoli, in mezze larghezze. */
    PARETI = [
        [1, 0, [1, -1], [1, 1]],
        [-1, 0, [-1, 1], [-1, -1]],
        [0, 1, [1, 1], [-1, 1]],
        [0, -1, [-1, -1], [1, -1]]
    ];

function colonna(S, c) {
    const angolo = ([i, j], z) => [c.x + (i * c.dx) / 2, c.y + (j * c.dy) / 2, z],
        basso = Math.min(0, c.z),
        alto = Math.max(0, c.z),
        segno = c.z < 0 ? ' sotto-zero' : '';
    return [
        ...PARETI.filter(([nx, ny]) => S.davanti(nx, ny)).map(([nx, , p, r]) =>
            S.faccia(
                [angolo(p, basso), angolo(r, basso), angolo(r, alto), angolo(p, alto)],
                (nx ? 'fianco' : 'fianco buio') + segno
            )
        ),
        S.faccia(
            [
                [-1, -1],
                [1, -1],
                [1, 1],
                [-1, 1]
            ].map(p => angolo(p, alto)),
            'tetto' + segno
        )
    ];
}

export function apri(q) {
    const { conf } = q;
    let { n, giro, rete } = conf,
        sotto = null,
        sopra = null,
        esatto = 0,
        quote = [0, 1];
    const prepara = () => {
        sotto = conf.sotto ? funzione(conf.sotto) : () => conf.y[0];
        sopra = conf.sopra ? funzione(conf.sopra) : () => conf.y[1];
        esatto = doppio(q.f, conf.x, sotto, sopra);
        const altezze = colonne(q.f, conf, 24, dentro).map(c => c.z);
        quote = [Math.min(0, ...altezze), Math.max(0, ...altezze)];
    };
    const dentro = (x, y) => y >= sotto(x) - 1e-12 && y <= sopra(x) + 1e-12;
    prepara();
    const corsaN = q.corsa('colonne per lato', n, { min: 1, max: 20, al: v => (n = v) }),
        corsaGiro = q.corsa('gira la vista', giro, {
            min: 0,
            max: 355,
            passo: 5,
            scritto: v => numero(v, 0) + '°',
            al: v => (giro = v)
        });
    q.comandi.append(
        casella('Superficie', rete, x => {
            rete = x;
            q.mostra();
        })
    );

    /** La superficie vera come una rete di linee, sopra la regione soltanto. */
    function maglia(S) {
        const punto = (x, y) => [x, y, q.f(x, y)],
            linee = [];
        for (let k = 0; k <= MAGLIE; k++) {
            const x = conf.x[0] + ((conf.x[1] - conf.x[0]) * k) / MAGLIE;
            linee.push(
                Array.from({ length: 25 }, (_, j) => punto(x, sotto(x) + ((sopra(x) - sotto(x)) * j) / 24)),
                Array.from({ length: 25 }, (_, j) => {
                    const u = conf.x[0] + ((conf.x[1] - conf.x[0]) * j) / 24;
                    return punto(u, sotto(u) + ((sopra(u) - sotto(u)) * k) / MAGLIE);
                })
            );
        }
        return linee.map(p => S.linea(p, 'rete'));
    }

    function disegna() {
        const S = new Spazio({ x: conf.x, y: conf.y, z: quote }, { giro }),
            elenco = colonne(q.f, conf, n, dentro),
            somma = elenco.reduce((s, c) => s + c.volume, 0),
            scarto = somma - esatto,
            vicino = Math.abs(scarto) <= 0.005 * Math.max(1e-9, Math.abs(esatto)),
            lontane = elenco
                .map(c => [S.proietta([c.x, c.y, 0])[2], c])
                .sort((a, b) => b[0] - a[0])
                .map(([, c]) => c);
        q.conti([
            ['colonne', numero(elenco.length, 0)],
            ['base di una colonna', n4(elenco[0] ? elenco[0].dx * elenco[0].dy : 0)],
            ['somma dei volumi', n4(somma)],
            ['volume esatto', n4(esatto)],
            ['errore', n4(scarto)]
        ]);
        return {
            figura: [S.base({ x: conf.x, y: conf.y, z: quote }), lontane.map(c => colonna(S, c)), rete && maglia(S)],
            bene: vicino,
            frase:
                Math.abs(scarto) < 1e-9
                    ? `La griglia ${n} × ${n} dà ${n4(somma)}, esattamente il volume.`
                    : vicino
                      ? `La griglia ${n} × ${n} dà ${n4(somma)}: dista dal volume esatto meno di mezzo centesimo della sua misura.`
                      : `La griglia ${n} × ${n} dà ${n4(somma)}, il volume esatto è ${n4(esatto)}.`
        };
    }

    return {
        disegna,
        riparti() {
            ({ n, giro } = conf);
            prepara();
            corsaN.scrivi(n);
            corsaGiro.scrivi(giro);
        },
        scritta: () => `f(x,y)=${inTeX(q.albero)}`,
        stato: () => ({ n, esatto, somma: colonne(q.f, conf, n, dentro).reduce((s, c) => s + c.volume, 0) })
    };
}
