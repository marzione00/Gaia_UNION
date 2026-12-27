"""La versione leggera: unità, moduli, capitoli, prova, ripasso, pagina del docente, tastiera e telefono."""

import asyncio

from comune import MOTORE, SCATTI, URL, attendi, avvia, check, fine
from playwright.async_api import async_playwright

LEGGERA = URL + '/leggera.html'

A11Y = """() => { const g = [], nome = x => (x.getAttribute('aria-label') || x.textContent || x.closest('label')?.textContent || '').trim();
 const vis = x => x.offsetParent !== null || x.getClientRects().length;
 document.querySelectorAll('a,button,input,select').forEach(x => { if (vis(x) && !nome(x)) g.push('senza nome: ' + x.outerHTML.slice(0, 90)); });
 document.querySelectorAll('svg[role=img]').forEach(x => { if (!x.closest('mjx-container') && !x.getAttribute('aria-label')) g.push('figura senza descrizione'); });
 const ids = [...document.querySelectorAll('main [id]')].map(x => x.id); if (new Set(ids).size !== ids.length) g.push('id ripetuti');
 if (document.querySelectorAll('main h1').length !== 1) g.push('titoli di primo livello: ' + document.querySelectorAll('main h1').length);
 if (document.documentElement.scrollWidth > innerWidth + 1) g.push('scorrimento laterale ' + document.documentElement.scrollWidth);
 const lum = c => { const v = c.match(/[\\d.]+/g).slice(0, 3).map(x => x / 255).map(x => x <= .03928 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4); return .2126 * v[0] + .7152 * v[1] + .0722 * v[2]; };
 const fondo = x => { while (x) { const b = getComputedStyle(x).backgroundColor; if (!/rgba\\(.*, 0\\)|transparent/.test(b)) return b; x = x.parentElement; } return 'rgb(255,255,255)'; };
 document.querySelectorAll('main p, main a, main button, main label, main legend, main h1, main h2, main summary, main span, nav a').forEach(x => { if (!vis(x) || !x.innerText?.trim()) return; const a = lum(getComputedStyle(x).color), b = lum(fondo(x)), k = (Math.max(a, b) + .05) / (Math.min(a, b) + .05); if (k < 4.5) g.push('contrasto ' + k.toFixed(2) + ' ' + x.innerText.slice(0, 30)); });
 return [...new Set(g)].slice(0, 6); }"""


async def giro(b, nome, vista):
    ctx = await b.new_context(viewport=vista)
    pg = await ctx.new_page()
    errori, pesi = [], []
    pg.on('pageerror', lambda e: errori.append(str(e)))
    pg.on('console', lambda m: errori.append(m.text) if m.type == 'error' else None)
    pg.on('response', lambda r: pesi.append(int(r.headers.get('content-length', 0))))
    await pg.goto(LEGGERA)
    await pg.wait_for_selector('summary')
    quante = await pg.evaluate("[...document.querySelectorAll('details')].map(d => d.querySelectorAll('li').length)")
    check(
        f'{nome}: la pagina delle unità elenca le 125 unità delle quattro discipline',
        quante == [25, 40, 25, 35],
        str(quante),
    )
    # Sotto le unità, le cinque galassie della frontiera con i loro disegni.
    await attendi(pg, "document.querySelectorAll('.vetrina li a path').length === 5")
    galassie = await pg.evaluate("[...document.querySelectorAll('.vetrina li a')].map(a => a.getAttribute('href'))")
    check(
        f'{nome}: la prima pagina mostra le cinque galassie della frontiera',
        len(set(galassie)) == 5 and all(h.startswith('#/frontiera?galassia=') for h in galassie),
        str(galassie),
    )
    peso = sum(pesi) / 1e6
    check(f'{nome}: la prima pagina pesa meno di 1,5 MB', peso < 1.5, f'{peso:.2f}')
    print('   peso', round(peso, 2), 'MB in', len(pesi), 'richieste')
    a = await pg.evaluate(A11Y)
    check(f'{nome}: accessibilità delle unità', not a, str(a))
    await pg.screenshot(path=SCATTI / f'{nome}-unita.png')
    # Tastiera: il primo tabulatore porta al salto, poi si apre una disciplina con Invio.
    if MOTORE != 'webkit':
        await pg.reload()
        await pg.wait_for_selector('summary')
        await pg.evaluate('document.activeElement.blur()')
        await pg.locator('summary').nth(1).focus()
        await pg.keyboard.press('Enter')
        check(f'{nome}: la tastiera apre una disciplina', await pg.locator('details').nth(1).evaluate('x=>x.open'))
    await pg.locator('.vetrina li a').nth(2).click()
    await attendi(pg, '/Cogitastra/.test(document.title)')
    check(f'{nome}: dalla prima pagina si apre una galassia', galassie[2] in pg.url, pg.url)
    # Una prova con una figura, risposta per metà e consegnata.
    await pg.goto(LEGGERA + '#/prova?ambito=physics-04&seme=11&quesiti=12')
    await pg.reload()
    await pg.wait_for_selector('fieldset')
    check(f'{nome}: la prova mostra i suoi quesiti', await pg.locator('fieldset').count() == 12)
    await attendi(pg, "document.querySelectorAll('mjx-container').length > 5", timeout=30000)
    check(
        f'{nome}: le formule sono composte',
        '\\(' not in await pg.inner_text('main') and await pg.locator('mjx-merror').count() == 0,
    )
    a = await pg.evaluate(A11Y)
    check(f'{nome}: accessibilità della prova', not a, str(a))
    for i in range(6):
        await pg.locator(f'input[name=q{i}]').first.check()
    check(f'{nome}: il conto delle risposte segue le scelte', 'date: 6 su 12' in await pg.inner_text('#conto'))
    await pg.reload()
    await pg.wait_for_selector('fieldset')
    check(
        f'{nome}: ricaricando la pagina le risposte restano', await pg.locator('input[type=radio]:checked').count() == 6
    )
    await pg.screenshot(path=SCATTI / f'{nome}-prova.png', full_page=True)
    await pg.click('main form button')
    await pg.wait_for_selector('.voto')
    check(f'{nome}: la correzione porta esito e spiegazione di ogni quesito', await pg.locator('.esito').count() == 12)
    link = pg.locator('main ul a').first
    check(
        f'{nome}: un concetto debole porta a un modulo',
        '#/moduli?unit=physics-04' in (await link.get_attribute('href')),
    )
    a = await pg.evaluate(A11Y)
    check(f'{nome}: accessibilità della correzione', not a, str(a))
    await pg.screenshot(path=SCATTI / f'{nome}-esito.png')
    voto = await pg.inner_text('.voto')
    storia = "JSON.parse(localStorage.getItem('gaia.beyond-knowledge.v1')).simulazioni.length"
    await link.click()
    await pg.wait_for_selector('.libro:not([hidden]) h1', timeout=30000)
    check(f'{nome}: il modulo si apre', len(await pg.inner_text('.libro:not([hidden])')) > 2000)
    a = await pg.evaluate(
        A11Y.replace("'main h1'", "'main:not([hidden]) h1'").replace("'main [id]'", "'.libro-indice [id]'")
    )
    check(f'{nome}: accessibilità del modulo', not a, str(a))
    larga = await pg.evaluate(
        "(() => { const c = document.querySelector('.libro:not([hidden]) .libro-colonna').getBoundingClientRect(); return [c.left >= 0, c.right <= innerWidth + 1, Math.round(c.width)]; })()"
    )
    check(f'{nome}: la colonna del modulo sta nello schermo', larga[0] and larga[1], str(larga))
    check(f'{nome}: un solo contenuto principale nel lettore', await pg.locator('main:visible').count() == 1)
    await pg.go_back()
    await pg.wait_for_selector('.voto')
    check(f'{nome}: tornando dal modulo si ritrova la correzione', await pg.inner_text('.voto') == voto)
    await pg.reload()
    await pg.wait_for_selector('.voto')
    check(
        f'{nome}: ricaricando resta la correzione, contata una volta',
        await pg.inner_text('.voto') == voto and await pg.evaluate(storia) == 1,
    )
    # Dall'elenco a un modulo, poi Indietro due volte: elenco, unità.
    await pg.goto(LEGGERA + '#/')
    await pg.wait_for_selector('summary')
    await pg.goto(LEGGERA + '#/moduli?unit=physics-04')
    await pg.wait_for_selector('.moduli-apri')
    check(
        f'{nome}: l’elenco dei moduli parla di unità', 'tazion' not in await pg.inner_text('.libro.moduli .libro-piede')
    )
    await pg.locator('.moduli-apri').nth(1).click()
    await pg.wait_for_selector('.libro-capitolo')
    check(f'{nome}: il modulo entra nell’indirizzo', '&m=m' in pg.url)
    await pg.go_back()
    await pg.wait_for_selector('.moduli-elenco >> visible=true')
    check(f'{nome}: Indietro riporta all’elenco', '&m=' not in pg.url)
    await pg.go_back()
    await pg.wait_for_selector('main summary')
    check(f'{nome}: Indietro riporta alle unità', await pg.locator('.libro:visible').count() == 0)
    await pg.goto(LEGGERA + '#/moduli?unit=math-p02&m=m02')
    await pg.wait_for_selector('.libro-capitolo mjx-container[display=true]', timeout=30000)
    await pg.wait_for_timeout(1500)
    larga = await pg.evaluate(
        "document.querySelector('.libro:not([hidden]) .libro-colonna').getBoundingClientRect().right <= innerWidth + 1"
    )
    check(f'{nome}: le formule larghe lasciano la colonna nello schermo', larga)
    await pg.goto(LEGGERA + '#/moduli?unit=physics-04&m=m99')
    await pg.wait_for_selector('.moduli-elenco >> visible=true')
    check(f'{nome}: un modulo sconosciuto porta all’elenco', '&m=' not in pg.url)
    await pg.goto(LEGGERA + '#/prova?ambito=physics-04&seme=11&quesiti=12')
    await pg.wait_for_selector('.voto')
    await link.click()
    await pg.wait_for_selector('.libro-capitolo')
    await pg.wait_for_timeout(1500)
    await pg.screenshot(path=SCATTI / f'{nome}-modulo.png')
    await pg.goto(LEGGERA + '#/ripasso')
    await pg.wait_for_selector('a.bottone')
    check(f'{nome}: il ripasso elenca i concetti deboli', await pg.locator('ul.unita li').count() > 2)
    await pg.click('a.bottone')
    await pg.wait_for_selector('fieldset')
    check(f'{nome}: la prova di ripasso parte', await pg.locator('fieldset').count() >= 6)
    await pg.locator('input[name=q0]').first.check()
    await pg.reload()
    await pg.wait_for_selector('fieldset')
    check(f'{nome}: ricaricando il ripasso resta lo stesso', await pg.locator('input[type=radio]:checked').count() == 1)
    await pg.click('main form button')
    await pg.wait_for_selector('.voto')
    await pg.reload()
    await pg.wait_for_selector('.voto')
    check(f'{nome}: il ripasso consegnato resta consultabile e conta una volta', await pg.evaluate(storia) == 2)
    # Consegnare subito, prima che le formule siano composte: la pagina risponde e resta dov'è.
    await pg.goto(LEGGERA + '#/prova?ambito=physics-06&seme=5&quesiti=20')
    await pg.wait_for_selector('main form button')
    await pg.evaluate("document.querySelector('main form button').click()")
    await pg.wait_for_selector('.voto')
    check(f'{nome}: consegna immediata', 'physics-06' in pg.url and '?q' not in pg.url)
    # Un clic durante il caricamento: vince l'ultima pagina chiesta.
    await pg.evaluate(
        "location.hash='#/prova?ambito=biologia&seme=5&quesiti=40'; setTimeout(()=>{location.hash='#/ripasso'},30)"
    )
    await pg.wait_for_timeout(3500)
    check(f'{nome}: vince l’ultima pagina chiesta', (await pg.inner_text('main h1')) == 'Ripasso')
    # Scelta: la disciplina intera prende le sole unità di base, e gli avanzati si aggiungono a richiesta.
    await pg.goto(LEGGERA + '#/prova')
    await pg.wait_for_selector('main form')
    await pg.click('main form button')
    check(f'{nome}: senza unità la prova lo dice', await pg.locator('[data-errore]').is_visible())
    await pg.locator('summary').first.click()
    await pg.check('[data-tutte=Matematica]')
    conta = 'document.querySelectorAll("[name=unita]:checked").length'
    base, _ = await pg.evaluate(conta), await pg.check('[name=avanzati]')
    check(
        f'{nome}: matematica intera, 13 unità e 25 con gli avanzati',
        base == 13 and await pg.evaluate(conta) == 25,
        str(base),
    )
    await pg.uncheck('[name=avanzati]')
    await pg.click('main form button')
    await pg.wait_for_selector('fieldset')
    check(
        f'{nome}: la prova prende il nome della disciplina',
        'ambito=matematica&' in pg.url and await pg.locator('fieldset').count() == 20,
    )
    await pg.keyboard.press('Tab')
    await pg.locator('.salta').focus()
    await pg.keyboard.press('Enter')
    check(
        f'{nome}: il salto al contenuto lascia l’indirizzo',
        'ambito=matematica' in pg.url and await pg.evaluate('document.activeElement.id') == 'contenuto',
    )
    await pg.goto(LEGGERA + '#/capitolo?unit=biology-01')
    await pg.wait_for_selector('.libro:not([hidden]) h1')
    check(f'{nome}: il capitolo del libro si apre', await pg.locator('.libro-sezione').count() > 3)
    # Il docente: due versioni da due unità, con QR, testi e soluzioni.
    await pg.goto(LEGGERA + '#/docente')
    await pg.wait_for_selector('main form')
    await pg.locator('summary').nth(1).click()
    for u in ('physics-05', 'physics-23'):
        await pg.check(f'input[value={u}]')
    await pg.fill('[name=seme]', '4321')
    await pg.fill('[name=quesiti]', '10')
    await pg.select_option('[name=versioni]', '2')
    await pg.click('main form button')
    await pg.wait_for_selector('.foglio.soluzioni')
    check(
        f'{nome}: due testi e un foglio di soluzioni',
        await pg.locator('.foglio.testo').count() == 2 and await pg.locator('.foglio.soluzioni').count() == 1,
    )
    a = await pg.evaluate(A11Y)
    check(f'{nome}: accessibilità della pagina del docente', not a, str(a))
    await pg.evaluate("document.querySelector('.testa').style.position = 'static'")
    href = await pg.locator('.link a').first.get_attribute('href')
    try:
        import cv2

        await pg.locator('.riga svg.qr').first.screenshot(path=str(SCATTI / 'qr.png'))
        im = cv2.imread(str(SCATTI / 'qr.png'))
        # Il lettore di OpenCV a volte perde un codice valido a un certo ingrandimento: se ne provano quattro.
        letture = (
            cv2.QRCodeDetector().detectAndDecode(cv2.resize(im, None, fx=k, fy=k, interpolation=cv2.INTER_CUBIC))[0]
            for k in (4, 3, 2, 1)
        )
        letto = next(filter(None, letture), '')
        check(f'{nome}: il codice QR porta al collegamento', letto == href, letto)
    except ImportError:
        print('   cv2 assente: lettura del QR saltata')
    await pg.wait_for_timeout(2500)
    await pg.screenshot(path=SCATTI / f'{nome}-docente.png')
    await pg.evaluate("document.querySelector('.testa').style.position = ''")
    primo = await pg.locator('.foglio.testo').first.locator('ol.quesiti > li').first.inner_text()
    if MOTORE == 'chromium' and vista['width'] > 900:
        await pg.evaluate("document.body.classList.add('solo-testi')")
        await pg.pdf(
            path=str(SCATTI / 'testi.pdf'),
            format='A4',
            margin=dict(top='14mm', bottom='14mm', left='14mm', right='14mm'),
        )
        await pg.evaluate("document.body.className='pagina solo-soluzioni'")
        await pg.pdf(
            path=str(SCATTI / 'soluzioni.pdf'),
            format='A4',
            margin=dict(top='14mm', bottom='14mm', left='14mm', right='14mm'),
        )
    if vista['width'] > 900:
        # Gli stessi quesiti nella console 3D, anche con altre banche già in memoria e la preferenza sugli avanzati accesa.
        attesi = await pg.evaluate(
            "[...document.querySelectorAll('.foglio.testo')][0].querySelectorAll('ol.quesiti > li').length"
        )
        vero = await pg.locator('main a[href*="terminale"]').first.get_attribute('href')
        check(
            f'{nome}: il collegamento alla console nomina la stessa prova',
            'ambito=physics-05,physics-23&seme=4321&quesiti=10' in vero and attesi == 10,
        )
    altra = await ctx.new_page()
    await altra.goto(href)
    await altra.wait_for_selector('fieldset')
    check(
        f'{nome}: il collegamento dà i quesiti stampati',
        await altra.locator('fieldset').count() == 10
        and (await altra.locator('fieldset p').first.inner_text())[:12] == primo[:12]
        and await altra.locator('.avviso').count() == 0,
    )
    await altra.goto(href.replace('&v=', '&v=z'))
    await altra.reload()
    await altra.wait_for_selector('.avviso')
    check(f'{nome}: una banca cambiata viene segnalata', True)
    check(f'{nome}: nessun errore in console', not errori, str(errori[:3]))
    await ctx.close()


async def main():
    async with async_playwright() as p:
        b = await avvia(p)
        await giro(b, 'scrivania', dict(width=1280, height=900))
        await giro(b, 'telefono', dict(width=390, height=844))
        await b.close()
    fine()


asyncio.run(main())
