// Le lezioni di analisi (3.7.0): ogni laboratorio si apre con dati sensati, e i numeri detti nel testo tornano con il motore.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
    aRegime,
    campo,
    delta,
    derivata,
    discesa,
    doppio,
    estensione,
    eulero,
    funzione,
    giro,
    gradiente,
    hessiana,
    lavoro,
    lunghezza,
    moto,
    natura,
    pezzo,
    polinomio,
    soglia,
    taylor,
    termini,
    traiettoria
} from '../../src/frontiera/analisi.js';
import { configurazioneDi } from '../../src/frontiera/laboratori/banco.js';
import { LABORATORI } from '../../src/frontiera/laboratori/indice.js';
import { DI_ANALISI, REGOLE } from './aiuti-analisi.mjs';
import { REGOLE as ALGORITMI } from './aiuti-algoritmi.mjs';
import { REGOLE as DISCRETE } from './aiuti-discreta.mjs';
import { REGOLE as SISTEMI } from './aiuti-sistemi.mjs';
import { REGOLE as SOFTWARE } from './aiuti-software.mjs';
import { REGOLE as STATISTICHE } from './aiuti-statistica.mjs';
import { REGOLE as APPRENDIMENTO } from './aiuti-apprendimento.mjs';
import { REGOLE as NEURALI } from './aiuti-neurali.mjs';
import { REGOLE as QUANTISTICHE } from './aiuti-quantistica.mjs';
import { REGOLE as CIRCUITALI } from './aiuti-circuiti.mjs';
import { REGOLE as ALGORITMICHE } from './aiuti-algoritmi-quantistici.mjs';
import { REGOLE as RUMOROSE } from './aiuti-rumore.mjs';
import { REGOLE as APPLICATE } from './aiuti-applicazioni.mjs';
import { REGOLE as COMUNICATE } from './aiuti-comunicazione.mjs';
import { REGOLE as TEORICHE } from './aiuti-teorica.mjs';

const cartella = new URL('../../content/frontiera/lezioni/', import.meta.url),
    lezioni = fs.readdirSync(cartella).filter(f => f.endsWith('.md')),
    testo = f => fs.readFileSync(new URL(f, cartella), 'utf8'),
    vicino = (a, b, nota = '', e = 1e-9) => assert.ok(Math.abs(a - b) <= e, `${nota}: ${a} e ${b}`);

/** Le configurazioni che un laboratorio apre, una per scelta: ciò che cambia da una all'altra non si eredita, come in
 * quadro.js. */
function varianti(c) {
    const scelte = (c.scelte || []).filter(s => typeof s === 'object'),
        proprie = new Set(scelte.flatMap(Object.keys)),
        comune = Object.fromEntries(Object.entries(c).filter(([voce]) => !proprie.has(voce)));
    return scelte.length ? scelte.map(s => ({ ...comune, ...s })) : [c];
}

test('i laboratori di analisi si aprono con ogni loro configurazione', () => {
    let quanti = 0;
    for (const f of lezioni)
        for (const [, id, riga] of testo(f).matchAll(/^::: laboratorio (\w+)\n(\{.*\})$/gm)) {
            if (!DI_ANALISI.includes(id)) continue;
            for (const c of varianti(JSON.parse(riga)))
                try {
                    REGOLE[id](c);
                    quanti++;
                } catch (errore) {
                    assert.fail(`${f}, ${id} ${JSON.stringify(c).slice(0, 160)}: ${errore.message}`);
                }
        }
    assert.ok(quanti >= 100, `${quanti} configurazioni`);
});

test('successioni e serie: i numeri delle quattro lezioni', () => {
    vicino(termini('1/n^2', 40, { somme: true }).at(-1), 1.6202, 'quaranta termini di 1/n²', 5e-5);
    vicino(termini('(-1)^(n+1)/n', 20000, { somme: true }).at(-1), Math.LN2, 'serie armonica alternata', 3e-5);
    vicino(termini('0.9^n', 200, { da: 0, somme: true }).at(-1), 10, 'serie geometrica', 1e-7);
    assert.equal(soglia(termini('n/(n+1)', 2000), 1, 0.1), 10);
    assert.equal(soglia(termini('(-1)^n', 2000), 1, 0.2), null);
});

test('limiti: le distanze δ dette nella lezione sulla definizione', () => {
    vicino(delta(funzione('x^2'), 2, 4, 1, 2), Math.sqrt(5) - 2, 'x² in 2', 1e-8);
    vicino(delta(funzione('1/x'), 0.5, 2, 1, 0.4), 0.5 - 1 / 3, '1/x in 0,5', 1e-8);
    vicino(funzione('(1-cos(x))/x^2')(0.01), 0.5, '(1 − cos x)/x²', 1e-5);
});

test('derivate: estremi, flessi e valori detti nelle quattro lezioni', () => {
    for (const [f, c, ordine] of [
        ['x/(x^2+1)', 1, 1],
        ['x/(x^2+1)', Math.sqrt(3), 2],
        ['x*exp(-x)', 1, 1],
        ['exp(-x^2)', Math.SQRT1_2, 2],
        ['x^4-2*x^2', -1, 1],
        ['2*pi*x^2+660/x', (660 / (4 * Math.PI)) ** (1 / 3), 1]
    ])
        vicino(derivata(f, c, ordine), 0, `${f} in ${c}`, 1e-9);
    vicino(funzione('x/(x^2+1)')(Math.sqrt(3)), Math.sqrt(3) / 4);
    vicino(derivata('x^4-2*x^2', 2), 24);
});

test('Taylor: le stime delle lezioni', () => {
    const stima = (f, c, grado, x) => polinomio(taylor(f, c, grado), c)(x);
    vicino(stima('sin(x)', 0, 5, 1.5), 1.0008, 'seno', 5e-5);
    vicino(5 * stima('sqrt(1+x)', 0, 2, 0.04), 5.099, 'radice di 26');
    vicino(stima('sqrt(x)', 4, 2, 4.2), 2.049375, 'radice di 4,2');
});

test('equazioni differenziali: soluzioni, tempi e ampiezze dette nelle lezioni', () => {
    const logistica = traiettoria((t, [y]) => [y * (1 - y)], 0, [0.1], 8).at(-1)[1];
    vicino(logistica, 1 / (1 + 9 * Math.exp(-8)), 'logistica', 1e-8);
    vicino(eulero((x, y) => x - y, 0, 1, 0.5, 2).at(-1)[0], 2, 'Eulero arriva in fondo');
    vicino(aRegime({ omega: 1, gamma: 0.1, forza: 1, frequenza: 1 }), 5, 'risonanza');
});

test('più variabili e ottimizzazione: punti critici, vincoli, passi della discesa', () => {
    for (const [f, x, y, tipo] of [
        ['x^3-3*x*y+y^3', 0, 0, 'sella'],
        ['x^3-3*x*y+y^3', 1, 1, 'minimo'],
        ['x^4+y^4-4*x*y', -1, -1, 'minimo'],
        ['4*x*y-x^2-5*y^2', 0, 0, 'massimo'],
        ['x^4+y^4', 0, 0, null]
    ]) {
        const g = gradiente(f, { x, y });
        vicino(Math.hypot(g.x, g.y), 0, `gradiente di ${f}`);
        assert.equal(natura(hessiana(f, { x, y })), tipo, `${f} in (${x}, ${y})`);
    }
    // f = x + 2y sul cerchio: i gradienti sono allineati nella direzione (1, 2)
    const quota = t => Math.cos(t) + 2 * Math.sin(t);
    vicino(quota(Math.atan2(2, 1)), Math.sqrt(5), 'massimo sul cerchio');
    // il prezzo del vincolo: un euro in più vale 0,2
    const utile = bilancio => ((0.6 * bilancio) / 3) ** 0.6 * ((0.4 * bilancio) / 2) ** 0.4;
    vicino(utile(61) - utile(60), 0.2, 'moltiplicatore', 1e-9);
    // la valle curva: con η = 0,03 servono circa cinquecento passi
    const valle = '(1-x)^2/4+5*(y-x^2/2)^2',
        pendenza = p => gradiente(valle, p),
        punti = discesa(pendenza, [-1.8, 1.6], 0.03, 600),
        arrivo = punti.findIndex(([x, y]) => {
            const g = pendenza({ x, y });
            return Math.hypot(g.x, g.y) < 0.01;
        });
    assert.ok(arrivo > 450 && arrivo < 550, `arriva in ${arrivo} passi`);
});

test('integrali multipli: pioggia, piramide, attese, baricentro, Terra a gusci', () => {
    vicino(
        doppio(
            (x, y) => 30 + 4 * x - 2 * y,
            [0, 3],
            () => 0,
            () => 2
        ),
        204,
        'pioggia',
        1e-9
    );
    vicino(
        doppio(
            (x, y) => 4 - 2 * x - (4 / 3) * y,
            [0, 2],
            () => 0,
            x => 3 - 1.5 * x
        ),
        4,
        'piramide',
        1e-9
    );
    vicino(
        doppio(
            x => Math.exp(x * x),
            [0, 1],
            () => 0,
            x => x
        ),
        (Math.E - 1) / 2,
        'l’integrale impossibile',
        1e-12
    );
    vicino(
        doppio(
            (x, y) => Math.exp(-x - y),
            [0, 2],
            () => 0,
            x => 2 - x
        ),
        0.594,
        'due attese',
        5e-5
    );
    const semicerchio = x => Math.sqrt(1 - x * x);
    vicino(
        doppio(
            (x, y) => y,
            [-1, 1],
            () => 0,
            semicerchio
        ) /
            (Math.PI / 2),
        0.4244,
        'vassoio',
        5e-5
    );
    const massa = x => (13 / 3) * x ** 3 - (10 / 4) * x ** 4;
    vicino(3 * massa(1), 5.5, 'densità media della Terra');
    vicino((9.81 * massa(0.5)) / massa(1) / 0.25, 8.25, 'gravità a metà raggio', 5e-3);
});

test('curve, superfici e campi: lunghezze, aree, lavori e flussi detti nelle lezioni', () => {
    vicino(lunghezza(['2*cos(t)', 'sin(t)'], 0, 2 * Math.PI), 9.68845, 'ellisse', 5e-6);
    vicino(moto(['t', 't^2'], 1).curvatura, 0.18, 'parabola in 1', 2e-3);
    const antenna = ['u*cos(v)', 'u*sin(v)', 'u^2/2'];
    vicino(estensione(antenna, [0, 1], [0, 2 * Math.PI]), 3.83, 'antenna', 1e-3);
    const ciambella = ['(1+0.4*cos(v))*cos(u)', '(1+0.4*cos(v))*sin(u)', '0.4*sin(v)'];
    vicino(pezzo(ciambella, 0, 0).fattore / pezzo(ciambella, 0, Math.PI).fattore, 7 / 3, 'fuori e dentro');
    vicino(lavoro(campo(['2*x*y+3', 'x^2-2*y']), ['2*t', 't^3'], 0, 1), 9, 'potenziale', 1e-9);
    vicino(lavoro(campo(['y', '2*x']), ['t', '3*t'], 0, 1), 4.5);
    vicino(lavoro(campo(['exp(y)', 'x*exp(y)+1']), ['t', 't^2'], 0, 1), Math.E + 1, 'esponenziale', 1e-9);
    vicino(giro(campo(['x^2-y', 'x+y^2']), [0, 0], 2).circolazione, 8 * Math.PI, 'giro evitato', 1e-9);
});

test('il banco di ogni laboratorio trova nelle lezioni un esempio per ciascuno strumento', () => {
    const TUTTE = {
        ...REGOLE,
        ...DISCRETE,
        ...SISTEMI,
        ...ALGORITMI,
        ...TEORICHE,
        ...SOFTWARE,
        ...STATISTICHE,
        ...APPRENDIMENTO,
        ...NEURALI,
        ...QUANTISTICHE,
        ...CIRCUITALI,
        ...ALGORITMICHE,
        ...RUMOROSE,
        ...APPLICATE,
        ...COMUNICATE
    };
    let quanti = 0;
    for (const [id, { banco = [] }] of Object.entries(LABORATORI)) {
        const viste = banco.map(([nome, lezione, vista]) => {
            const configurazione = configurazioneDi(testo(`${lezione}.md`), id, vista);
            assert.ok(Object.keys(configurazione).length, `${id}, ${nome}: ${lezione} è senza questo laboratorio`);
            for (const c of varianti(configurazione)) TUTTE[id](c);
            quanti++;
            return configurazione.vista || nome;
        });
        if (id !== 'pendenze') assert.equal(new Set(viste).size, viste.length, `${id}: strumenti ripetuti`);
    }
    assert.equal(quanti, 283);
});
