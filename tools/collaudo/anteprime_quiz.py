# Schermate delle pagine dei quiz, per la revisione (2.1.0). Serve la cartella dist/ e Chromium.
import asyncio, os, sys
from pathlib import Path
from playwright.async_api import async_playwright

root = Path(os.environ.get('GAIA_ROOT', str(Path(__file__).resolve().parents[2])))
URL = os.environ.get('GAIA_URL', 'http://127.0.0.1:8151')
OUT = root / 'previews'


async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(headless=True, executable_path=os.environ.get('CHROMIUM_BIN', '/usr/bin/google-chrome'),
                                    args=['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--no-sandbox'])
        fatte = []
        for etichetta, size in [('desktop', {'width': 1600, 'height': 1000}), ('telefono', {'width': 390, 'height': 844})]:
            page = await b.new_page(viewport=size, device_scale_factor=2 if etichetta == 'telefono' else 1)
            await page.goto(URL, wait_until='domcontentloaded')
            await page.wait_for_function('Boolean(window.GAIA?.state.loaded)', timeout=60000)

            async def calma(ms=2200):
                await page.evaluate('() => { GAIA.state.toastUntil = 0; GAIA.state.keyGuide = false; }')
                await page.wait_for_timeout(ms)

            async def scatto(nome):
                await calma()
                f = OUT / f'quiz-{nome}-{etichetta}.png'
                await page.screenshot(path=str(f))
                fatte.append(f)
                print('scattata', f.name, flush=True)

            async def riga(testo):
                await page.evaluate('''(t) => { const e = document.querySelector('#editor'); e.focus(); e.value = t; e.dispatchEvent(new Event('input', { bubbles: true })); }''', testo)
                await page.evaluate('''() => document.querySelector('#editor').dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }))''')
                await page.wait_for_timeout(900)

            # 1. Il catalogo, da cui si apre la console.
            await page.evaluate("GAIA.route('catalogue')")
            await scatto('catalogo')

            # 2. La scheda di un'unità, con il pulsante della simulazione.
            await page.evaluate("() => { GAIA.state.selected = 3; GAIA.route('briefing'); }")
            await page.wait_for_timeout(900)
            await scatto('unita')

            # 3. La console appena aperta.
            await page.evaluate("GAIA.route('terminale')")
            await page.wait_for_timeout(1200)
            await riga('AIUTO')
            await scatto('console-aiuto')

            # 4. Un quesito in corso, con le alternative da toccare.
            await riga('SIM math-c04 6')
            await page.wait_for_function('Boolean(window.GAIA?.state.terminal?.run)', timeout=30000)
            await scatto('console-quesito')

            # 5. La risposta registrata, ripescata con INDIETRO.
            await page.evaluate("() => { const x = GAIA.buttons.find(b => b.id === 'term-scelta-B'); x && x.action(); }")
            await page.wait_for_timeout(400)
            await riga('INDIETRO')
            await scatto('console-risposta')

            # 6. Gli ambiti, con e senza la parte avanzata della dispensa.
            await riga('AVANZATI')
            await riga('AMBITI')
            await scatto('console-ambiti')

            # 7. Il referto della prova.
            await riga('AVANZATI NO')
            for lettera in ['A', 'C', 'B', 'D', 'E', 'A']:
                await page.evaluate('''(t) => { const e = document.querySelector('#editor'); e.focus(); e.value = t; e.dispatchEvent(new Event('input', { bubbles: true })); }''', lettera)
                await page.evaluate('''() => document.querySelector('#editor').dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }))''')
                await page.wait_for_timeout(200)
            await riga('CONSEGNA')
            await scatto('console-esito')

            # 8. Il ripasso di un errore, con la spiegazione.
            await riga('RIPASSA')
            await scatto('console-ripasso')

            # 9. La verifica della dispensa, che resta dov'era.
            await page.evaluate("() => { GAIA.state.selected = 7; GAIA.route('quiz'); }")
            await page.wait_for_timeout(1200)
            await scatto('verifica')

            # 10. Gli esiti nel taccuino del diario.
            await page.evaluate("() => { GAIA.state.journalTab = 'taccuino'; GAIA.state.scroll = 0; GAIA.route('journal'); }")
            await page.wait_for_timeout(900)
            await page.evaluate("() => { GAIA.state.scroll = GAIA.state.maxScroll; }")
            await scatto('taccuino')
            await page.close()
        await b.close()
        print('\n'.join(str(f) for f in fatte))

asyncio.run(main())
