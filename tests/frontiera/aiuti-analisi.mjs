/** Che cosa serve a ogni laboratorio di analisi (3.7.0) perché il disegno abbia senso: una regola per laboratorio, applicata
 * da conti-analisi.test.mjs a ogni configurazione scritta nelle lezioni. Gli altri laboratori restano a conti.test.mjs. */
import assert from 'node:assert/strict';
import {
    area,
    campo,
    contorno,
    doppio,
    estensione,
    funzione,
    gradiente,
    jacobiano,
    leggi,
    moto,
    ONDE,
    taylor,
    termini
} from '../../src/frontiera/analisi.js';

const griglia = ([a, b], quanti) => Array.from({ length: quanti }, (_, k) => a + ((b - a) * (k + 0.5)) / quanti),
    dentro = (v, [a, b], nota) => assert.ok(v >= a && v <= b, `${nota}: ${v} fuori da [${a}; ${b}]`);

/** La funzione esiste quasi ovunque nella finestra, larga `x` e alta due terzi come il disegno. */
function terreno(c) {
    const f = funzione(c.f, 'x', 'y'),
        mezza = (c.x[1] - c.x[0]) / 3,
        cy = c.cy ?? 0,
        quote = griglia(c.x, 30).flatMap(x => griglia([cy - mezza, cy + mezza], 20).map(y => f(x, y)));
    assert.ok(quote.filter(Number.isFinite).length > 0.9 * quote.length, 'il terreno manca quasi ovunque');
    return { f, y: [cy - mezza, cy + mezza] };
}

const DOPPI = {
    colonne({ f, x, y, sotto, sopra, n }) {
        const [basso, alto] = [sotto ?? String(y[0]), sopra ?? String(y[1])].map(c => funzione(c)),
            esatto = doppio(funzione(f, 'x', 'y'), x, basso, alto);
        assert.ok(Number.isFinite(esatto) && n >= 1 && n <= 20);
        for (const u of griglia(x, 20)) assert.ok(y[0] <= basso(u) && basso(u) <= alto(u) && alto(u) <= y[1]);
    },
    /** Le due descrizioni della regione devono dare lo stesso integrale. */
    fette({ f, x, sotto, sopra, altra, da }) {
        const F = funzione(f, 'x', 'y'),
            prima = doppio(F, x, funzione(sotto), funzione(sopra)),
            [p, q] = [altra.sinistra, altra.destra].map(c => funzione(c, 'y')),
            dopo = doppio((v, u) => F(u, v), altra.y, p, q);
        assert.ok(Math.abs(prima - dopo) < 1e-5, `i due ordini danno ${prima} e ${dopo}`);
        dentro(da, [0, 1], 'fetta di partenza');
    },
    /** Su una cella piccola il rapporto fra le aree è il determinante. */
    cambio({ mappa, u, v, nu, nv, cella, tex }) {
        assert.ok(tex && cella[0] < nu && cella[1] < nv);
        const porta = mappa.map(c => funzione(c, 'u', 'v')),
            centro = [u[0] + 0.61 * (u[1] - u[0]), v[0] + 0.37 * (v[1] - v[0])],
            lato = ([a, b], m) => [m - (b - a) * 1e-3, m + (b - a) * 1e-3],
            bordo = contorno(lato(u, centro[0]), lato(v, centro[1]), 8),
            rapporto = area(bordo.map(p => porta.map(g => g(...p)))) / area(bordo),
            det = jacobiano(mappa, { u: centro[0], v: centro[1] });
        assert.ok(Math.abs(rapporto - det) < 1e-3 * Math.abs(det), `${rapporto} e ${det}`);
    }
};

const CAMPI = {
    curva({ curva, t, da }) {
        dentro(da, t, 'punto di partenza');
        assert.ok(griglia(t, 40).every(s => Number.isFinite(moto(curva, s).curvatura)));
    },
    lavoro({ campo: F, curva, t, da, x }) {
        dentro(da, t, 'punto di partenza');
        const C = campo(F);
        for (const s of griglia(t, 40)) {
            const [a, b] = moto(curva, s).punto;
            dentro(a, x, 'la strada esce dal disegno');
            assert.ok(C.in(a, b).every(Number.isFinite));
        }
    },
    vortici({ campo: F, x, x0, y0, r }) {
        const C = campo(F);
        dentro(x0, x, 'centro');
        assert.ok(r >= 0.05 && r <= 1.6 && Number.isFinite(C.rotore(x0, y0)));
    },
    superficie({ mappa, u, v, scatola, quote, maglie, cella }) {
        assert.ok(cella[0] < maglie[0] && cella[1] < maglie[1]);
        assert.ok(estensione(mappa, u, v, 12) > 0);
        const r = mappa.map(c => funzione(c, 'u', 'v'));
        for (const a of griglia(u, 12))
            for (const b of griglia(v, 12))
                r.forEach((f, k) => dentro(f(a, b), k === 2 && quote ? quote : scatola, 'fuori dalla scatola'));
    }
};

export const REGOLE = {
    successioni(c) {
        leggi(c.termine);
        // una successione senza limite può crescere oltre ogni numero del calcolatore: si guardano i primi termini
        const valori = termini(c.termine, c.limite === null ? 500 : 20000, {
            da: c.da ?? 1,
            somme: c.vista === 'somme'
        });
        assert.ok(valori.every(Number.isFinite), 'un termine manca');
    },
    funzioni(c) {
        const f = funzione(c.f),
            [a, b] = c.x || [0, 1];
        assert.ok(a < b);
        const visti = Array.from({ length: 101 }, (_, k) => f(a + ((b - a) * k) / 100)).filter(Number.isFinite);
        assert.ok(visti.length > 40, 'la curva manca quasi ovunque');
        if (c.y)
            assert.ok(
                visti.some(v => v >= c.y[0] && v <= c.y[1]),
                'la curva sta fuori dalla finestra'
            );
        if (c.vista === 'taylor') assert.ok(taylor(c.f, c.c, 8).every(Number.isFinite), 'manca un coefficiente');
        if (c.vista === 'studio') assert.ok(c.c >= a && c.c <= b);
        if (c.vista === 'improprio') assert.ok(Number.isFinite(f(c.b)));
    },
    fourier(c) {
        assert.ok(ONDE[c.onda || 'quadra']);
    },
    pendenze(c) {
        if (c.vista === 'oscillatore') return assert.ok(c.omega > 0 && c.gamma >= 0 && c.t > 0);
        const f = funzione(c.f, 'x', 'y');
        dentro(c.x0, c.x, 'partenza in x');
        dentro(c.y0, c.y, 'partenza in y');
        assert.ok(griglia(c.x, 12).every(x => griglia(c.y, 12).every(y => Number.isFinite(f(x, y)))));
    },
    livelli(c) {
        const { y } = terreno(c);
        if (c.vista === 'vincolo') {
            const g = funzione(c.g, 'x', 'y'),
                strada = c.curva.map(t => funzione(t, 't'));
            dentro(c.da, c.t, 'partenza');
            for (const t of griglia(c.t, 40))
                assert.ok(Math.abs(g(...strada.map(s => s(t)))) < 1e-6, 'fuori dal vincolo');
            return;
        }
        dentro(c.x0, c.x, 'punto in x');
        dentro(c.y0, y, 'punto in y');
        const { x, y: gy } = gradiente(c.f, { x: c.x0, y: c.y0 });
        assert.ok(Number.isFinite(x) && Number.isFinite(gy), 'manca il gradiente');
    },
    doppi: c => DOPPI[c.vista || 'colonne'](c),
    campi: c => CAMPI[c.vista || 'lavoro'](c)
};

export const DI_ANALISI = Object.keys(REGOLE);
