"""L'ammasso e le mappe in 3D: dall'ingresso a una lezione, il ritorno livello per livello, il puntatore e i tasti."""

import os

from comune import attendi

from .visita import LEZIONI, STAZIONI, Visita

# L'indirizzo cambia subito e la camera parte al quadro seguente: si aspetta che la scena mostri la galassia
# dell'indirizzo, con i suoi punti.
FERMA = """() => {
    const A = window.GAIA?.ammasso,
        galassia = new URLSearchParams(location.hash.split('?')[1] || '').get('galassia');
    return A && GAIA.frontiera.mappa3D && !A.volo && A.pronta && (A.scelta || null) === galassia
        && (!galassia || A.punti.length > 0);
}"""

TESTO_DEL_PANNELLO = """() => [
    document.querySelector('.fr-lati').innerText,
    ...[...document.querySelectorAll('.fr-lati [aria-label]')].map(x => x.getAttribute('aria-label')),
    ...GAIA.buttons.filter(b => b.id.startsWith('ammasso-')).map(b => b.label)
].join(' ')"""

# Quante stazioni ha la mappa, quante escono dal riquadro libero, quante il puntatore manca, quanto il pannello scorre di
# lato e se la scheda della galassia è in vista.
MAPPA = """() => {
    const A = GAIA.ammasso, { x, y, w, h } = A.libero, pannello = document.querySelector('.fr-pannello'),
        scheda = document.querySelector('.fr-schede [aria-current]').getBoundingClientRect(),
        schede = document.querySelector('.fr-schede').getBoundingClientRect();
    return {
        stazioni: A.punti.length,
        fuori: A.punti.filter(p => p.x < x || p.x > x + w || p.y < y || p.y > y + h).length,
        mancate: A.punti.filter(p => A.sotto(p.x, p.y)?.stazione !== p.id).length,
        scorre: pannello.scrollWidth - pannello.clientWidth > 1,
        accesa: scheda.left >= schede.left - 1 && scheda.right <= schede.right + 1
    };
}"""


class Ammasso(Visita):
    GRAVI = ('error',)

    async def ferma(self):
        """Aspetta che la camera abbia finito di volare."""
        await attendi(self.pg, FERMA, timeout=90000)
        await self.pg.wait_for_timeout(400)

    async def premi(self, pulsante):
        await attendi(self.pg, 'x => GAIA.buttons.some(b => b.id === x)', arg=pulsante, timeout=30000)
        await self.pg.evaluate('x => GAIA.buttons.find(b => b.id === x).action()', pulsante)

    async def leggi(self):
        self.testi.append(await self.pg.evaluate(TESTO_DEL_PANNELLO))

    def luogo(self):
        return self.pg.url.split('#')[1].split('?unit')[0]


async def dall_ingresso_a_una_lezione(v, vista):
    pg = v.pg
    await v.premi('atlas-welcome-frontier')
    await v.ferma()
    galassie = await pg.evaluate(
        "GAIA.buttons.filter(b => b.id.startsWith('ammasso-')).map(({ id, x, y, w, h }) => ({ id, x, y, w, h }))"
    )
    v.check(
        'dall’ingresso si apre l’ammasso con sei galassie, tutte sullo schermo',
        len(galassie) == 6
        and pg.url.endswith('#/frontiera')
        and all(
            g['x'] > -2
            and g['x'] + g['w'] < vista['width'] + 2
            and g['y'] > 90
            and g['y'] + g['h'] < vista['height'] - 25
            for g in galassie
        ),
        galassie,
    )
    nomi = await pg.evaluate(
        "[...document.querySelectorAll('[data-id^=ammasso-]')].map(x => x.getAttribute('aria-label') || x.textContent)"
    )
    v.check('le galassie si leggono anche senza vederle', sum(len(n) > 12 for n in nomi) == 6, nomi)
    await v.leggi()
    await v.scatto('sei')
    quantum = next(g for g in galassie if g['id'] == 'ammasso-quantum')
    await pg.mouse.click(quantum['x'] + quantum['w'] / 2, quantum['y'] + quantum['h'] * 0.4)
    await attendi(pg, "location.hash.includes('galassia=quantum')", timeout=20000)
    await v.ferma()
    x, y, punti, stelle = await pg.evaluate("""() => {
        const p = GAIA.ammasso.punti.find(p => p.id === 'qubit');
        return [p.x, p.y, GAIA.ammasso.punti.length, GAIA.renderer.frameStats.stars];
    }""")
    v.check(
        'toccando una galassia ci si arriva, con le sue stazioni e le sue stelle',
        punti == STAZIONI['quantum'][0] and stelle > 20000,
        [punti, stelle],
    )
    await v.leggi()
    await v.scatto('galassia')
    await pg.mouse.click(x, y)
    await pg.wait_for_selector('.fr-quattro', timeout=20000)
    v.check(
        'toccando il segno della stazione compaiono le quattro lezioni',
        'stazione=qubit' in pg.url and await pg.locator('.fr-quattro button').count() == 4,
        pg.url,
    )
    await v.leggi()
    await pg.locator('.fr-quattro button').first.click()
    await pg.wait_for_selector('.libro[data-formule=pronte]', timeout=120000)
    await pg.wait_for_timeout(500)


async def ritorno(v):
    pg = v.pg
    luoghi = [v.luogo()]
    for _ in range(4):
        await pg.keyboard.press('Escape')
        # Dove il disegno è lento il tasto arriva con ritardo: si aspetta che il luogo cambi, al massimo venti secondi.
        for _ in range(80):
            await pg.wait_for_timeout(250)
            if v.luogo() != luoghi[-1]:
                break
        await pg.wait_for_timeout(750)
        luoghi.append(v.luogo())
    attesi = [
        '/frontiera?lezione=qubit-1',
        '/frontiera?galassia=quantum&stazione=qubit',
        '/frontiera?galassia=quantum',
        '/frontiera',
        '/galaxy',
    ]
    v.check('Esc risale di un livello alla volta', luoghi == attesi, luoghi)
    # Tre tocchi al massimo: la frontiera riapre l'ultima galassia, e da lì l'elenco porta a ogni lezione.
    await pg.evaluate("GAIA.apriFrontiera && GAIA.atlas.open('welcome')")
    await v.premi('atlas-welcome-frontier')
    await v.ferma()
    v.check('la frontiera riapre l’ultima galassia visitata', pg.url.endswith('galassia=quantum'), pg.url)
    # Due Esc nello stesso istante, prima che la pagina si ridisegni: succede su una macchina lenta, e sono due livelli.
    await pg.evaluate("""() => {
        for (let k = 0; k < 2; k++) dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    }""")
    await attendi(pg, "!location.hash.startsWith('#/frontiera')", timeout=20000)
    v.check('due Esc nello stesso istante salgono di due livelli', v.luogo() == '/galaxy', v.luogo())
    await pg.evaluate("GAIA.atlas.open('welcome')")
    await v.premi('atlas-welcome-frontier')
    await v.ferma()
    await pg.locator('.fr-elenco').click()
    await pg.wait_for_selector('.fr-galassie li')
    v.check('ingresso, elenco, lezione: tre tocchi', await pg.locator('[data-va^="lezione:"]').count() == LEZIONI)
    await pg.locator('.fr-galassie button').nth(1).click()
    await v.ferma()


async def mappe(v):
    """Ogni stazione dentro il riquadro libero, raggiungibile col puntatore."""
    for galassia, (stazioni, _) in STAZIONI.items():
        await v.pg.evaluate('galassia => GAIA.apriFrontiera({ galassia })', galassia)
        await attendi(v.pg, 'g => GAIA.ammasso.scelta === g', arg=galassia)
        await v.ferma()
        mappa = await v.pg.evaluate(MAPPA)
        v.check(
            f'{galassia}, {stazioni} stazioni in vista e raggiungibili, scheda accesa',
            mappa == {'stazioni': stazioni, 'fuori': 0, 'mancate': 0, 'scorre': False, 'accesa': True},
            mappa,
        )
        await v.leggi()


async def puntatore_e_tasti(v):
    """Il puntatore gira la vista, la rotella allontana fino a risalire; i tasti fanno lo stesso."""
    pg = v.pg
    giro = lambda: pg.evaluate('GAIA.ammasso.giro')
    libero = await pg.evaluate('GAIA.ammasso.libero')
    cx, cy = libero['x'] + libero['w'] / 2, libero['y'] + libero['h'] / 2
    prima = await giro()
    await pg.mouse.move(cx, cy)
    await pg.mouse.down()
    await pg.mouse.move(cx + 60, cy + 10, steps=5)
    await pg.mouse.up()
    await pg.wait_for_timeout(300)
    trascinata = await giro()
    await pg.evaluate('document.activeElement?.blur()')
    await pg.keyboard.press('ArrowLeft')
    con_i_tasti = await giro()
    await pg.keyboard.press('Home')
    v.check(
        'trascinando e con le frecce la mappa gira, Home la rimette dritta',
        abs(trascinata - prima) > 0.1 and con_i_tasti != trascinata and await giro() == 0,
        [prima, trascinata, con_i_tasti],
    )
    for _ in range(12):
        if pg.url.endswith('#/frontiera'):
            break
        await pg.mouse.wheel(0, 120)
        await pg.wait_for_timeout(60)
    await pg.wait_for_timeout(500)
    v.check('allontanandosi si risale all’ammasso', pg.url.endswith('#/frontiera'), pg.url)
    await v.ferma()
    await v.premi('ammasso-gaia')
    await attendi(pg, "GAIA.state.scene === 'galaxy'", timeout=30000)
    v.check('GAIA porta alla sua mappa', True)
    await v.premi('atlas-cluster')
    await v.ferma()
    v.check('dalla mappa il pulsante porta all’ammasso', pg.url.endswith('#/frontiera'), pg.url)


async def giro(browser, lingua, vista):
    v = await Ammasso.apre(
        browser, f'ammasso {"telefono" if vista["width"] < 850 else "largo"} {lingua}', lingua, vista
    )
    # GAIA_LENTO=4 rallenta il processore quattro volte: fa emergere le attese che un computer veloce nasconde.
    if os.environ.get('GAIA_LENTO'):
        sessione = await v.contesto.new_cdp_session(v.pg)
        await sessione.send('Emulation.setCPUThrottlingRate', {'rate': float(os.environ['GAIA_LENTO'])})
    await v.pg.goto(v.sito + '/index.html')
    await attendi(v.pg, 'window.GAIA?.state.loaded', timeout=120000)
    await v.pg.evaluate('GAIA.state.tour = null; GAIA.state.keyGuide = false; GAIA.store.data.atlas.guideDone = true')
    await dall_ingresso_a_una_lezione(v, vista)
    await ritorno(v)
    await mappe(v)
    await puntatore_e_tasti(v)
    await v.chiudi()
