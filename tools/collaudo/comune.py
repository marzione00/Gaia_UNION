"""Ciò che i collaudi nel browser hanno in comune: l'indirizzo da provare, il browser, il conto delle verifiche.

Ogni collaudo è un programma a sé, che si lancia sul sito costruito e servito in locale. `npm run collaudo` li esegue tutti
o quelli scelti (tools/collaudo/tutto.mjs). Le variabili d'ambiente che ascoltano:

    GAIA_URL       l'indirizzo del sito (http://127.0.0.1:8137)
    GAIA_BROWSER   il motore: chromium, webkit, firefox
    GAIA_SCATTI    la cartella delle schermate (qa-collaudo/ nel progetto)
    CHROMIUM_BIN   un Chromium diverso da quello installato con Playwright
"""

import os
import sys
from pathlib import Path

RADICE = Path(__file__).resolve().parents[2]
URL = os.environ.get('GAIA_URL', 'http://127.0.0.1:8137').rstrip('/')
MOTORE = os.environ.get('GAIA_BROWSER', 'chromium')
SCATTI = Path(os.environ.get('GAIA_SCATTI', RADICE / 'qa-collaudo'))
SCATTI.mkdir(parents=True, exist_ok=True)

# La grafica disegnata dal processore: i collaudi girano anche dove una scheda video manca.
GRAFICA = ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader']
GRAFICA += ['--ignore-gpu-blocklist', '--disable-dev-shm-usage']

_esiti = []


def check(nome, valore, dettaglio=''):
    """Una verifica: scrive PASS o FAIL, e con FAIL ciò che si è trovato."""
    _esiti.append(bool(valore))
    print('PASS' if valore else 'FAIL', nome, '' if valore else str(dettaglio)[:400], flush=True)
    return bool(valore)


def fine():
    """Il conto finale; il programma esce con errore se una verifica è fallita."""
    print(f'{"TUTTO PASSA" if all(_esiti) else "CI SONO ERRORI"} ({sum(_esiti)}/{len(_esiti)})')
    sys.exit(0 if _esiti and all(_esiti) else 1)


def avvia(playwright):
    """Apre il browser scelto (da attendere con await nella versione asincrona di Playwright)."""
    if MOTORE != 'chromium':
        return getattr(playwright, MOTORE).launch()
    return playwright.chromium.launch(executable_path=os.environ.get('CHROMIUM_BIN'), args=GRAFICA)


def raccogli_errori(pagina):
    """L'elenco, che cresce da solo, degli errori che la pagina segnala."""
    errori = []
    pagina.on('pageerror', lambda e: errori.append(str(e)))
    pagina.on('console', lambda m: errori.append(m.text) if m.type == 'error' else None)
    return errori


async def sito_pronto(pagina):
    """Aspetta che il sito 3D abbia finito di caricarsi."""
    await pagina.wait_for_function('Boolean(window.GAIA?.state.loaded)', timeout=60000)
