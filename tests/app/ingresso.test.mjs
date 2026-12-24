// L'ingresso (2.8.0): quattro vie spiegate, le voci brevi, i nomi dei bracci e l'inquadratura della galassia.
import test from 'node:test';
import assert from 'node:assert/strict';
import { fixture, layoutErrors } from '../aiuti/atlas-fixture.mjs';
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
function ingresso(w, h, scale, { voci = true, visita = true, riduci = false } = {}) {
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
