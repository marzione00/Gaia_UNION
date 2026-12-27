// L'ingresso (2.8.0): quattro vie spiegate, le voci brevi, i nomi dei bracci e l'inquadratura della galassia.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { fixture, layoutErrors } from '../aiuti/atlas-fixture.mjs';
import { Satelliti } from '../../src/frontiera/satelliti.js';
import { postiSatelliti } from '../../src/navigation/attorno.js';
import { VIE, TITOLO, LUNGA } from '../../src/navigation/ingresso.js';
import { UNIT_COUNT } from '../../src/scene/systems.js';

const SCHERMI = [
    [320, 568],
    [360, 640],
    [390, 844],
    [430, 932],
    [568, 320],
    [844, 390],
    [768, 1024],
    [800, 600],
    [1024, 768],
    [1280, 720],
    [1280, 900],
    [1600, 1000],
    [2560, 1300]
];
const ammasso = JSON.parse(fs.readFileSync('content/frontiera/index.json', 'utf8')),
    /** Le galassie della frontiera con la scheda grafica finta, che ricorda le nuvole seminate e disegnate. */
    satelliti = f => {
        const nuvole = [];
        Object.assign(f.R, {
            nuvole,
            makeCloud: (id, n) => nuvole.push({ id, n }),
            fillCloud: (id, dati) =>
                Object.assign(
                    nuvole.find(c => c.id === id),
                    { dati }
                ),
            drawCloud: (id, vp, o) =>
                Object.assign(
                    nuvole.find(c => c.id === id),
                    { vp, o }
                )
        });
        return new Satelliti(f.R, ammasso.galassie);
    };
function ingresso(w, h, scale, { voci = true, visita = true, riduci = false, frontiera = false } = {}) {
    const f = fixture(w, h, { scale });
    f.vai = [];
    Object.assign(f.api, {
        reducedMotion: () => riduci,
        openTeacher: () => f.vai.push('docente'),
        openSearch: () => f.vai.push('cerca')
    });
    if (voci)
        Object.assign(f.api, {
            lastActivity: () => ({ t: 'Il teorema fondamentale del calcolo integrale e le sue applicazioni' }),
            resumeLast: () => f.vai.push('riprendi')
        });
    if (visita) Object.assign(f.api, { startTour: p => f.vai.push('visita ' + p), tourDone: () => false });
    if (frontiera) {
        const s = satelliti(f);
        Object.assign(f.api, {
            satellites: () => s,
            openFrontier: () => f.vai.push('frontiera'),
            openGalaxy: id => f.vai.push('galassia ' + id)
        });
    }
    f.A.open('welcome');
    f.draw();
    return f;
}
test('Ingresso: a ogni misura e scala del testo ci sono tutte le vie, senza sovrapposizioni e dentro lo schermo', () => {
    for (const [w, h] of SCHERMI)
        for (const scale of [1, 1.2, 1.4])
            for (const voci of [true, false])
                for (const visita of [true, false]) {
                    const nome = `${w}x${h} ${scale} ${voci} ${visita}`,
                        f = ingresso(w, h, scale, { voci, visita }),
                        ids = f.U.buttons.map(b => b.id);
                    assert.deepEqual(layoutErrors(f), [], nome);
                    assert.ok(f.R.uiData.every(Number.isFinite), nome);
                    for (const [id] of VIE) assert.ok(ids.includes('atlas-' + id), nome + ' ' + id);
                    for (const id of ['welcome-search', 'welcome-class', ...(voci ? ['welcome-resume'] : [])])
                        assert.ok(ids.includes('atlas-' + id), nome + ' ' + id);
                    // Le scritte e i pulsanti restano fra la barra in alto e quella in basso.
                    for (const b of f.U.buttons)
                        assert.ok(b.y >= 86 && b.y + b.h <= h - 38, `${nome} ${b.id} ${b.y} ${b.h}`);
                    const nomi = ids.filter(i => i.startsWith('atlas-braccio-')).length;
                    assert.ok(nomi === 0 || nomi === 4, nome + ' nomi ' + nomi);
                    const D = f.A.ingresso;
                    assert.ok(D.testoY + D.ht + D.hs <= D.y0 + 1, `${nome}: il testo entra nelle vie`);
                }
});
test('Ingresso: sugli schermi comuni le vie sono spiegate e i quattro bracci hanno il loro nome', () => {
    for (const [w, h] of [
        [390, 844],
        [430, 932],
        [768, 1024],
        [1280, 720],
        [1280, 900],
        [1600, 1000]
    ]) {
        const f = ingresso(w, h, 1, { voci: false });
        assert.ok(f.A.ingresso.spiega, `${w}x${h} spiegazioni`);
        assert.ok(f.A.ingresso.sotto.length, `${w}x${h} testo`);
        assert.equal(f.U.buttons.filter(b => b.id.startsWith('atlas-braccio-')).length, 4, `${w}x${h} bracci`);
        assert.equal(f.U.buttons.filter(b => b.id.startsWith('atlas-welcome-tour-')).length, 3, `${w}x${h} visita`);
    }
});
test('Ingresso: ogni pulsante porta dove dice', () => {
    for (const [id, scena] of [
        ['study', 'catalogue'],
        ['sim', 'terminale'],
        ['paths', 'paths']
    ]) {
        const f = ingresso(1280, 900, 1);
        f.click('atlas-welcome-' + id);
        assert.equal(f.state.scene, scena);
        assert.equal(f.A.sheet, null);
    }
    let f = ingresso(1280, 900, 1);
    f.click('atlas-welcome-map');
    assert.equal(f.A.sheet, 'guide');
    assert.equal(f.state.scene, 'galaxy');
    f = ingresso(1280, 900, 1);
    f.click('atlas-braccio-2');
    assert.equal(f.A.sheet, null);
    assert.equal(f.state.sector, 2);
    assert.equal(f.A.module.sector, 2);
    f = ingresso(1280, 900, 1);
    for (const id of ['resume', 'search', 'class']) {
        f.A.open('welcome');
        f.click('atlas-welcome-' + id);
    }
    f = Object.assign(ingresso(1280, 900, 1, { voci: false }), { vai: f.vai });
    f.api.startTour = p => f.vai.push('visita ' + p);
    f.click('atlas-welcome-tour-docente');
    assert.deepEqual(f.vai, ['riprendi', 'cerca', 'docente', 'visita docente']);
    f = ingresso(390, 844, 1);
    assert.ok(f.A.tocco(200, 420));
    assert.equal(f.A.sheet, null);
    assert.ok(!f.A.tocco(200, 420));
});
test('Ingresso: la camera inquadra la galassia intera e torna alla mappa, subito quando il movimento è ridotto', () => {
    const f = ingresso(1280, 900, 1);
    f.state.paused = false;
    f.draw();
    const lontana = Math.hypot(...f.world.eye.map((v, i) => v - f.world.target[i]));
    assert.ok(lontana > 61, String(lontana));
    f.A.close();
    let t = 1000;
    const passi = [];
    for (let k = 0; k < 12; k++) {
        f.A.tick((t += 100));
        passi.push(f.state.atlasIngresso?.u ?? 0);
    }
    assert.ok(passi[0] < 1 && passi[0] > 0.8 && passi.at(-1) === 0);
    for (let k = 1; k < passi.length; k++) assert.ok(passi[k] <= passi[k - 1]);
    const g = ingresso(1280, 900, 1, { riduci: true });
    g.A.close();
    g.A.tick(2000);
    assert.equal(g.state.atlasIngresso, null);
    assert.deepEqual(g.state.atlasViewport, g.A.layout.map);
});
test('Ingresso: chi usa un lettore di schermo sente titolo, descrizione e vie', () => {
    const f = ingresso(1280, 900, 1),
        t = f.A.semanticText();
    assert.ok(t.startsWith(TITOLO));
    assert.ok(t.includes(LUNGA));
    assert.ok(LUNGA.includes(UNIT_COUNT + ' unità'));
    for (const [id, nome, lunga] of VIE)
        assert.equal(f.U.buttons.find(b => b.id === 'atlas-' + id).label, `${nome}. ${lunga}`);
});

const pulsanti = (f, inizio) => f.U.buttons.filter(b => b.id.startsWith(inizio));
test('Ingresso con la frontiera: le cinque galassie stanno ai bordi senza coprire nulla, oppure mancano tutte', () => {
    for (const [w, h] of SCHERMI)
        for (const scale of [1, 1.2, 1.4])
            for (const voci of [true, false])
                for (const visita of [true, false]) {
                    const nome = `${w}x${h} ${scale} ${voci} ${visita}`,
                        f = ingresso(w, h, scale, { voci, visita, frontiera: true }),
                        { finestra: F, centro: C, posti } = f.A.ingresso,
                        dentro = (b, r) => b.x >= r.x - 0.1 && b.y >= r.y - 0.1 && b.x + b.w <= r.x + r.w + 0.1;
                    assert.deepEqual(layoutErrors(f), [], nome);
                    assert.ok(f.R.uiData.every(Number.isFinite), nome);
                    assert.ok(pulsanti(f, 'atlas-welcome-frontier').length, nome);
                    const g = pulsanti(f, 'atlas-galassia-');
                    assert.ok(g.length === 0 || g.length === 5, `${nome}: ${g.length} galassie`);
                    assert.equal(g.length, posti.length, nome);
                    for (const b of g) assert.ok(dentro(b, F) && b.y + b.h <= F.y + F.h + 0.1, `${nome} ${b.id}`);
                    assert.ok(dentro(C, F) && C.w >= 100 && C.h >= 20, `${nome}: ${JSON.stringify(C)}`);
                    const bracci = pulsanti(f, 'atlas-braccio-').length;
                    assert.ok(bracci === 0 || bracci === 4, nome);
                }
});
test('Ingresso con la frontiera: sugli schermi comuni le galassie si vedono, hanno un nome e si aprono', () => {
    for (const [w, h] of [
        [390, 844],
        [430, 932],
        [768, 1024],
        [1280, 720],
        [1280, 900],
        [1600, 1000]
    ]) {
        const f = ingresso(w, h, 1, { voci: false, frontiera: true });
        assert.deepEqual(
            pulsanti(f, 'atlas-galassia-').map(b => b.label),
            ammasso.galassie.map(g => `${g.nome}, galassia della frontiera: ${g.materia}`),
            `${w}x${h}`
        );
        // Il nome di ogni galassia sta dentro il suo riquadro, sotto le stelle.
        for (const p of f.A.ingresso.posti) {
            assert.ok(p.nome > p.y && p.nome + (p.materia ? 34 : 15) <= p.b.y + p.b.h, `${w}x${h}`);
            assert.ok(p.r >= 20, `${w}x${h}: raggio ${p.r}`);
        }
        if (w >= 700) assert.equal(pulsanti(f, 'atlas-braccio-').length, 4, `${w}x${h}: bracci`);
    }
    for (const { id } of ammasso.galassie) {
        const f = ingresso(1280, 900, 1, { frontiera: true });
        f.click('atlas-galassia-' + id);
        assert.deepEqual(f.vai, ['galassia ' + id]);
        assert.equal(f.A.sheet, null);
    }
});
test('Ingresso con la frontiera: dove la finestra è bassa la galassia centrale la prende tutta', () => {
    const F = { x: 10, y: 20, w: 700, h: 120 };
    assert.deepEqual(postiSatelliti(F), { posti: [], centro: F });
    const alta = { x: 20, y: 200, w: 760, h: 680 },
        { posti, centro } = postiSatelliti(alta);
    // Fra le due file, dove c'è posto, la galassia centrale si allarga.
    assert.ok(centro.w > alta.w * 0.7);
    assert.ok(
        centro.y >= posti[0].b.y + posti[0].b.h * 0.9 && centro.y + centro.h <= posti[3].b.y + posti[3].b.h * 0.1
    );
});
test('Galassie ai bordi: le stelle stanno attorno al loro posto e accanto al nome', () => {
    const f = ingresso(1280, 900, 1, { voci: false, frontiera: true }),
        s = satelliti(f),
        { posti } = f.A.ingresso,
        { w, h } = f.R;
    // Una galassia per quadro va alla scheda grafica, così l'ingresso resta fluido.
    for (let k = 1; k <= 5; k++) {
        s.disegna(posti, { quieto: true });
        assert.equal(f.R.nuvole.length, k);
    }
    f.R.nuvole.forEach(({ id, n, dati, vp, o }, i) => {
        assert.equal(dati.length, n * 7);
        assert.ok(o.gain > 0 && o.pixels > 0);
        const p = posti[i];
        let vicine = 0,
            sulNome = 0;
        for (let k = 0; k < n; k++) {
            const [x, y, z] = dati.subarray(k * 7, k * 7 + 3),
                c = [0, 1, 3].map(r => vp[r] * x + vp[4 + r] * y + vp[8 + r] * z + vp[12 + r]),
                sx = ((c[0] / c[2] + 1) / 2) * w,
                sy = ((1 - c[1] / c[2]) / 2) * h;
            if (Math.hypot(sx - p.x, sy - p.y) <= p.r * 1.05) vicine++;
            if (sy > p.nome && sy < p.b.y + p.b.h) sulNome++;
        }
        assert.ok(vicine > n * 0.93, `${id}: ${vicine} stelle su ${n} vicino al centro`);
        assert.ok(sulNome < n * 0.06, `${id}: ${sulNome} stelle sul nome`);
    });
});
test('Galassie ai bordi: si accendono poco a poco, e subito quando il movimento è ridotto', () => {
    const f = ingresso(1280, 900, 1, { frontiera: true }),
        { posti } = f.A.ingresso,
        s = satelliti(f);
    s.disegna(posti, { ms: 90 });
    assert.ok(s.luce > 0 && s.luce < 0.2);
    s.disegna(posti, { quieto: true, sopra: ammasso.galassie[0].id });
    assert.equal(s.luce, 1);
    assert.deepEqual(
        s.corpi.map(k => k.accesa),
        [1, 0, 0, 0, 0]
    );
});
