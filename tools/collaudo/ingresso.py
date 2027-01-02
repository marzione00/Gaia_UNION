"""L'avvio e l'ingresso in Chromium: la galassia del caricamento avanza davvero, si toglie quando il sito è pronto o quando
qualcosa va storto, e dall'ingresso ogni pulsante porta dove dice, su computer e telefono."""

import asyncio

from comune import SCATTI, URL, attendi, avvia, check, fine, raccogli_errori
from playwright.async_api import async_playwright

# Ciò che proverebbe un testo riuscito a diventare marcatura: la politica di sicurezza deve fermare ogni prova.
OSTILE = """async () => {
    const attesa = ms => new Promise(f => setTimeout(f, ms)), fermati = [];
    document.addEventListener('securitypolicyviolation', e => fermati.push(e.effectiveDirective));
    window.eseguiti = [];
    const crea = (nome, campi) => document.body.append(Object.assign(document.createElement(nome), campi));
    document.body.insertAdjacentHTML('beforeend', '<img alt="comando nel testo" src="data:," onerror="eseguiti.push(this.alt)">');
    crea('script', { textContent: "eseguiti.push('script nella pagina')" });
    crea('script', { src: 'https://ostile.example/a.js', onload: () => eseguiti.push('script di un altro sito') });
    crea('script', { src: 'data:text/javascript,eseguiti.push("script in un indirizzo")' });
    crea('iframe', { src: 'https://ostile.example/' });
    crea('img', { src: 'https://ostile.example/i.png' });
    crea('base', { href: 'https://ostile.example/' });
    setTimeout(() => { try { (0, eval)("eseguiti.push('eval')"); } catch { fermati.push('eval'); } });
    await fetch('https://ostile.example/dati').then(() => eseguiti.push('richiesta a un altro sito'), () => {});
    await attesa(1200);
    return { eseguiti, fermati: [...new Set(fermati)].sort(), base: document.baseURI };
}"""
FERMATI = [
    'base-uri',
    'connect-src',
    'eval',
    'frame-src',
    'img-src',
    'script-src',
    'script-src-attr',
    'script-src-elem',
]


async def politica(b):
    """La politica di sicurezza, provata nelle quattro pagine con codice ostile e con i gesti che la pagina affida ai suoi script."""
    for pagina in ['/', '/leggera.html', '/en/', '/en/leggera.html']:
        page = await b.new_page()
        await page.goto(URL + pagina, wait_until='domcontentloaded')
        esito = await page.evaluate(OSTILE)
        check(f'politica {pagina}: nessun codice ostile parte', esito['eseguiti'] == [], str(esito))
        check(f'politica {pagina}: ogni prova è fermata', set(FERMATI) <= set(esito['fermati']), str(esito['fermati']))
        check(f'politica {pagina}: gli indirizzi restano quelli del sito', 'ostile' not in esito['base'], esito['base'])
        await page.close()

    page = await b.new_page()
    await page.goto(URL + '/#/moduli', wait_until='commit')
    await attendi(page, "document.querySelector('#avvio .altra')")
    esito = await page.evaluate("""() => {
        const a = document.querySelector('#avvio .altra');
        document.addEventListener('click', e => e.preventDefault());
        a.click();
        return [localStorage.getItem('gaia.lingua'), a.href];
    }""")
    check(
        'politica: il collegamento all’altra lingua ricorda la scelta e la vista',
        esito[0] == 'en' and esito[1].endswith('/en/#/moduli'),
        str(esito),
    )
    await page.close()


async def main():
    async with async_playwright() as p:
        b = await avvia(p)
        for dove, (w, h), touch in [
            ('computer', (1440, 900), False),
            ('telefono', (390, 844), True),
            ('orizzontale', (844, 390), True),
        ]:
            cx = await b.new_context(
                viewport={'width': w, 'height': h},
                has_touch=touch,
                reduced_motion='reduce' if dove == 'orizzontale' else 'no-preference',
            )
            page = await cx.new_page()
            errori = raccogli_errori(page)

            # Le superfici dei pianeti arrivano con un poco di ritardo, così l'avvio si può osservare.
            async def lento(route):
                await asyncio.sleep(0.12)
                await route.continue_()

            await page.route('**/assets/textures/**', lento)
            await page.goto(URL, wait_until='commit')
            viste, fasi = [], set()
            for _ in range(400):
                s = await page.evaluate(
                    """() => { const a = document.querySelector('#avvio'); return { c: !!a, q: Number(a?.querySelector('.barra')?.getAttribute('aria-valuenow') || 0), f: a?.querySelector('.fase')?.textContent || '', via: !!a?.classList.contains('via'), testo: a?.querySelector('.frase')?.textContent || '', pronto: !!window.GAIA?.state.loaded, accesi: a?.querySelectorAll('.acceso').length || 0 }; }"""
                )
                if s['c'] and not s['via']:
                    viste.append(s)
                    fasi.add(s['f'])
                if s['pronto']:
                    break
                await page.wait_for_timeout(60)
            quote = [s['q'] for s in viste]
            check(
                f'{dove}: durante il caricamento si vede l’avvio, con la frase che presenta il sito',
                viste and 'Matematica, fisica, chimica e biologia' in viste[0]['testo'],
                str(viste[:1]),
            )
            check(
                f'{dove}: la barra cresce e non torna mai indietro',
                len(set(quote)) >= 5 and quote == sorted(quote),
                str(quote),
            )
            check(f'{dove}: le fasi hanno un nome', len(fasi) >= 2, str(fasi))
            check(
                f'{dove}: le discipline si accendono con l’avanzamento',
                viste and viste[-1]['accesi'] > viste[0]['accesi'],
                str([s['accesi'] for s in viste]),
            )
            await attendi(page, "!document.querySelector('#avvio')", timeout=30000)
            check(f'{dove}: a sito pronto l’avvio si toglie dalla pagina', True)
            await attendi(
                page,
                "GAIA.atlas.sheet === 'welcome' && GAIA.buttons.some(b => b.id === 'atlas-welcome-map')",
                timeout=30000,
            )
            await page.screenshot(path=SCATTI / f'ingresso-{dove}.png')

            async def premi(idp):
                q = None
                for _ in range(40):
                    q = await page.evaluate(
                        'i => { const b = GAIA.buttons.find(x => x.id === i && !x.disabled); return b && [b.x + b.w / 2, b.y + b.h / 2]; }',
                        idp,
                    )
                    if q:
                        break
                    await page.wait_for_timeout(150)
                if not q:
                    return False
                await (page.touchscreen.tap(*q) if touch else page.mouse.click(*q))
                await page.wait_for_timeout(500)
                return True

            # Senza scheda grafica un volo di pochi fotogrammi può durare venti secondi.
            async def attesa(condizione, ms=60000):
                try:
                    await attendi(page, condizione, timeout=ms)
                    return True
                except Exception:
                    return False

            stelle = await page.evaluate('GAIA.diagnostics().starsDrawn')
            check(
                f'{dove}: dietro l’ingresso c’è la galassia vera, con un milione di stelle',
                stelle >= 1000000,
                str(stelle),
            )
            # Sul telefono i nomi delle discipline hanno il colore dei bracci nel testo e lasciano il posto alla frontiera.
            nomi = await page.evaluate("GAIA.buttons.filter(b => b.id.startsWith('atlas-braccio-')).length")
            check(f'{dove}: i quattro bracci hanno il loro nome', nomi == (4 if dove == 'computer' else 0), str(nomi))
            galassie = await page.evaluate(
                "GAIA.buttons.filter(b => b.id.startsWith('atlas-galassia-')).map(b => b.id.slice(15))"
            )
            check(
                f'{dove}: ai bordi ci sono le cinque galassie della frontiera',
                len(galassie) == (0 if dove == 'orizzontale' else 5),
                str(galassie),
            )
            # Un tocco vola dentro la galassia, e tornando indietro la camera riporta all'ingresso.
            for g in galassie[:: 1 if dove == 'computer' else 2]:
                ok = await premi('atlas-galassia-' + g) and await attesa(
                    f"GAIA.state.scene === 'frontiera' && location.hash === '#/frontiera?galassia={g}'"
                )
                check(f'{dove}: la galassia {g} si apre dall’ingresso', ok, await page.evaluate('location.hash'))
                ok = await attesa(
                    f"GAIA.ammasso.scelta === '{g}' && !GAIA.ammasso.volo && !GAIA.ammasso.corona && GAIA.ammasso.punti.length"
                )
                check(f'{dove}: il volo arriva dentro {g}, con le sue stazioni', ok)
                await page.go_back()
                ok = await attesa(
                    "GAIA.atlas.sheet === 'welcome' && !GAIA.state.rientro"
                    " && GAIA.buttons.filter(b => b.id.startsWith('atlas-galassia-')).length === 5"
                )
                check(f'{dove}: da {g} si torna all’ingresso', ok, await page.evaluate('location.hash'))
            for idp, scena in [
                ('atlas-welcome-study', 'catalogue'),
                ('atlas-welcome-sim', 'terminale'),
                ('atlas-welcome-paths', 'paths'),
            ]:
                ok = await premi(idp) and await attesa(f"GAIA.state.scene === '{scena}'")
                check(f'{dove}: {idp} apre {scena}', ok, await page.evaluate('GAIA.state.scene'))
                ok = await premi('home') and await attesa(
                    "GAIA.state.scene === 'galaxy' && GAIA.atlas.sheet === 'welcome'"
                )
                check(
                    f'{dove}: il nome GAIA riporta da {scena} all’ingresso',
                    ok,
                    str(await page.evaluate('[GAIA.state.scene, GAIA.atlas.sheet]')),
                )
            if nomi:
                ok = await premi('atlas-braccio-3') and await attesa(
                    'GAIA.atlas.sheet === null && GAIA.state.sector === 3 && GAIA.atlas.module.sector === 3'
                )
                check(f'{dove}: il nome di un braccio apre la mappa su quella disciplina', ok)
                await premi('home')
            centro = await page.evaluate(
                '(() => { const { finestra: f, orbita: o } = GAIA.atlas.ingresso, c = o?.centro;'
                ' return c ? [c.x, c.y] : [f.x + f.w * 0.7, f.y + f.h / 2]; })()'
            )
            await (page.touchscreen.tap(*centro) if touch else page.mouse.click(*centro))
            check(
                f'{dove}: un tocco sulla galassia porta alla mappa',
                await attesa("GAIA.atlas.sheet === null && GAIA.state.scene === 'galaxy'"),
            )
            check(f'{dove}: la camera torna a quella della mappa', await attesa('!GAIA.state.atlasIngresso'))
            await premi('home')
            await attesa("GAIA.atlas.sheet === 'welcome'")
            if w < 850:
                ok = (
                    await premi('menu')
                    and await premi('mobile-moduli')
                    and await attesa("GAIA.state.scene === 'moduli'")
                )
            else:
                ok = await premi('nav-moduli') and await attesa("GAIA.state.scene === 'moduli'")
            check(f'{dove}: dall’ingresso si usa anche la barra del sito', ok, await page.evaluate('GAIA.state.scene'))
            check(f'{dove}: nessun errore in pagina', not errori, str(errori[:3]))
            await cx.close()

        # Un file che manca: l'avvio lascia il posto al messaggio e alla versione leggera.
        page = await b.new_page(viewport={'width': 1280, 'height': 800})
        await page.route('**/content/catalogue.json*', lambda r: r.abort())
        await page.goto(URL, wait_until='commit')
        await attendi(page, "getComputedStyle(document.querySelector('#error')).display !== 'none'", timeout=60000)
        check(
            'guasto: l’avvio si toglie e il messaggio resta leggibile',
            await page.evaluate("!document.querySelector('#avvio')"),
        )
        check(
            'guasto: resta il collegamento alla versione leggera',
            await page.evaluate("!!document.querySelector('#error a[href*=leggera]')"),
        )
        await page.close()
        await politica(b)
        await b.close()
    fine()


asyncio.run(main())
