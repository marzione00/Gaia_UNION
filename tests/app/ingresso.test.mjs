// L'ingresso (2.8.0): quattro vie spiegate, le voci brevi, i nomi dei bracci e l'inquadratura della galassia.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { catalogue, fixture, layoutErrors } from '../aiuti/atlas-fixture.mjs';
import { creaAmmasso } from '../../src/frontiera/ammasso.js';
import { Corona, scia } from '../../src/frontiera/corona.js';
import { stelle } from '../../src/frontiera/forme.js';
import { Scena } from '../../src/frontiera/scena.js';
import { inquadraOrbita, ORBITA, postiInOrbita, SCALA } from '../../src/navigation/attorno.js';
import { project } from '../../src/renderer/math.js';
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
const ammasso = creaAmmasso(JSON.parse(fs.readFileSync('content/frontiera/index.json', 'utf8')), catalogue.modules),
    /** La corona della frontiera con la scheda grafica finta, che ricorda le nuvole seminate e quelle disegnate. */
    corona = f => {
        const nuvole = new Map();
        Object.assign(f.R, {
            nuvole,
            disegnate: [],
            starCount: 1e6,
            makeCloud: id => nuvole.set(id, 0),
            fillCloud: (id, dati) => nuvole.set(id, nuvole.get(id) + dati.length / 7),
            drawCloud: (id, vp, o) => f.R.disegnate.push({ id, vp, o }),
            drawStars() {},
            drawEnvironment() {}
        });
        return new Corona(new Scena(f.R, ammasso));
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
        const c = corona(f);
        f.scena = c.scena;
        Object.assign(f.api, {
            satellites: () => c,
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
test('Ingresso con la frontiera: l’orbita sta nella finestra e i nomi non si coprono, oppure manca tutta', () => {
    for (const [w, h] of SCHERMI)
        for (const scale of [1, 1.2, 1.4])
            for (const voci of [true, false])
                for (const visita of [true, false]) {
                    const nome = `${w}x${h} ${scale} ${voci} ${visita}`,
                        f = ingresso(w, h, scale, { voci, visita, frontiera: true }),
                        { finestra: F, orbita, posti } = f.A.ingresso;
                    assert.deepEqual(layoutErrors(f), [], nome);
                    assert.ok(f.R.uiData.every(Number.isFinite), nome);
                    assert.ok(pulsanti(f, 'atlas-welcome-frontier').length, nome);
                    const g = pulsanti(f, 'atlas-galassia-');
                    assert.equal(g.length, orbita ? 5 : 0, nome);
                    assert.equal(posti.length, g.length, nome);
                    for (const b of g)
                        assert.ok(
                            b.x >= F.x - 1 &&
                                b.y >= F.y - 1 &&
                                b.x + b.w <= F.x + F.w + 1 &&
                                b.y + b.h <= F.y + F.h + 1,
                            `${nome} ${b.id}`
                        );
                    if (orbita) assert.ok(orbita.distanza > 60 && orbita.distanza < 700, `${nome} ${orbita.distanza}`);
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
        for (const p of f.A.ingresso.posti) {
            // Il nome sta fuori dalle stelle, sopra per la galassia in fondo e sotto per le altre, dentro il suo riquadro.
            assert.ok(p.nome >= p.b.y - 1e-6 && p.nome + p.riga <= p.b.y + p.b.h + 1e-6, `${w}x${h}`);
            assert.ok(p.nome + p.riga <= p.y - 0.8 * p.r || p.nome >= p.y + 0.8 * p.r, `${w}x${h}`);
            assert.ok(p.r >= 20, `${w}x${h}: raggio ${p.r}`);
        }
    }
    for (const { id } of ammasso.galassie) {
        const f = ingresso(1280, 900, 1, { frontiera: true });
        f.click('atlas-galassia-' + id);
        assert.deepEqual(f.vai, ['galassia ' + id]);
        assert.equal(f.A.sheet, null);
    }
});
test('Orbita: chi guarda la vede simmetrica, e dove la finestra è bassa manca', () => {
    assert.equal(inquadraOrbita({ x: 10, y: 20, w: 700, h: 120 }, 400), null);
    const { posti, centro } = inquadraOrbita({ x: 600, y: 90, w: 640, h: 400 }, 760),
        circa = (a, b) => assert.ok(Math.abs(a - b) < 1, `${a} ${b}`);
    // Dall'ordine del registro: sinistra, fondo, destra, davanti a sinistra, davanti a destra.
    circa(posti[1].x, centro.x);
    circa(posti[0].x + posti[2].x, 2 * centro.x);
    circa(posti[3].x + posti[4].x, 2 * centro.x);
    circa(posti[0].y, posti[2].y);
    circa(posti[3].y, posti[4].y);
    assert.ok(posti[1].r < posti[0].r && posti[0].r < posti[3].r, 'chi è vicino è più grande');
    for (const p of postiInOrbita(0.7)) circa(Math.hypot(...p), ORBITA);
    // Più la finestra è alta, più si guarda dall'alto.
    assert.ok(inquadraOrbita({ x: 0, y: 0, w: 760, h: 680 }, 1100).pitch > 0.8);
});
test('Orbita: la camera della mappa porta ogni galassia dove stanno il suo nome e il suo pulsante', () => {
    for (const [w, h] of [
        [390, 844],
        [768, 1024],
        [1280, 760]
    ]) {
        const f = ingresso(w, h, 1, { voci: false, frontiera: true }),
            { posti, orbita } = f.A.ingresso,
            c = f.api.satellites();
        for (let k = 0; k < 24; k++) f.draw();
        // Una galassia ogni quattro quadri va alla scheda grafica.
        assert.ok(c.pronta);
        assert.equal(f.scena.semi.size, 5);
        const centro = project([0, 0, 0], f.world.vp, w, h);
        assert.ok(Math.hypot(centro[0] - orbita.centro.x, centro[1] - orbita.centro.y) < 1, `${w}x${h} centro`);
        f.scena.corpi.slice(1).forEach((k, i) => {
            const p = project(k.centro, f.world.vp, w, h);
            assert.ok(Math.hypot(p[0] - posti[i].x, p[1] - posti[i].y) < 2, `${w}x${h} ${k.id}`);
            assert.equal(k.scala, SCALA);
            // Le stelle stanno attorno al loro posto e quasi nessuna sul nome.
            const a = stelle(k.forma, 4000, k.g.colore, 1);
            let vicine = 0,
                sulNome = 0;
            for (let q = 0; q < 4000; q++) {
                const s = project(f.scena.fuori(k, [...a.subarray(q * 7, q * 7 + 3)]), f.world.vp, w, h);
                if (Math.hypot(s[0] - p[0], s[1] - p[1]) < posti[i].r * 1.12) vicine++;
                if (s[1] > posti[i].nome && s[1] < posti[i].nome + posti[i].riga) sulNome++;
            }
            assert.ok(vicine > 3700, `${w}x${h} ${k.id}: ${vicine}`);
            assert.ok(sulNome < 260, `${w}x${h} ${k.id}: ${sulNome} stelle sul nome`);
        });
    }
});
test('Scia: le stelle seguono l’orbita e sono più fitte vicino alle galassie', () => {
    const a = scia(
            ammasso.galassie.map(g => g.colore),
            6000
        ),
        posti = postiInOrbita(0);
    let vicine = 0;
    for (let i = 0; i < 6000; i++) {
        const [x, y, z, ...resto] = a.subarray(i * 7, i * 7 + 7);
        assert.ok(Math.abs(Math.hypot(x, z) - ORBITA) < 14 && Math.abs(y) < 7);
        assert.ok(resto.every(v => v >= 0 && v < 3));
        if (posti.some(p => Math.hypot(p[0] - x, p[2] - z) < 16)) vicine++;
    }
    assert.ok(vicine > 3000, String(vicine));
});
test('Volo: dall’ingresso si entra in una galassia senza salti, e lo stesso volo riporta all’ingresso', () => {
    const w = 1280,
        h = 760,
        f = ingresso(w, h, 1, { voci: false, frontiera: true }),
        S = f.scena,
        tutto = { x: 8, y: 152, w: 1264, h: 566 },
        libero = { x: 8, y: 152, w: 840, h: 566 },
        da = f.A.posaIngresso(),
        dove = k => project(k.centro, S.vp, w, h),
        passo = (stato, altro = {}) => S.aggiorna(stato, libero, { tutto, ms: 16, ...altro });
    for (let k = 0; k < 24; k++) f.draw();
    const k = S.corpo('quantum'),
        { posti } = f.A.ingresso;
    passo({ galassia: 'quantum' }, { da });
    assert.ok(S.volo && S.corona);
    let prima = dove(k),
        quadri = 0;
    assert.ok(Math.hypot(prima[0] - posti[3].x, prima[1] - posti[3].y) < 4, 'si parte da dove si è premuto');
    while (S.volo && quadri++ < 300) {
        passo({ galassia: 'quantum' });
        const ora = dove(k);
        assert.ok(Math.hypot(ora[0] - prima[0], ora[1] - prima[1]) < 40, `salto al quadro ${quadri}`);
        prima = ora;
    }
    assert.ok(quadri > 80 && quadri < 130, `${quadri} quadri`);
    // Arrivati, un quadro dopo la galassia è nell'ammasso, e nella finestra è rimasta dov'era.
    assert.ok(S.arrivata && S.corona);
    const fermo = dove(k);
    passo({ galassia: 'quantum' });
    assert.ok(!S.arrivata && !S.volo);
    assert.ok(Math.hypot(dove(k)[0] - fermo[0], dove(k)[1] - fermo[1]) < 0.5);
    assert.equal(S.corona, null);
    // Il ritorno.
    const ingressoPosa = f.A.posaIngresso();
    passo({ ingresso: ingressoPosa });
    assert.ok(S.corona && S.volo.verso === 'fuori');
    assert.ok(Math.hypot(dove(k)[0] - fermo[0], dove(k)[1] - fermo[1]) < 4, 'si riparte da dove si era');
    quadri = 0;
    while (S.volo && quadri++ < 300) passo({ ingresso: ingressoPosa });
    assert.ok(quadri > 80 && quadri < 130 && S.arrivata, `${quadri} quadri`);
    assert.ok(Math.hypot(dove(k)[0] - posti[3].x, dove(k)[1] - posti[3].y) < 2, 'si arriva all’ingresso');
    S.disegna();
    S.trasloca();
    passo({}, { quieto: true });
    assert.equal(S.corona, null);
    assert.ok(S.corpi.every(c => c.scala < 0.6));
});
test('Dall’ingresso all’ammasso intero le galassie lasciano l’orbita e tornano ai loro posti', () => {
    const f = ingresso(1280, 760, 1, { voci: false, frontiera: true }),
        S = f.scena,
        tutto = { x: 8, y: 152, w: 1264, h: 566 },
        fresca = corona(f).scena;
    f.draw();
    assert.ok(S.corona);
    for (const s of [S, fresca]) s.aggiorna({}, tutto, { tutto, da: 'gaia' });
    assert.equal(S.corona, null);
    assert.deepEqual(
        S.corpi.map(k => [k.centro, k.scala, k.M]),
        fresca.corpi.map(k => [k.centro, k.scala, k.M])
    );
    assert.equal(S.volo.verso, 'fuori');
});
