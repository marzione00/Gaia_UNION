"""La frontiera, nelle due lingue, sullo schermo largo e sul telefono. Si divide in parti (tools/collaudo/frontiera_parti/):

    artes     i rimandi alle altre opere dell'autore
    giri      l'elenco, le mappe, i laboratori e una lezione nella versione leggera
    lezioni   ogni lezione del registro, sul telefono
    sito      la frontiera aperta dal sito 3D
    ammasso   l'ammasso e le mappe in 3D

GAIA_PARTI sceglie quali eseguire (GAIA_PARTI=giri,sito), GAIA_STAZIONI limita le stazioni lette
(GAIA_STAZIONI=sistemi-lineari,qubit), GAIA_LABORATORI i laboratori dei giri, per nome (GAIA_LABORATORI=doppi,campi) o
una parte di tutti (GAIA_LABORATORI=1/2 è la prima metà). Con webkit e firefox si saltano le due parti in 3D."""

import asyncio
import os

from comune import MOTORE, avvia, fine
from frontiera_parti import ammasso, artes, lezioni, pagine, sito
from playwright.async_api import async_playwright

PARTI = ['artes', 'giri', 'lezioni', 'sito', 'ammasso']


async def main():
    scelte = os.environ.get('GAIA_PARTI', '').split(',') if os.environ.get('GAIA_PARTI') else PARTI
    if MOTORE != 'chromium':
        scelte = [p for p in scelte if p in ('artes', 'giri', 'lezioni')]
    async with async_playwright() as p:
        b = await avvia(p)
        for lingua in ('it', 'en'):
            if 'artes' in scelte:
                await artes.giro(b, f'artes largo {lingua}', lingua, {'width': 1366, 'height': 900})
                await artes.giro(b, f'artes telefono {lingua}', lingua, {'width': 390, 'height': 844})
            if 'giri' in scelte:
                await pagine.giro(b, f'largo {lingua}', lingua, {'width': 1366, 'height': 900})
                await pagine.giro(b, f'telefono {lingua}', lingua, {'width': 390, 'height': 844})
            if 'lezioni' in scelte:
                await lezioni.tutte(b, lingua)
            if 'sito' in scelte:
                await sito.giro(b, lingua)
        if 'ammasso' in scelte:
            await ammasso.giro(b, 'it', {'width': 1366, 'height': 768})
            await ammasso.giro(b, 'en', {'width': 390, 'height': 844})
        await b.close()
    fine()


asyncio.run(main())
