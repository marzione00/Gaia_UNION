"""La frontiera vista dal sito 3D: dai laboratori all'elenco, un laboratorio con il suo indirizzo, una lezione che entra in
«Riprendi», il ritorno con Esc."""

from comune import attendi

from .visita import Visita

ULTIMA_LETTURA = """() => {
    const diario = Object.values(localStorage).find(t => t.includes('"schema"'));
    return JSON.parse(diario || '{}').ultimo?.id;
}"""


class Sito(Visita):
    GRAVI = ('error',)


async def giro(browser, lingua):
    v = await Sito.apre(browser, f'sito 3D {lingua}', lingua, {'width': 1280, 'height': 800})
    pg = v.pg
    await pg.goto(v.sito + '/index.html')
    await attendi(pg, 'window.GAIA?.state.loaded', timeout=120000)
    await pg.evaluate("GAIA.atlas.close(); GAIA.state.tour = null; GAIA.state.keyGuide = false; GAIA.route('lab')")
    await pg.wait_for_timeout(900)
    await pg.evaluate("GAIA.buttons.find(b => b.id === 'lab-frontiera').action()")
    await pg.wait_for_selector('.fr-galassie li', timeout=30000)
    v.check('la scheda Frontiera dei laboratori apre la pagina', '#/frontiera' in pg.url)
    await pg.locator('[data-va="lab:automi"]').click()
    await pg.wait_for_selector('.lab-grafo')
    v.check('un laboratorio ha il suo indirizzo', pg.url.endswith('#/frontiera?lab=automi'), pg.url)
    parola = pg.locator('.lab-comandi input')
    await parola.fill('1101')
    v.check('la tastiera resta al laboratorio', await parola.input_value() == '1101' and 'lab=automi' in pg.url)
    await pg.go_back()
    await pg.wait_for_selector('.fr-galassie li')
    await pg.locator('[data-va="lezione:autovalori-1"]').click()
    await pg.wait_for_selector('.libro[data-formule=pronte]', timeout=120000)
    await pg.wait_for_timeout(600)
    v.check('la lezione si apre ed entra in «Riprendi»', await pg.evaluate(ULTIMA_LETTURA) == 'autovalori-1')
    v.check('la lezione rimanda alle Artes', await pg.locator('.libro:not([hidden]) .artes a').count() > 0)
    await pg.keyboard.press('Escape')
    await pg.wait_for_selector('.fr-galassie li')
    await pg.keyboard.press('Escape')
    await pg.wait_for_selector('.fr-aperta')
    await pg.wait_for_timeout(700)
    ammasso = pg.url
    await pg.keyboard.press('Escape')
    await pg.wait_for_timeout(900)
    v.check(
        'Esc risale dalla lezione all’elenco, all’ammasso e ai laboratori',
        ammasso.endswith('#/frontiera') and '#/lab' in pg.url,
        [ammasso, pg.url],
    )
    await v.chiudi()
