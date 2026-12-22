# L'avvio e l'ingresso (2.8.0) in Chromium: la galassia del caricamento avanza davvero, si toglie quando il sito è
# pronto o quando qualcosa va storto, e dall'ingresso ogni pulsante porta dove dice, su computer e telefono.
import asyncio, os, sys
from pathlib import Path
from playwright.async_api import async_playwright

URL = os.environ.get('GAIA_URL', 'http://127.0.0.1:8155')
SCATTI = os.environ.get('GAIA_SCATTI')
out = []


def check(nome, valore, dettaglio=''):
    out.append(bool(valore))
    print(('PASS ' if valore else 'FAIL ') + nome, '' if valore else dettaglio, flush=True)


async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(headless=True, executable_path=os.environ.get('CHROMIUM_BIN', '/usr/bin/google-chrome'),
                                    args=['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--no-sandbox'])
        for dove, (w, h), touch in [('computer', (1440, 900), False), ('telefono', (390, 844), True), ('orizzontale', (844, 390), True)]:
            cx = await b.new_context(viewport={'width': w, 'height': h}, has_touch=touch, reduced_motion='reduce' if dove == 'orizzontale' else 'no-preference')
            page = await cx.new_page()
            errori = []
            page.on('pageerror', lambda e: errori.append(str(e)))
            page.on('console', lambda m: errori.append(m.text) if m.type == 'error' else None)
            # Le superfici dei pianeti arrivano con un poco di ritardo, così l'avvio si può osservare.
            async def lento(route):
                await asyncio.sleep(.12)
                await route.continue_()
            await page.route('**/assets/textures/**', lento)
            await page.goto(URL, wait_until='commit')
            viste, fasi = [], set()
            for _ in range(400):
                s = await page.evaluate("""() => { const a = document.querySelector('#avvio'); return { c: !!a, q: Number(a?.querySelector('.barra')?.getAttribute('aria-valuenow') || 0), f: a?.querySelector('.fase')?.textContent || '', via: !!a?.classList.contains('via'), testo: a?.querySelector('.frase')?.textContent || '', pronto: !!window.GAIA?.state.loaded, accesi: a?.querySelectorAll('.acceso').length || 0 }; }""")
                if s['c'] and not s['via']:
                    viste.append(s); fasi.add(s['f'])
                if s['pronto']:
                    break
                await page.wait_for_timeout(60)
            quote = [s['q'] for s in viste]
            check(f'{dove}: durante il caricamento si vede l’avvio, con la frase che presenta il sito', viste and 'Matematica, fisica, chimica e biologia' in viste[0]['testo'], str(viste[:1]))
            check(f'{dove}: la barra cresce e non torna mai indietro', len(set(quote)) >= 5 and quote == sorted(quote), str(quote))
            check(f'{dove}: le fasi hanno un nome', len(fasi) >= 2, str(fasi))
            check(f'{dove}: le discipline si accendono con l’avanzamento', viste and viste[-1]['accesi'] > viste[0]['accesi'], str([s['accesi'] for s in viste]))
            await page.wait_for_function("!document.querySelector('#avvio')", timeout=30000)
            check(f'{dove}: a sito pronto l’avvio si toglie dalla pagina', True)
            await page.wait_for_function("GAIA.atlas.sheet === 'welcome' && GAIA.buttons.some(b => b.id === 'atlas-welcome-map')", timeout=30000)
            if SCATTI:
                Path(SCATTI).mkdir(parents=True, exist_ok=True)
                await page.screenshot(path=f'{SCATTI}/ingresso-{dove}.png')

            async def premi(idp):
                q = None
                for _ in range(40):
                    q = await page.evaluate("i => { const b = GAIA.buttons.find(x => x.id === i && !x.disabled); return b && [b.x + b.w / 2, b.y + b.h / 2]; }", idp)
                    if q:
                        break
                    await page.wait_for_timeout(150)
                if not q:
                    return False
                await (page.touchscreen.tap(*q) if touch else page.mouse.click(*q))
                await page.wait_for_timeout(500)
                return True

            async def attesa(condizione, ms=15000):
                try:
                    await page.wait_for_function(condizione, timeout=ms)
                    return True
                except Exception:
                    return False

            stelle = await page.evaluate("GAIA.diagnostics().starsDrawn")
            check(f'{dove}: dietro l’ingresso c’è la galassia vera, con un milione di stelle', stelle == 1000000, str(stelle))
            nomi = await page.evaluate("GAIA.buttons.filter(b => b.id.startsWith('atlas-braccio-')).length")
            check(f'{dove}: i quattro bracci hanno il loro nome', nomi == (0 if dove == 'orizzontale' else 4), str(nomi))
            for idp, scena in [('atlas-welcome-study', 'catalogue'), ('atlas-welcome-sim', 'terminale'), ('atlas-welcome-paths', 'paths')]:
                ok = await premi(idp) and await attesa(f"GAIA.state.scene === '{scena}'")
                check(f'{dove}: {idp} apre {scena}', ok, await page.evaluate('GAIA.state.scene'))
                ok = await premi('home') and await attesa("GAIA.state.scene === 'galaxy' && GAIA.atlas.sheet === 'welcome'")
                check(f'{dove}: il nome GAIA riporta da {scena} all’ingresso', ok, str(await page.evaluate('[GAIA.state.scene, GAIA.atlas.sheet]')))
            if nomi:
                ok = await premi('atlas-braccio-3') and await attesa("GAIA.atlas.sheet === null && GAIA.state.sector === 3 && GAIA.atlas.module.sector === 3")
                check(f'{dove}: il nome di un braccio apre la mappa su quella disciplina', ok)
                await premi('home')
            await (page.touchscreen.tap(w * .7, h * .36) if touch else page.mouse.click(w * .55, h * .2))
            check(f'{dove}: un tocco sulla galassia porta alla mappa', await attesa("GAIA.atlas.sheet === null && GAIA.state.scene === 'galaxy'"))
            check(f'{dove}: la camera torna a quella della mappa', await attesa("!GAIA.state.atlasIngresso"))
            await premi('home')
            await attesa("GAIA.atlas.sheet === 'welcome'")
            if w < 850:
                ok = await premi('menu') and await premi('mobile-moduli') and await attesa("GAIA.state.scene === 'moduli'")
            else:
                ok = await premi('nav-moduli') and await attesa("GAIA.state.scene === 'moduli'")
            check(f'{dove}: dall’ingresso si usa anche la barra del sito', ok, await page.evaluate('GAIA.state.scene'))
            check(f'{dove}: nessun errore in pagina', not errori, str(errori[:3]))
            await cx.close()

        # Un file che manca: l'avvio lascia il posto al messaggio e alla versione leggera.
        page = await b.new_page(viewport={'width': 1280, 'height': 800})
        await page.route('**/content/catalogue.json*', lambda r: r.abort())
        await page.goto(URL, wait_until='commit')
        await page.wait_for_function("getComputedStyle(document.querySelector('#error')).display !== 'none'", timeout=60000)
        check('guasto: l’avvio si toglie e il messaggio resta leggibile', await page.evaluate("!document.querySelector('#avvio')"))
        check('guasto: resta il collegamento alla versione leggera', await page.evaluate("!!document.querySelector('#error a[href*=leggera]')"))
        await b.close()
    print(f'{sum(out)}/{len(out)}')
    sys.exit(0 if all(out) else 1)


asyncio.run(main())
