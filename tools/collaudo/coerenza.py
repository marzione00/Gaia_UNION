# Coerenza del sito dopo il cambio di dispensa e l'arrivo della console (2.1.0): percorre il sito come uno studente
# e controlla che le pagine dichiarate siano quelle giuste e che ogni entrata abbia la sua uscita.
import asyncio, os, sys
from pathlib import Path
from playwright.async_api import async_playwright

root = Path(os.environ.get('GAIA_ROOT', str(Path(__file__).resolve().parents[2])))
URL = os.environ.get('GAIA_URL', 'http://127.0.0.1:8155')
out = []


def check(nome, valore, dettaglio=''):
    out.append(bool(valore))
    print(('PASS ' if valore else 'FAIL ') + nome, dettaglio if not valore else '', flush=True)


async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(headless=True, executable_path=os.environ.get('CHROMIUM_BIN', '/usr/bin/google-chrome'),
                                    args=['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--no-sandbox'])
        for etichetta, size in [('desktop', {'width': 1600, 'height': 1000}), ('telefono', {'width': 390, 'height': 844})]:
            page = await b.new_page(viewport=size, device_scale_factor=1)
            errori = []
            page.on('pageerror', lambda e: errori.append(str(e)))
            page.on('console', lambda m: errori.append(m.text) if m.type == 'error' else None)
            await page.goto(URL, wait_until='domcontentloaded')
            await page.wait_for_function('Boolean(window.GAIA?.state.loaded)', timeout=60000)

            async def calma(ms=600):
                await page.wait_for_timeout(ms)

            async def premi(idpulsante):
                await calma(300)
                ok = await page.evaluate("(id) => { const b = GAIA.buttons.find(x => x.id === id && !x.disabled); if (!b) return false; b.action(); return true; }", idpulsante)
                await calma()
                return ok

            # La dispensa: ogni unità apre la pagina del proprio capitolo, con l'etichetta stampata coerente.
            unita = await page.evaluate("GAIA.catalogue.modules.filter(m => m.source && m.source.id === 'math-2026').map(m => ({ id: m.id, i: m.planetIndex, pdf: m.source.pdfPages, stampate: m.source.printedPages }))")
            check(f'{etichetta}: le venticinque unità di matematica dichiarano la dispensa', len(unita) == 25, str(len(unita)))
            disallineate = [u for u in unita if u['stampate'][0] != u['pdf'][0] - 12 or u['stampate'][1] != u['pdf'][1] - 12]
            check(f'{etichetta}: pagina stampata e pagina PDF restano a dodici di distanza', not disallineate, str(disallineate[:2]))
            fuori = [u for u in unita if u['pdf'][1] > 793 or u['pdf'][0] < 1]
            check(f'{etichetta}: nessuna unità esce dalle 793 pagine', not fuori, str(fuori[:2]))

            prova = unita[3]
            await page.evaluate("(i) => { GAIA.state.selected = i; GAIA.route('briefing'); }", prova['i'])
            await calma(900)
            check(f'{etichetta}: la scheda dell’unità si apre', await page.evaluate('GAIA.state.scene') == 'briefing')
            check(f'{etichetta}: la scheda offre la simulazione', await page.evaluate("GAIA.buttons.some(b => b.id === 'brief-sim')"))
            aperta = await premi('brief-source')
            check(f'{etichetta}: la scheda apre la dispensa', aperta and await page.evaluate('GAIA.state.scene') == 'pdf')
            pagina = await page.evaluate('({ pagina: GAIA.state.pdfPage, doc: GAIA.state.pdfDoc })')
            check(f'{etichetta}: la dispensa si apre sulla prima pagina dell’unità', pagina['pagina'] == prova['pdf'][0], f"{pagina} invece di {prova['pdf'][0]}")
            testo = await page.evaluate("(n) => (GAIA.state.pdfIndex || window.__pdf || []).length", 0)
            await page.evaluate("GAIA.backToParent()")
            await calma(800)
            check(f'{etichetta}: dalla dispensa si torna alla scheda', await page.evaluate('GAIA.state.scene') == 'briefing')

            # La simulazione dell'unità: parte dalla scheda e torna indietro.
            await premi('brief-sim')
            await page.wait_for_function("GAIA.state.scene === 'terminale'", timeout=20000)
            await page.wait_for_function('Boolean(window.GAIA?.state.terminal?.run)', timeout=40000)
            corsa = await page.evaluate('({ scope: GAIA.state.terminal.run.scope, n: GAIA.state.terminal.run.questions.length })')
            check(f'{etichetta}: la simulazione parte sull’unità della scheda', corsa['scope'] == prova['id'], str(corsa))
            check(f'{etichetta}: la prova dell’unità ha venti quesiti', corsa['n'] == 20, str(corsa))
            await page.evaluate("GAIA.backToParent()")
            await calma(800)
            check(f'{etichetta}: dalla console si torna alla scheda', await page.evaluate('GAIA.state.scene') == 'briefing')

            # Il catalogo: la console si apre da lì e la prova aperta riprende.
            await page.evaluate("GAIA.route('catalogue')")
            await calma(700)
            check(f'{etichetta}: il catalogo offre le simulazioni', await page.evaluate("GAIA.buttons.some(b => b.id === 'open-terminal')"))
            await premi('open-terminal')
            check(f'{etichetta}: il catalogo apre la console', await page.evaluate('GAIA.state.scene') == 'terminale')
            ripresa = await page.evaluate("Boolean(GAIA.state.terminal?.run) && GAIA.state.terminal.run.scope")
            check(f'{etichetta}: la prova lasciata aperta riprende', ripresa == prova['id'], str(ripresa))
            await page.evaluate("GAIA.backToParent()")
            await calma(700)
            check(f'{etichetta}: dalla console si torna al catalogo', await page.evaluate('GAIA.state.scene') == 'catalogue')

            # 2.2.0: la barra del sito porta alle simulazioni da qualunque pagina, e il benvenuto le offre per prime.
            await page.evaluate("GAIA.route('galaxy')")
            await calma(700)
            await page.evaluate("() => { if (GAIA.state.menu !== undefined && window.innerWidth < 850) GAIA.state.menu = true; }")
            await calma(500)
            voce = await page.evaluate("GAIA.buttons.some(b => b.id === 'nav-terminale' || b.id === 'mobile-terminale')")
            check(f'{etichetta}: la barra del sito porta alle simulazioni', voce)
            await page.evaluate("() => { GAIA.state.menu = false; GAIA.atlas.open('welcome'); }")
            await calma(600)
            benvenuto = await page.evaluate("GAIA.buttons.some(b => b.id === 'atlas-welcome-sim')")
            check(f'{etichetta}: il benvenuto offre di mettersi alla prova', benvenuto)
            await page.evaluate("GAIA.atlas.close()")
            await calma(400)

            # La verifica della dispensa resta dov'era.
            await page.evaluate("() => { GAIA.state.selected = 7; GAIA.route('quiz'); }")
            await calma(900)
            check(f'{etichetta}: la verifica di «Funzioni» si apre ancora', await page.evaluate('GAIA.state.scene') == 'quiz')
            await page.evaluate("GAIA.backToParent()")
            await calma(700)

            # Il diario: la scheda del taccuino esiste e accoglie gli esiti.
            await page.evaluate("() => { GAIA.state.journalTab = 'taccuino'; GAIA.route('journal'); }")
            await calma(800)
            check(f'{etichetta}: il taccuino si apre', await page.evaluate('GAIA.state.scene') == 'journal')
            check(f'{etichetta}: il diario tiene il posto delle simulazioni', await page.evaluate("Array.isArray(GAIA.store.data.simulazioni)"))

            # La ricerca del sito trova ancora le unità di matematica.
            trovate = await page.evaluate("GAIA.searchEntries().filter(e => String(e.key || '').includes('math-')).length")
            check(f'{etichetta}: la ricerca trova le unità di matematica', trovate >= 25, str(trovate))

            check(f'{etichetta}: nessun errore in console', not errori, '; '.join(errori[:3]))
            await page.close()
        await b.close()
    print(('TUTTO PASSA' if all(out) else 'QUALCOSA FALLISCE') + f' ({sum(out)}/{len(out)})')
    sys.exit(0 if all(out) else 1)

asyncio.run(main())
