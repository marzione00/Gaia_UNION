"""I rimandi alle Artes nella versione leggera: in una stazione, alla fine di una lezione e di un capitolo, nella galassia
che aspetta le sue lezioni, nell'elenco di tutte le opere."""

import json

from comune import RADICE, attendi

from .visita import Visita

REGISTRO = json.loads((RADICE / 'content/artes/registro.json').read_text('utf8'))
INGLESE = json.loads((RADICE / 'lingue/en/contenuti/artes/registro.json').read_text('utf8'))
VOCI = """[...document.querySelectorAll('.artes a')].filter(a => a.getClientRects().length)
    .map(a => [a.href, a.querySelector('strong').textContent, a.target, a.rel])"""


async def giro(browser, nome, lingua, vista):
    v = await Visita.apre(browser, nome, lingua, vista)
    pg = v.pg

    def attesi(luogo):
        voce = lambda t: (v.inglese and INGLESE[t]) or t  # noqa: E731
        return [[voce(r['indirizzo']), voce(r['titolo']), '_blank', 'noopener'] for r in REGISTRO['rimandi'][luogo]]

    async def apri(indirizzo, cosa):
        await pg.goto('about:blank')
        await pg.goto(f'{v.leggera}#/{indirizzo}')
        await pg.wait_for_selector('.artes a', timeout=60000)
        await attendi(pg, '!!document.querySelector(\'[href$="src/artes.css"]\')?.sheet')
        if 'lezione=' in indirizzo or 'unit=' in indirizzo:
            # le formule più larghe dello schermo si sistemano quando sono composte
            await pg.wait_for_selector('.libro[data-formule=pronte]', timeout=120000)
        await v.comune(cosa)
        return await pg.evaluate(VOCI)

    for luogo, indirizzo, cosa in (
        ('memoria-e-cache', 'frontiera?galassia=informatica&stazione=memoria-e-cache', 'una stazione pronta'),
        (
            'curve-ellittiche',
            'frontiera?galassia=cybersecurity&stazione=curve-ellittiche',
            'una stazione in allestimento',
        ),
        ('algoritmo-di-shor', 'frontiera?lezione=algoritmo-di-shor-1', 'una lezione'),
        ('biology-25', 'capitolo?unit=biology-25', 'un capitolo'),
    ):
        trovati = await apri(indirizzo, cosa)
        v.check(f'{cosa} rimanda alle sue pagine', trovati == attesi(luogo), trovati)
    opere = await apri('frontiera?vista=elenco', 'l’elenco con le Artes')
    v.check('l’elenco nomina tutte le opere', len(opere) == len(REGISTRO['opere']), opere)
    galassia = await apri('frontiera?galassia=cybersecurity', 'la galassia che aspetta')
    v.check('la galassia che aspetta mostra la sua opera', [o[1] for o in galassia] == ['Ars Cyberspatii Custodiendi'])
    await pg.locator('.spenta button').first.click()
    await pg.wait_for_selector('.fr-attesa')
    v.check('una stazione in allestimento si apre dal pannello', 'stazione=modelli-di-minaccia-e-rischio' in pg.url)
    await v.chiudi()
