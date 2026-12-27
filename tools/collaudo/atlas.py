"""La mappa della galassia nel sito 3D: l'ingresso, la ricerca, le schede, i percorsi, il testo grande, la guida, la
tastiera, il tocco sul telefono, ciò che resta dopo una ricarica. Prova anche la grafica: il disegno del processore non
certifica una scheda video vera né Safari."""

from comune import SCATTI, URL, attendi_ora, avvia, check, fine
from playwright.sync_api import sync_playwright

DIARIO = 'gaia.beyond-knowledge.v1'
LEGGERO = f"""if (!localStorage.getItem('{DIARIO}'))
    localStorage.setItem('{DIARIO}', JSON.stringify({{ schema: 1, preferences: {{ graphics: 'low', motion: false }} }}));"""

# Il primo punto della mappa abbastanza lontano dai bordi del riquadro libero.
PUNTO_IN_VISTA = """margini => {
    const r = GAIA.atlas.layout.map, [lato, sopra, sotto] = margini;
    return GAIA.world.projections.find(p => p.depth > 0 && p.x > r.x + lato && p.x < r.x + r.w - lato
        && p.y > r.y + sopra && p.y < r.y + r.h - sotto && GAIA.world.pick(p.x, p.y, GAIA.state)?.index === p.index);
}"""


class Mappa:
    def __init__(self, pagina):
        self.pagina = pagina
        self.errori = []
        pagina.on('pageerror', lambda e: self.errori.append(str(e)))
        pagina.on('response', lambda r: self.errori.append(f'{r.status} {r.url}') if r.status >= 400 else None)

    def pronta(self):
        attendi_ora(
            self.pagina,
            'window.GAIA && GAIA.atlas && GAIA.state.loaded && GAIA.diagnostics().frameCount > 2',
            timeout=150000,
        )

    def fotogramma(self):
        n = self.pagina.evaluate('GAIA.diagnostics().frameCount')
        attendi_ora(self.pagina, 'n => GAIA.diagnostics().frameCount > n', arg=n, timeout=30000)

    def fai(self, istruzione):
        self.pagina.evaluate(istruzione)
        self.fotogramma()

    def premi(self, pulsante, dito=False):
        attendi_ora(
            self.pagina, 'id => GAIA.buttons.some(b => b.id === id && !b.disabled)', arg=pulsante, timeout=30000
        )
        x, y = self.pagina.evaluate(
            'id => { const b = GAIA.buttons.find(b => b.id === id); return [b.x + b.w / 2, b.y + b.h / 2]; }', pulsante
        )
        self.tocca(x, y) if dito else self.pagina.mouse.click(x, y)
        self.fotogramma()

    def tocca(self, x, y):
        self.pagina.touchscreen.tap(x, y)

    def tasto(self, nome):
        self.pagina.keyboard.press(nome)
        self.fotogramma()

    def check(self, nome, condizione):
        check(nome, self.pagina.evaluate(condizione), condizione)

    def scatto(self, nome):
        self.pagina.screenshot(path=SCATTI / f'atlas-{nome}.png')


def ingresso_e_ricerca(m):
    m.check(
        'l’ingresso offre ricerca, percorsi e mappa',
        """GAIA.atlas.sheet === 'welcome' && ['search', 'paths', 'map'].every(
            x => GAIA.buttons.some(b => b.id === 'atlas-welcome-' + x))""",
    )
    m.pagina.keyboard.press('Escape')
    attendi_ora(m.pagina, 'GAIA.atlas.sheet === null && !GAIA.state.atlasIngresso', timeout=30000)
    m.fotogramma()
    m.check('la scena disegna un milione di stelle', 'GAIA.diagnostics().starsDrawn === 1000000')
    m.check(
        'trenta aree su quattro bracci, con i loro segni',
        """GAIA.world.systems.length === 30 && new Set(GAIA.world.systems.map(s => s.sector)).size === 4
            && GAIA.diagnostics().atlasMarkers > 0""",
    )
    m.check('aprire il sito non segna alcuna visita', 'GAIA.store.data.atlas.visited.length === 0')
    m.scatto('mappa')
    punto = m.pagina.evaluate(PUNTO_IN_VISTA, [50, 70, 50])
    m.pagina.mouse.move(punto['x'], punto['y'])
    m.pagina.wait_for_timeout(300)
    m.fotogramma()
    m.check('l’anteprima segue l’area sotto il puntatore', f'GAIA.atlas.hoverId === {punto["index"]}')
    m.premi('atlas-list')
    m.premi('atlas-search')
    m.pagina.locator('#atlas-search').fill('VSEPR')
    m.fotogramma()
    m.check('la ricerca trova un argomento per nome', "GAIA.atlas.results[0]?.id === 'chemistry-08'")
    m.premi('atlas-result-chemistry-08')
    m.check(
        'la ricerca centra l’unità senza entrarci',
        "GAIA.state.scene === 'galaxy' && GAIA.state.selected === 57 && GAIA.atlas.flight === null",
    )
    m.check(
        'la scheda elenca le unità dell’area',
        "['atlas-unit-chemistry-08', 'atlas-open-unit'].every(id => GAIA.buttons.some(b => b.id === id))",
    )


def schede_e_guida(m):
    m.fai("GAIA.atlas.open('detail')")
    m.premi('atlas-level-2')
    m.check(
        'la scheda si legge anche senza vederla',
        "GAIA.atlas.level === 2 && document.querySelector('#semantic-text').textContent.includes('Geometria')",
    )
    m.premi('atlas-close')
    m.premi('atlas-routes')
    m.premi('atlas-path-' + m.pagina.evaluate('GAIA.atlas.bundle.paths[0].id'))
    m.check('un percorso si disegna sulla mappa', "GAIA.renderer.meshes.has('atlas-route')")
    m.premi('atlas-access')
    m.premi('atlas-option-scale')
    m.premi('atlas-option-scale')
    m.premi('atlas-option-contrast')
    m.check(
        'testo grande e contrasto restano scelti',
        'GAIA.store.data.atlas.textScale === 1.4 && GAIA.renderer.highContrast === true',
    )
    m.premi('atlas-close')
    m.premi('atlas-open-unit')
    m.check(
        'dalla scheda si apre l’unità con un tocco',
        "GAIA.state.scene === 'mission' && GAIA.renderer.readingScale === 1.4",
    )
    m.fai("GAIA.route('galaxy')")
    m.premi('atlas-history')
    m.check(
        'la cronologia riporta alle visite',
        "GAIA.store.data.atlas.recent.length > 0 && GAIA.buttons.some(b => b.id.startsWith('atlas-resume-'))",
    )
    m.premi('atlas-close')
    m.premi('atlas-guide')
    m.premi('atlas-guide-next')
    m.check('la guida va avanti', 'GAIA.atlas.guideStep === 1')
    m.tasto('Escape')
    m.check('Esc chiude la guida', 'GAIA.atlas.sheet === null')
    m.pagina.locator('[data-id="scene-system-12"]').focus()
    m.tasto('Enter')
    m.check('la tastiera sceglie un’area', "GAIA.state.system === 12 && GAIA.state.scene === 'galaxy'")


def telefono(m):
    m.pagina.set_viewport_size({'width': 390, 'height': 844})
    m.fotogramma()
    m.fai('GAIA.atlas.reset()')
    m.scatto('telefono')
    m.fai("GAIA.atlas.open('detail')")
    m.scatto('telefono-testo-grande')
    m.premi('atlas-close', dito=True)
    punto = m.pagina.evaluate(PUNTO_IN_VISTA, [40, 75, 40])
    m.tocca(punto['x'], punto['y'])
    m.fotogramma()
    m.check('il primo tocco sceglie soltanto', "GAIA.state.scene === 'galaxy'")
    m.premi('atlas-explore', dito=True)
    m.check('il pulsante entra nell’area', "GAIA.state.scene === 'system'")
    m.fai('GAIA.backToParent()')
    m.premi('atlas-history', dito=True)
    m.check(
        'visitare e completare restano due cose diverse',
        """GAIA.store.data.atlas.visited.length > 0
            && Object.values(GAIA.store.data.courses).every(r => !r.completedAt)""",
    )
    m.pagina.reload(wait_until='domcontentloaded')
    m.pronta()
    m.check(
        'scelte e visite restano dopo una ricarica',
        '(({ textScale, contrast, visited }) => textScale === 1.4 && contrast === true && visited.length > 0)'
        '(GAIA.store.data.atlas)',
    )
    for w, h in [(320, 568), (844, 390)]:
        m.pagina.set_viewport_size({'width': w, 'height': h})
        m.fotogramma()
        m.fai("GAIA.atlas.open('list')")
        m.check(
            f'i comandi restano dentro lo schermo di {w}×{h}',
            'GAIA.buttons.every(b => b.x >= 0 && b.y >= 0 && b.x + b.w <= innerWidth + .1 && b.y + b.h <= innerHeight + .1)',
        )
        m.scatto(f'elenco-{w}x{h}')
        m.tasto('Escape')


with sync_playwright() as p:
    browser = avvia(p)
    contesto = browser.new_context(viewport={'width': 1280, 'height': 900}, has_touch=True, reduced_motion='reduce')
    contesto.add_init_script(LEGGERO)
    mappa = Mappa(contesto.new_page())
    mappa.pagina.goto(URL, wait_until='domcontentloaded', timeout=90000)
    mappa.pronta()
    mappa.fotogramma()
    ingresso_e_ricerca(mappa)
    schede_e_guida(mappa)
    telefono(mappa)
    mappa.check('la grafica non segnala errori', 'GAIA.diagnostics().webglError === 0')
    check('nessun errore e nessuna richiesta mancata', not mappa.errori, mappa.errori)
    browser.close()
fine()
