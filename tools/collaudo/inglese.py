"""L'edizione inglese in Chromium, su computer e telefono: le viste principali sono in inglese, i testi non ancora tradotti
lo dichiarano, il pulsante della lingua porta alla stessa vista nell'altra edizione, il diario è uno solo e l'indirizzo
principale ricorda la scelta."""

import asyncio
import glob
import json
import re

from comune import RADICE, URL, avvia, check, fine, raccogli_errori
from playwright.async_api import async_playwright

# Parole che compaiono nei testi italiani dell'interfaccia e mai in quelli inglesi.
PAROLA = re.compile(r'[a-zà-ÿ]{3,}')
voci = {}
for f in glob.glob(str(RADICE / 'lingue/en/codice/**/*.json'), recursive=True):
    voci.update(json.load(open(f, encoding='utf8')))
pulito = lambda t: re.sub(r'<[^>]*>|\{\d+\}', ' ', t).lower()
italiane = {w for k in voci for w in PAROLA.findall(pulito(k))}
inglesi = {w for v in voci.values() if v for w in PAROLA.findall(pulito(v))}
FUNZIONI = {
    w
    for w in 'della delle degli dello nella nelle negli dalla dalle questo questa questi queste sono anche quando ogni senza perché più dopo prima unità pianeta pianeti moduli lezione prova quesiti'.split()
} & italiane - inglesi
VISTE = [
    ('ingresso', "GAIA.atlas.open('welcome')"),
    ('mappa', "GAIA.atlas.close();GAIA.route('galaxy')"),
    ('argomenti', "GAIA.route('catalogue')"),
    ('prove', "GAIA.route('terminale')"),
    ('percorsi', "GAIA.route('paths')"),
    ('laboratori', "GAIA.route('lab')"),
    ('diario', "GAIA.route('journal')"),
    ('biblioteca', "GAIA.route('moduli')"),
    ('area', "GAIA.route('galaxy');GAIA.state.selected=30;GAIA.route('system')"),
    ('pianeta', 'GAIA.enterPlanet(30)'),
    ('superficie', 'GAIA.descend()'),
    ('fonti', "GAIA.route('sources')"),
    ('nave', "GAIA.route('ship')"),
    ('nucleo', "GAIA.route('gaia')"),
    ('modelli', "GAIA.route('craft')"),
]


async def main():
    async with async_playwright() as p:
        b = await avvia(p)
        for dove, (w, h), touch in [('computer', (1440, 900), False), ('telefono', (390, 844), True)]:
            cx = await b.new_context(viewport={'width': w, 'height': h}, has_touch=touch)
            page = await cx.new_page()
            errori = raccogli_errori(page)
            disegni = []
            page.on(
                'request',
                lambda r: disegni.append(r.url) if '/assets/reader/' in r.url and '/en/' in page.url else None,
            )
            page.on('response', lambda r: errori.append(f'{r.status} {r.url}') if r.status >= 400 else None)

            async def pronto():
                await page.wait_for_function('window.GAIA?.state.loaded', timeout=120000)
                await page.evaluate("GAIA.store.data.preferences.graphicsSet=true;GAIA.state.graphics='low'")

            await page.goto(URL + '/en/', wait_until='commit')
            await page.wait_for_function("document.querySelector('#avvio')", timeout=30000)
            avvio = await page.evaluate("document.querySelector('#avvio').textContent")
            check(
                f'{dove}: il caricamento parla inglese',
                'Mathematics, physics, chemistry and biology' in avvio,
                avvio[:200],
            )
            await pronto()
            check(f'{dove}: la pagina dichiara l’inglese', await page.evaluate('document.documentElement.lang') == 'en')
            await page.evaluate(
                'window.__t=new Set();const o=GAIA.renderer.text;GAIA.renderer.text=function(s,...a){window.__t.add(String(s));return o.call(this,s,...a)}'
            )
            for nome, js in VISTE:
                await page.evaluate('window.__t.clear()')
                await page.evaluate(js)
                await page.wait_for_timeout(2200)
                testi = await page.evaluate(
                    "[...window.__t,...GAIA.buttons.map(b=>String(b.label||'')),...[...document.querySelectorAll('.libro:not([hidden]) *')].filter(e=>!e.children.length&&!e.closest('[lang=it]')).map(e=>e.textContent)]"
                )
                brutti = [t for t in dict.fromkeys(testi) if FUNZIONI & set(PAROLA.findall(t.lower()))]
                check(
                    f'{dove}, {nome}: {len(set(testi))} testi, tutti in inglese',
                    len(testi) > 8 and not brutti,
                    str(brutti[:4])[:400],
                )
            # Le lezioni narrative e i loro quesiti sono pagine disegnate: arrivano quelle inglesi.
            await page.evaluate("GAIA.route('theory',{reader:'math-c08',section:0})")
            await page.wait_for_timeout(2500)
            await page.evaluate("GAIA.route('quiz')")
            await page.wait_for_timeout(2500)
            check(
                f'{dove}: le pagine disegnate delle lezioni sono quelle inglesi',
                disegni and all('/reader/en/' in u for u in disegni),
                str(disegni[:3]),
            )
            # Un'unità ancora in italiano lo dice; il segno manca quando la traduzione c'è.
            it = await page.evaluate('GAIA.education.bundle.courses.find(c=>c.italiano)?.id||null')
            if it:
                await page.evaluate('window.__t.clear()')
                await page.evaluate(f"GAIA.openCourse('{it}')")
                await page.wait_for_timeout(2200)
                check(
                    f'{dove}: un’unità non tradotta porta l’avviso',
                    any('only in Italian' in t for t in await page.evaluate('[...window.__t]')),
                )
            # Il pulsante della lingua: stessa vista, stesso diario.
            await page.evaluate("GAIA.store.data.read.push('prova:lingua');GAIA.store.save();GAIA.route('catalogue')")
            await page.wait_for_timeout(900)
            segno = await page.evaluate('location.hash')
            if dove == 'telefono' and not await page.evaluate("GAIA.buttons.some(b=>b.id==='lingua')"):
                await page.evaluate("GAIA.buttons.find(b=>b.id==='menu').action()")
                await page.wait_for_timeout(500)
            q = await page.evaluate(
                "(()=>{const b=GAIA.buttons.find(b=>b.id==='lingua');return b&&[b.x+b.w/2,b.y+b.h/2,b.label]})()"
            )
            check(f'{dove}: c’è il pulsante per l’italiano', q and 'italiano' in q[2], str(q))
            if q:
                await page.mouse.click(q[0], q[1])
                await page.wait_for_function("document.documentElement.lang==='it'", timeout=30000)
                await pronto()
                check(
                    f'{dove}: l’italiano si apre sulla stessa vista',
                    '/en/' not in page.url and await page.evaluate('location.hash') == segno,
                    page.url + ' ' + segno,
                )
                check(
                    f'{dove}: il diario è lo stesso',
                    await page.evaluate("GAIA.store.data.read.includes('prova:lingua')"),
                )
                await page.evaluate("localStorage.setItem('gaia.lingua','en')")
                await page.goto('about:blank')
                await page.goto(URL + '/#/percorsi', wait_until='commit')
                await page.wait_for_function("document.documentElement.lang==='en'", timeout=30000)
                check(
                    f'{dove}: chi ha scelto l’inglese lo ritrova all’indirizzo principale',
                    '/en/' in page.url and '#' in page.url,
                    page.url,
                )
                await page.evaluate("localStorage.removeItem('gaia.lingua')")
            # La versione leggera e i comandi inglesi del terminale.
            await page.goto(URL + '/en/leggera.html#/prova?ambito=physics-05&seme=5&quesiti=5', wait_until='load')
            await page.wait_for_selector('main form fieldset, main form', timeout=30000)
            testo = await page.evaluate("document.querySelector('main').textContent")
            check(
                f'{dove}: la prova leggera è in inglese',
                'One point for each correct answer' in testo and 'Submit' in testo,
                testo[:200],
            )
            check(f'{dove}: nessuna richiesta mancata e nessun errore', not errori, str(errori[:4]))
            await cx.close()
        await b.close()
    fine()


asyncio.run(main())
