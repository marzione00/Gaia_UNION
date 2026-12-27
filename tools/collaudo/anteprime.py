"""Le immagini di presentazione del sito, in previews/: le usa README.md. Si rifanno quando l'aspetto cambia.

npm run build && python3 -m http.server 8137 -d dist &
python3 tools/collaudo/anteprime.py"""

from comune import RADICE, URL, attendi_ora, avvia
from playwright.sync_api import sync_playwright

CARTELLA = RADICE / 'previews'
SCHERMO = {'width': 1440, 'height': 900}

# Ogni immagine: il nome, l'istruzione che porta alla vista, i secondi che servono alla scena per assestarsi.
SITO = [
    ('galassia', "GAIA.atlas.close(); GAIA.route('galaxy')", 5),
    ('superficie', 'GAIA.enterPlanet(33); GAIA.descend()', 12),
    ('prova', "GAIA.route('terminale')", 5),
    ('frontiera', 'GAIA.apriFrontiera({})', 12),
]
LEZIONE = '/leggera.html#/frontiera?lezione=sistemi-lineari-1'


def scatta(pagina, nome):
    pagina.screenshot(path=CARTELLA / f'{nome}.jpg', type='jpeg', quality=86)
    print(nome, flush=True)


with sync_playwright() as p:
    browser = avvia(p)
    pagina = browser.new_page(viewport=SCHERMO)
    pagina.goto(URL, wait_until='domcontentloaded')
    attendi_ora(pagina, 'window.GAIA?.state.loaded', timeout=120000)
    pagina.evaluate('GAIA.store.data.atlas.guideDone = true; GAIA.state.tour = null; GAIA.state.keyGuide = false')
    for nome, istruzione, secondi in SITO:
        pagina.evaluate(istruzione)
        pagina.wait_for_timeout(secondi * 1000)
        pagina.evaluate('GAIA.state.toastUntil = 0')
        pagina.wait_for_timeout(600)
        scatta(pagina, nome)
    pagina = browser.new_page(viewport=SCHERMO)
    pagina.goto(URL + LEZIONE)
    pagina.wait_for_selector('.libro[data-formule=pronte]', timeout=60000)
    scatta(pagina, 'lezione')
    browser.close()
