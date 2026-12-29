// L'ammasso e le mappe delle galassie (3.4.0): le forme, i posti delle stazioni, la disposizione sugli schermi, la
// camera e i passi fra i luoghi.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { creaAmmasso } from '../../src/frontiera/ammasso.js';
import { FORME, RAGGIO, VISTE, ESTESE, griglia, mappa, nomiSettori, posti, stelle } from '../../src/frontiera/forme.js';
const leggi = p => fs.readFileSync(new URL('../../' + p, import.meta.url), 'utf8'),
    json = p => JSON.parse(leggi(p));
const A = creaAmmasso(json('content/frontiera/index.json'), json('content/catalogue.json').modules),
    { hypot } = Math;

test('le cinque forme nascono dallo stesso codice, uguali a ogni avvio e diverse fra loro', () => {
    const profili = [];
    for (const forma of FORME) {
        const a = stelle(forma, 6000, '#88aaff', 1),
            b = stelle(forma, 6000, '#88aaff', 1),
            c = stelle(forma, 6000, '#88aaff', 2);
        assert.equal(a.length, 42000);
        assert.deepEqual(a, b);
        assert.notDeepEqual(a, c);
        assert.ok(a.every(Number.isFinite));
        let dentro = 0;
        const conto = new Array(6).fill(0);
        for (let i = 0; i < 6000; i++) {
            const [x, y, z, r, g, bl, s] = a.subarray(i * 7, i * 7 + 7),
                d = hypot(x, y, z);
            assert.ok(d < 60, `${forma}: ${d}`);
            if (d < RAGGIO * 1.05) dentro++;
            conto[Math.min(5, Math.floor(d / 8))]++;
            assert.ok(r >= 0 && r <= 1 && g >= 0 && g <= 1 && bl >= 0 && bl <= 1 && s > 0 && s < 4);
        }
        assert.ok(dentro > 5400, `${forma}: ${dentro} stelle nel disco`);
        profili.push(conto);
    }
    for (let i = 0; i < 5; i++)
        for (let j = 0; j < i; j++)
            assert.ok(
                profili[i].reduce((n, v, k) => n + Math.abs(v - profili[j][k]), 0) > 600,
                `${FORME[i]} e ${FORME[j]} si somigliano`
            );
    assert.throws(() => stelle('quadrata', 10, '#ffffff'), /sconosciuta/);
    // Ogni galassia ha la propria forma, e ogni forma una vista e un'estensione.
    assert.deepEqual(A.galassie.map(g => g.forma).sort(), [...FORME].sort());
    for (const f of FORME) {
        assert.equal(VISTE[f].length, 2);
        assert.equal(ESTESE[f].length, 2);
    }
});
test('ogni stazione ha un posto suo, dentro la galassia e lontano dalle altre', () => {
    for (const g of A.galassie) {
        const { stazioni, settori } = posti(g),
            M = mappa(g, { lato: 460, punti: 50 });
        assert.deepEqual(
            stazioni.map(s => s.id),
            g.settori.flatMap(s => s.stazioni.map(u => u.id))
        );
        assert.equal(settori.length, g.settori.length);
        for (const s of stazioni) assert.ok(hypot(...s.posto) <= RAGGIO + 2, s.id);
        for (const a of M.stazioni) {
            assert.ok(
                a.xy.every(v => v > 8 && v < 452),
                a.id
            );
            for (const b of M.stazioni)
                if (a !== b) assert.ok(hypot(a.xy[0] - b.xy[0], a.xy[1] - b.xy[1]) > 15, `${a.id} e ${b.id}`);
        }
        // I nomi dei settori trovano tutti posto nella mappa disegnata, senza coprirsi.
        for (const s of M.settori) assert.ok(s.riquadro, `${g.nome}: ${s.nome} senza posto`);
        for (const a of M.settori)
            for (const b of M.settori)
                if (a !== b) {
                    const p = a.riquadro,
                        q = b.riquadro;
                    assert.ok(
                        p.x + p.w <= q.x || q.x + q.w <= p.x || p.y + p.h <= q.y || q.y + q.h <= p.y,
                        `${a.nome} su ${b.nome}`
                    );
                }
    }
    assert.deepEqual(nomiSettori([0, 0], [{ x: 5, y: 5, w: 500, h: 20 }], [], { x: 0, y: 0, w: 100, h: 100 }), [null]);
});
test('le sei galassie stanno su ogni schermo, con il posto per i nomi', () => {
    const forme = ['gaia', ...A.galassie.map(g => g.forma)];
    for (const [w, h] of [
        [304, 380],
        [344, 500],
        [374, 634],
        [404, 760],
        [560, 700],
        [750, 880],
        [830, 240],
        [1008, 560],
        [1350, 560],
        [1900, 880],
        [2540, 1200]
    ]) {
        const G = griglia({ x: 8, y: 100, w, h }, forme);
        assert.equal(G.celle.length, 6);
        for (const [i, c] of G.celle.entries()) {
            assert.ok(c.r >= 8 && c.cx > 8 && c.cx < 8 + w, `${w}x${h}`);
            assert.ok(c.base + 60 <= 100 + h + 14, `${w}x${h}: ${forme[i]} esce di sotto`);
            assert.ok(
                c.cx - c.r * ESTESE[forme[i]][0] >= c.x - 1 && c.cx + c.r * ESTESE[forme[i]][0] <= c.x + c.w + 1,
                `${w}x${h}: ${forme[i]} esce di lato`
            );
        }
    }
    assert.equal(griglia({ x: 8, y: 180, w: 374, h: 634 }, forme).colonne, 2);
    assert.equal(griglia({ x: 8, y: 170, w: 1350, h: 556 }, forme).colonne, 3);
    assert.equal(griglia({ x: 8, y: 140, w: 830, h: 210 }, forme).colonne, 6);
});

/** Un renderer finto: misura i testi a occhio e conta ciò che gli si chiede. */
const finto = (w, h) => ({
    w,
    h,
    uiData: [],
    nuvole: new Map(),
    disegnate: [],
    testi: [],
    linee: 0,
    starCount: 1000000,
    readingScale: 1,
    makeCloud(id) {
        this.nuvole.set(id, 0);
    },
    fillCloud(id, d) {
        this.nuvole.set(id, this.nuvole.get(id) + d.length / 7);
    },
    drawCloud(id, vp, o) {
        this.disegnate.push([id, o]);
    },
    drawMesh() {},
    drawEnvironment() {},
    drawStars() {},
    textWidth: (t, s) => String(t).length * ({ sub: 11, body: 8.6, mini: 7.6 }[s] || 7),
    text(t) {
        this.testi.push(String(t));
    },
    roundRect() {},
    rect() {},
    line() {},
    polyline() {
        this.linee++;
    }
});
const U = () => ({ buttons: [], focus: null, hover: null });

test('la camera porta ogni galassia nel riquadro libero, e le stazioni restano tutte in vista', async () => {
    const { Scena } = await import('../../src/frontiera/scena.js');
    for (const [w, h, libero, tutto] of [
        [1366, 768, { x: 8, y: 152, w: 922, h: 576 }, { x: 8, y: 162, w: 1350, h: 564 }],
        [390, 844, { x: 8, y: 164, w: 374, h: 300 }, { x: 8, y: 160, w: 374, h: 642 }],
        [844, 390, { x: 8, y: 158, w: 478, h: 190 }, { x: 8, y: 160, w: 828, h: 188 }],
        [1920, 1080, { x: 8, y: 152, w: 1476, h: 888 }, { x: 8, y: 162, w: 1904, h: 876 }]
    ]) {
        const R = finto(w, h),
            S = new Scena(R, A);
        S.conto = (n, t) => `${n} di ${t}`;
        let vai = null;
        S.aggiorna({}, tutto, { tutto, quieto: true });
        S.disegna();
        const u = U();
        S.scritte(u, {
            vai: id => {
                vai = id;
            },
            letta: () => false,
            stato: S.conto
        });
        assert.deepEqual(
            u.buttons.map(b => b.id).sort(),
            ['cybersecurity', 'dati', 'gaia', 'informatica', 'matematica', 'quantum'].map(x => 'ammasso-' + x)
        );
        assert.equal(R.disegnate.length, 6);
        for (const b of u.buttons) {
            assert.ok(b.x > -2 && b.x + b.w < w + 2 && b.y > 90 && b.y + b.h < h - 20, `${w}x${h}: ${b.id}`);
            assert.ok(b.w >= 44 && b.h >= 44);
            b.action();
            assert.equal(vai, b.id.slice(8));
            const c = [b.x + b.w / 2, b.y + b.h / 2];
            assert.deepEqual(S.sotto(...c), { galassia: b.id.slice(8) });
        }
        for (const g of A.galassie) {
            const prima = JSON.stringify(S.corpi.map(k => k.centro));
            S.aggiorna({ galassia: g.id }, libero, { tutto, quieto: true });
            assert.equal(S.volo, null);
            assert.equal(
                JSON.stringify(S.corpi.map(k => k.centro)),
                prima,
                'le galassie si spostano fra una vista e l’altra'
            );
            R.disegnate = [];
            S.disegna();
            assert.equal(R.disegnate[0][0], 'fr-' + g.id);
            assert.ok(R.disegnate.slice(1).every(d => d[0] === 'fr-dettaglio'));
            S.scritte(U(), { vai() {}, letta: () => false });
            assert.equal(
                S.punti.length,
                g.settori.reduce((n, s) => n + s.stazioni.length, 0)
            );
            for (const p of S.punti) {
                assert.ok(
                    p.x >= libero.x && p.x <= libero.x + libero.w && p.y >= libero.y && p.y <= libero.y + libero.h,
                    `${w}x${h} ${g.nome}: ${p.id} a ${p.x.toFixed(0)}, ${p.y.toFixed(0)}`
                );
                const q = S.sotto(p.x, p.y);
                assert.equal(q.stazione, p.id);
            }
        }
    }
});
test('il volo avvicina, le stelle arrivano un tratto per quadro, lo zoom risale di un livello', async () => {
    const { Scena } = await import('../../src/frontiera/scena.js'),
        R = finto(1366, 768),
        S = new Scena(R, A),
        tutto = { x: 8, y: 162, w: 1350, h: 564 },
        libero = { x: 8, y: 152, w: 922, h: 576 };
    S.conto = () => '';
    S.aggiorna({}, tutto, { tutto, da: 'gaia' });
    assert.equal(S.volo.verso, 'fuori');
    const vicino = hypot(...S.posa.eye.map((v, i) => v - S.posa.target[i]));
    let n = 0;
    while (S.volo && n++ < 200) S.aggiorna({}, tutto, { tutto, ms: 16 });
    assert.ok(n > 60 && n < 100, `volo di ${n} quadri`);
    assert.ok(hypot(...S.posa.eye.map((v, i) => v - S.posa.target[i])) > vicino * 1.5);
    assert.deepEqual([...R.nuvole.values()], [40000, 40000, 40000, 40000, 40000]);
    S.aggiorna({ galassia: 'dati' }, libero, { tutto, ms: 16 });
    assert.equal(S.volo.verso, 'dentro');
    assert.equal(S.sotto(400, 400), null);
    assert.equal(S.avvicina(2), false);
    for (let k = 0; k < 120; k++) S.aggiorna({ galassia: 'dati' }, libero, { tutto, ms: 16 });
    assert.equal(S.volo, null);
    assert.equal(R.nuvole.get('fr-dettaglio'), 200000);
    assert.equal(S.seminate(S.corpo('dati')), 240000);
    assert.equal(R.nuvole.get('fr-quantum'), 40000);
    assert.ok(S.pronta);
    // Allontanarsi oltre il limite fa risalire, una volta sola per gesto; un avvicinamento annulla la spinta.
    let su = 0;
    for (let k = 0; k < 4; k++) su += S.avvicina(1.12) ? 1 : 0;
    assert.equal(su, 0);
    S.avvicina(0.9);
    for (let k = 0; k < 6; k++) su += S.avvicina(1.12) ? 1 : 0;
    assert.equal(su, 1);
    S.gira(-4000, 4000);
    S.aggiorna({ galassia: 'dati' }, libero, { tutto, quieto: true });
    assert.ok(S.posa.eye.every(Number.isFinite));
    S.riporta();
    assert.equal(S.zoom, 1);
    // Con la grafica leggera la galassia aperta ha due tratti.
    const L = new Scena(finto(390, 844), A),
        t = { x: 8, y: 160, w: 374, h: 642 };
    for (let k = 0; k < 20; k++) L.aggiorna({ galassia: 'quantum' }, t, { tutto: t, qualita: 'low', quieto: true });
    assert.equal(L.seminate(L.corpo('quantum')), 80000);
});
/** Una pagina finta quanto basta a costruire la frontiera fuori dal browser. */
function documento() {
    const nodo = () => ({
        style: { setProperty() {} },
        classList: { toggle() {}, add() {}, remove() {} },
        dataset: {},
        hidden: false,
        innerHTML: '',
        append() {},
        addEventListener() {},
        querySelector: () => null,
        querySelectorAll: () => [],
        focus() {},
        setAttribute() {}
    });
    return { createElement: nodo, head: nodo(), body: nodo(), documentElement: nodo(), addEventListener() {} };
}
test('si risale di un livello alla volta, e una lezione si chiude dove è nata', async () => {
    const prima = globalThis.document;
    globalThis.document = documento();
    try {
        const { Frontiera } = await import('../../src/frontiera/pagina.js');
        for (const scena of [true, false]) {
            let uscite = 0;
            const F = new Frontiera({
                    ammasso: A,
                    scena,
                    fetchText: async () => '',
                    vai: d => F.mostra(d),
                    esci: () => {
                        uscite++;
                    }
                }),
                elenco = scena ? { vista: 'elenco' } : {};
            F.lettore.show = () => {};
            F.mostra({ stazione: 'qubit', galassia: 'dati' });
            assert.deepEqual(
                F.qui,
                { galassia: 'quantum', stazione: 'qubit' },
                'una stazione porta con sé la sua galassia'
            );
            assert.equal(F.mappa3D, scena);
            assert.equal(F.titolo(), 'Qubit e sfera di Bloch');
            F.sali();
            assert.deepEqual(F.qui, { galassia: 'quantum' });
            F.sali();
            assert.deepEqual(F.qui, {});
            assert.equal(uscite, 0);
            assert.equal(F.sali(), false);
            assert.equal(uscite, 1);
            // Da una stazione, anche passando a una lezione di un'altra stazione, si torna a quella della lezione aperta.
            F.mostra({ galassia: 'matematica', stazione: 'autovalori' });
            F.mostra({ lezione: 'autovalori-2' });
            assert.equal(F.lettore.labels.closeShort, 'Stazione');
            F.mostra({ lezione: 'qubit-1' });
            F.sali();
            assert.deepEqual(F.qui, { galassia: 'quantum', stazione: 'qubit' });
            F.mostra(elenco);
            F.mostra({ lezione: 'automi-3' });
            assert.equal(F.lettore.labels.closeShort, 'Elenco');
            F.sali();
            assert.deepEqual(F.qui, elenco);
            F.mostra({ galassia: 'informatica' });
            F.qui = { lab: 'automi' };
            assert.deepEqual(F.ritorno(), { galassia: 'informatica' });
            F.nascondi();
            assert.equal(F.prima, null);
            F.qui = { lab: 'bloch' };
            assert.deepEqual(F.ritorno(), { galassia: 'quantum', stazione: 'qubit' });
            // Nomi ignoti: si resta in un luogo che esiste.
            F.mostra({ lezione: 'inventata-1' });
            assert.deepEqual(F.qui, scena ? {} : { vista: 'elenco' });
            F.mostra({ galassia: 'andromeda' });
            assert.deepEqual(F.qui, {});
        }
        // Due Esc prima che la pagina si ridisegni salgono di due livelli, e il terzo esce.
        let chiesto = { galassia: 'quantum', stazione: 'qubit' },
            fuori = 0;
        const lenta = new Frontiera({
            ammasso: A,
            scena: true,
            fetchText: async () => '',
            vai: d => (chiesto = d),
            chiesto: () => chiesto,
            esci: () => fuori++
        });
        lenta.mostra(chiesto);
        lenta.sali();
        lenta.sali();
        assert.deepEqual([lenta.qui, chiesto, fuori], [{ galassia: 'quantum', stazione: 'qubit' }, {}, 0]);
        assert.equal(lenta.sali(), false);
        assert.equal(fuori, 1);
        // La rotella parte invece dal luogo disegnato: una spinta lunga vale un livello solo.
        lenta.sali(lenta.qui);
        assert.deepEqual([chiesto, fuori], [{ galassia: 'quantum' }, 1]);
        // Ogni laboratorio sta in una stazione della sua galassia.
        const { LABORATORI } = await import('../../src/frontiera/laboratori/indice.js');
        for (const [k, L] of Object.entries(LABORATORI)) assert.equal(A.stazione(L.stazione)?.galassia, L.galassia, k);
    } finally {
        globalThis.document = prima;
    }
});
