// I conti delle porte e dei circuiti (3.17.0): giri, registri, compilazione, programmi. Ogni risultato si confronta con una
// strada diversa: i prodotti di matrici, il simulatore, elenchi completi, circuiti estratti a sorte.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as Q from '../../src/frontiera/quantistica.js';
import {
    applica,
    CON_ANGOLO,
    colonne,
    daTesto,
    finale,
    ketTeX,
    PORTE,
    probabilita,
    qiskit,
    stati
} from '../../src/frontiera/circuiti.js';
import { c, cx } from '../../src/frontiera/calcolo.js';
import { generatore } from '../../src/frontiera/probabilita.js';

const circa = (a, b, e = 1e-9, nota = '') => assert.ok(Math.abs(a - b) <= e, `${nota} ${a} ≠ ${b}`),
    lontane = (A, B) => Math.max(...A.flatMap((r, i) => r.map((v, j) => cx.modulo(cx.meno(v, B[i][j]))))),
    per = (A, B) => A.map(r => B[0].map((_, j) => r.reduce((s, v, k) => cx.piu(s, cx.per(v, B[k][j])), c(0)))),
    sorte = generatore(12),
    giroACaso = () =>
        Q.giro(
            [sorte() - 0.5, sorte() - 0.5, sorte() - 0.5].map(v => v || 0.1),
            360 * sorte()
        ),
    /** Un circuito a caso con le porte elencate. */
    circuitoACaso = (n, quante, nomi) =>
        daTesto(
            n,
            Array.from({ length: quante }, () => {
                const g = nomi[Math.floor(sorte() * nomi.length)],
                    fili = Array.from({ length: n }, (_, q) => [sorte(), q])
                        .toSorted((a, b) => a[0] - b[0])
                        .map(x => x[1]),
                    k = /^(CCX|CSWAP)/.test(g) ? 3 : /^(C|SWAP)/.test(g) ? 2 : 1;
                return `${g} ${fili.slice(0, k).join(' ')}`;
            }).join('; ')
        );

test('giri: le porte con un nome sono giri con una fase', () => {
    for (const [nome, [, , fase]] of Object.entries(Q.NOTE)) {
        circa(lontane(Q.matriceDi(Q.nota(nome), fase), PORTE[nome]()), 0, 1e-12, nome);
        const { giro, fase: trovata } = Q.diMatrice(PORTE[nome]());
        circa(lontane(Q.matriceDi(giro, trovata), PORTE[nome]()), 0, 1e-12, nome);
    }
    for (const p of CON_ANGOLO) {
        const { giro, fase } = Q.diMatrice(PORTE[p](1.1));
        circa(lontane(Q.matriceDi(giro, fase), PORTE[p](1.1)), 0, 1e-12, p);
    }
});

test('giri: comporre, scomporre in tre, misurare la differenza', () => {
    for (let k = 0; k < 200; k++) {
        const [a, b] = [giroACaso(), giroACaso()];
        circa(lontane(Q.matriceDi(Q.poi(a, b)), per(Q.matriceDi(b), Q.matriceDi(a))), 0, 1e-12);
        const [x, y, z] = Q.treGiri(a);
        circa(Q.divario(Q.catena([Q.giro([0, 0, 1], x), Q.giro([0, 1, 0], y), Q.giro([0, 0, 1], z)]), a), 0, 1e-4);
        // la distanza è il massimo allungamento: nessuno stato provato la supera, e qualcuno ci si avvicina
        const { asse } = Q.asseAngolo(Q.poi(Q.contrario(a), b));
        assert.ok(asse.every(Number.isFinite));
        circa(Q.smentita(a, b), Math.sin((Q.divario(a, b) * Math.PI) / 360) ** 2, 1e-12);
    }
    assert.deepEqual(
        Q.treGiri(Q.nota('H')).map(v => Math.round(v)),
        [180, 90, 0]
    );
});

test('giri: tre colpi fanno l’errore di uno elevato al quadrato, e l’eco cancella gli scarti', () => {
    for (const e of [-0.2, -0.05, 0.03, 0.1, 0.25]) {
        circa(Q.manca(Q.COLPI.uno, e), Math.sin((Math.PI * e) / 2) ** 2, 1e-12);
        circa(Q.manca(Q.COLPI.tre, e), Q.manca(Q.COLPI.uno, e) ** 2, 1e-12);
    }
    const scarti = [-80, -35, 5, 20, 62];
    circa(Q.eco(scarti, true), 1, 1e-12);
    circa(Q.eco(scarti, false), scarti.reduce((s, g) => s + Math.cos((2 * g * Math.PI) / 180), 0) / 5, 1e-12);
});

test('registri: tre CNOT scambiano, e X con CNOT raggiungono tutte le tabelle di due bit', () => {
    assert.deepEqual(Q.destini(daTesto(2, 'CNOT 1 0; CNOT 0 1; CNOT 1 0')), Q.destini(daTesto(2, 'SWAP 1 0')));
    assert.equal(Q.destini(daTesto(2, 'H 0')), null);
    assert.deepEqual(Q.tragitti(daTesto(2, 'X 0; CNOT 0 1')), [
        [0, 1, 2, 3],
        [1, 0, 3, 2],
        [3, 0, 1, 2]
    ]);
    const quante = n => {
        const mosse = [];
        for (let a = 0; a < n; a++) {
            mosse.push(`X ${a}`);
            for (let b = 0; b < n; b++) if (a !== b) mosse.push(`CNOT ${a} ${b}`);
        }
        const tavole = mosse.map(m => Q.destini(daTesto(n, m))),
            viste = new Set([tavole[0].map((_, i) => i).join()]);
        for (const v of viste)
            for (const t of tavole)
                viste.add(
                    v
                        .split(',')
                        .map(i => t[i])
                        .join()
                );
        return viste.size;
    };
    assert.deepEqual([quante(2), quante(3)], [24, 1344]);
});

test('registri: il segno torna indietro, e uno scarto dimenticato rovina la risposta', () => {
    const dopo = (a, b) => Q.nomiDi(applica(Q.coppiaDi(a, b), { p: 'X', con: [1], su: [0] }));
    assert.deepEqual(dopo('+', '-'), ['-', '-']);
    assert.deepEqual(dopo('-', '-'), ['+', '-']);
    assert.deepEqual(dopo('1', '0'), ['1', '1']);
    assert.equal(dopo('+', '0'), null);
    const letti = (f, disfa) => Q.soltanto(finale(Q.conScarto(f, disfa)), [3, 2]).map(p => +p.toFixed(9));
    assert.deepEqual(letti('parita', true), [0, 0, 0, 1]);
    assert.deepEqual(letti('parita', false), [0.5, 0, 0, 0.5]);
    assert.deepEqual(letti('entrambi', true), [0.25, 0.25, 0.25, 0.25]);
    assert.deepEqual(letti('entrambi', false), [0.625, 0.125, 0.125, 0.125]);
    const s = Q.tuttiIValori([0, 1, 1, 2], 2);
    assert.deepEqual(
        probabilita(s).flatMap((p, i) => (p > 0.2 ? [i] : [])),
        [0, 5, 9, 14]
    );
    // il confronto con lo scambio controllato, su due stati qualunque
    for (const [a, b] of [
        [0.4, 1.9],
        [1, 1],
        [0, Math.PI]
    ]) {
        const C = daTesto(3, `RY(${a}) 1; RY(${b}) 0; H 2; CSWAP 2 1 0; H 2`);
        circa(Q.soltanto(finale(C), [2])[0], Q.confronto(Math.cos((a - b) / 2)), 1e-12);
    }
});

test('compilare: ventiquattro porte senza T, poi il doppio a ogni lettera, tutte diverse', () => {
    const chiave = q => {
        const s = q.find(x => Math.abs(x) > 1e-7) < 0 ? -1 : 1;
        return q.map(x => (Math.round(x * s * 1e5) / 1e5 + 0).toFixed(4)).join();
    };
    let tutte = 0;
    for (let t = 0; t <= 5; t++) {
        const l = [...Q.conT(t)];
        assert.equal(new Set(l.map(v => chiave(v.q))).size, l.length, `con ${t} T`);
        for (const v of l) {
            assert.equal(v.parola.replaceAll(/[^T]/g, '').length, t);
            circa(Q.divario(Q.catena([...v.parola].map(Q.nota)), v.q), 0, 1e-4, v.parola);
        }
        tutte += l.length;
        assert.equal(tutte, Q.quanteConT(t));
    }
    const passi = Q.piuVicine(Q.giro([0, 0, 1], 45), 2);
    circa(passi[1].divario, 0, 1e-5);
});

test('compilare: una porta controllata in tre pezzi, Toffoli in tre versioni', () => {
    for (let k = 0; k < 100; k++) {
        const q = giroACaso(),
            pezzi = Q.smonta(q);
        circa(Q.divario(Q.rimonta(pezzi, false), [1, 0, 0, 0]), 0, 1e-4);
        circa(Q.divario(Q.rimonta(pezzi, true), q), 0, 1e-4);
    }
    const T = daTesto(3, 'CCX 2 1 0');
    assert.ok(Q.uguali(daTesto(3, Q.TOFFOLI.radici), T));
    assert.ok(Q.uguali(daTesto(3, Q.TOFFOLI.sei), T));
    assert.ok(!Q.uguali(daTesto(3, Q.TOFFOLI.quasi), T));
    assert.deepEqual(Q.destini(daTesto(3, Q.TOFFOLI.quasi)), Q.destini(T));
    const { porte, doppie, t } = Q.conta(daTesto(3, Q.TOFFOLI.sei));
    assert.deepEqual([porte, doppie, t], [15, 6, 7]);
});

test('compilare: ogni riscrittura conserva il circuito, e la strada con gli scambi pure', () => {
    const nomi = 'H X Y Z S T Sdg Tdg SX SXdg CNOT CZ SWAP CCX CP(pi/2) RZ(pi/4) RX(pi/2) P(pi/8)'.split(' ');
    let accorciati = 0;
    for (let k = 0; k < 250; k++) {
        const C = circuitoACaso(3, 14, nomi),
            mosse = Q.semplifica(C);
        for (const m of mosse) {
            assert.ok(m.dopo.porte.length < m.prima.porte.length);
            assert.ok(Q.uguali(m.prima, m.dopo), m.regola);
        }
        accorciati += mosse.length > 0;
    }
    assert.ok(accorciati > 120, String(accorciati));
    const linea = [
        [0, 1],
        [1, 2],
        [2, 3]
    ];
    for (let k = 0; k < 60; k++) {
        const C = circuitoACaso(4, 8, ['H', 'T', 'CNOT', 'CZ', 'CP(pi/4)']),
            R = Q.instrada(C, linea);
        for (const g of R.porte) {
            const f = [...(g.con ?? []), ...g.su];
            if (f.length === 2) assert.equal(Math.abs(f[0] - f[1]), 1);
        }
        const mio = finale({ n: 4, porte: R.porte.map(g => ({ con: [], ...g })) }),
            suo = finale(C);
        for (let i = 0; i < 16; i++) {
            const j = R.posto.reduce((s, p, q) => s | (((i >> q) & 1) << p), 0);
            circa(mio.re[j], suo.re[i], 1e-9);
            circa(mio.im[j], suo.im[i], 1e-9);
        }
    }
});

test('compilare: l’elenco dei segni descrive lo stato dopo ogni porta', () => {
    for (let k = 0; k < 120; k++) {
        const C = circuitoACaso(3, 10, 'H S Sdg X Y Z CNOT CZ SWAP'.split(' ')),
            S = stati(C);
        Q.elenchi(C).forEach((righe, i) => {
            for (const r of righe) {
                const [segno, ...lettere] = Q.rigaDi(r, 3);
                let s = S[i];
                lettere.forEach((p, k) => {
                    if (p !== 'I') s = applica(s, { p, con: [], su: [2 - k] });
                });
                s.re.forEach((x, j) => circa((segno === '−' ? -1 : 1) * x, S[i].re[j], 1e-9));
            }
        });
    }
    assert.equal(Q.elenchi(daTesto(1, 'H 0; T 0; H 0')).at(-1), null);
    // una T su un qubit fermo sull'asse z lascia le righe al loro posto
    assert.deepEqual(
        Q.elenchi(daTesto(2, 'T 1; Tdg 0; H 1; CNOT 1 0')).at(-1),
        Q.elenchi(daTesto(2, 'H 1; CNOT 1 0')).at(-1)
    );
    // la profondità conta i turni, il disegno ha bisogno di più colonne
    const doppio = daTesto(8, 'CNOT 0 1; CNOT 0 2; CNOT 1 3; CNOT 0 4; CNOT 1 5; CNOT 2 6; CNOT 3 7');
    assert.equal(Q.profondita(doppio), 3);
    assert.ok(colonne(doppio).length > 3);
    assert.equal(Q.profondita(daTesto(3, '')), 0);
});

test('programmi: Qiskit letto dal piccolo Python, con i suoi errori spiegati', () => {
    const { circuito, misure, uscita } = Q.leggiQiskit([
        'from qiskit import QuantumCircuit',
        'n = 3',
        'qc = QuantumCircuit(n)',
        'qc.h(n - 1)',
        'for k in range(n - 1, 0, -1):',
        '    qc.cx(k, k - 1)',
        'qc.p(pi / 2, 0)',
        'qc.measure_all()',
        'print(n)'
    ]);
    assert.equal(uscita, '3\n');
    assert.equal(misure.length, 3);
    assert.equal(ketTeX(finale(circuito)), '\\frac{1}{\\sqrt{2}}\\left(\\ket{000}+i\\ket{111}\\right)');
    const guasto = (...r) => Q.leggiQiskit(['qc = QuantumCircuit(2)', ...r]).guasto;
    assert.match(guasto('qc.h(2)').motivo, /manca/);
    assert.match(guasto('qc.cx(1)').motivo, /2 qubit/);
    assert.match(guasto('qc.cx(1, 1)').motivo, /diversi/);
    assert.match(guasto('qc.salta(1)').motivo, /non sa fare salta/);
    assert.equal(guasto('qc.h(range(2))', 'qc.cz(1, 0)'), null);
    // ciò che il laboratorio scrive si rilegge uguale
    const C = daTesto(3, 'H 2; CNOT 2 1; CCX 2 1 0; P(3pi/2) 0; Sdg 1; RY(0.3) 1; CP(pi/4) 2 0; SWAP 1 0; SXdg 2');
    assert.ok(Q.uguali(Q.leggiQiskit(qiskit(C).split('\n')).circuito, C));
});

test('programmi: Q# e OpenQASM, porta per porta', () => {
    const C = daTesto(3, 'H 2; CNOT 2 1; CCX 2 1 0; P(3pi/2) 0; Sdg 1; CP(pi/4) 1 0; CSXdg 2 0; CSWAP 2 1 0; CZ 1 0'),
        corpo = Q.qsharp(C)
            .split('\n')
            .filter(r => r.startsWith('    '))
            .slice(1, -1)
            .map(r => r.trim());
    assert.deepEqual(corpo, [
        'H(q[2]);',
        'CNOT(q[2], q[1]);',
        'CCNOT(q[2], q[1], q[0]);',
        'R1(3.0*PI()/2.0, q[0]);',
        'Adjoint S(q[1]);',
        'Controlled R1([q[1]], (PI()/4.0, q[0]));',
        'Controlled Adjoint SX([q[2]], q[0]);',
        'Controlled SWAP([q[2]], (q[1], q[0]));',
        'CZ(q[1], q[0]);'
    ]);
    assert.deepEqual(Q.qasm(C).split('\n').slice(4, -1), [
        'h q[2];',
        'cx q[2], q[1];',
        'ccx q[2], q[1], q[0];',
        'p(3*pi/2) q[0];',
        'sdg q[1];',
        'cp(pi/4) q[1], q[0];',
        'ctrl @ inv @ sx q[2], q[0];',
        'cswap q[2], q[1], q[0];',
        'cz q[1], q[0];'
    ]);
});

test('programmi: frequenze, esecuzioni che servono, l’esperimento con i guasti', () => {
    assert.equal(Q.quanteEsecuzioni(0.5, 0.01), 2500);
    const finali = Array.from({ length: 300 }, (_, k) => Q.corsaDi(0.3, 400, k + 1).at(-1)),
        media = finali.reduce((a, b) => a + b, 0) / 300,
        scarto = Math.sqrt(finali.reduce((a, b) => a + (b - 0.3) ** 2, 0) / 300);
    circa(media, 0.3, 0.005);
    circa(scarto, Q.scartoTipico(0.3, 400), 0.003);
    const angoli = [0, 90, 45, -45],
        E = Q.esperimento({ angoli, colpi: 100000 });
    circa(E.vero, 2 * Math.SQRT2, 1e-12);
    circa(E.S, E.vero, 4 * E.errore);
    circa(Q.esperimento({ angoli, intatte: 0.9, lettura: 0.05, colpi: 10 }).vero, 0.9 * 0.81 * 2 * Math.SQRT2, 1e-12);
    const S = Array.from({ length: 300 }, (_, k) => Q.esperimento({ angoli, colpi: 200, seme: k + 1 })),
        sparso = Math.sqrt(S.reduce((a, e) => a + (e.S - E.vero) ** 2, 0) / 300);
    circa(sparso, S[0].errore, 0.012);
});
