"""Apre in un browser ogni indirizzo del registro delle Artes e controlla che compaia la lezione annunciata.

I siti si leggono da copie locali, montate in una cartella con i nomi che hanno su GitHub Pages:

    python3 tools/artes/apri.py <cartella dei siti> [it] [en]

L'edizione inglese si legge da `dist/en`, quindi prima serve `npm run build`."""

import functools
import http.server
import json
import re
import sys
import threading
import unicodedata
import urllib.request
from pathlib import Path

from playwright.sync_api import Error, sync_playwright

RADICE = Path(__file__).resolve().parents[2]
CASA = 'https://marzione00.github.io/'
# Tutto ciò che fa da titolo nella pagina: la lezione aperta compare in uno di questi.
TITOLI = """() => [document.title, ...[...document.querySelectorAll('h1,h2,h3,[aria-current]')]
    .filter(e => e.getClientRects().length).map(e => e.textContent)].join(' | ')"""


class Muto(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass


def nudo(testo):
    return re.sub(r'\W+', '', unicodedata.normalize('NFKC', testo).lower())


def mostrato(pagina, indirizzo, titolo):
    """Il titolo atteso compare entro cinque secondi; altrimenti ciò che la pagina mostra al suo posto."""
    risposta = pagina.goto(indirizzo, wait_until='load')
    # Ars Fabulandi chiede di accettare un'avvertenza prima di entrare.
    for casella in pagina.locator('input[type=checkbox][required]:visible').all():
        casella.check()
    entra = pagina.locator('form button[type=submit]:visible')
    if 'Fabulandi' in indirizzo and entra.count():
        entra.first.click()
    testo = ''
    for _ in range(25):
        testo = pagina.evaluate(TITOLI)
        if risposta.ok and nudo(titolo) in nudo(testo):
            return None
        pagina.wait_for_timeout(200)
    return f'{risposta.status} {testo[:200]}'


def controlla(browser, base, lingua):
    registro = RADICE / 'dist' / ('en' if lingua == 'en' else '') / 'content/artes/registro.json'
    voci = {
        (v['indirizzo'], v['titolo']) for r in json.loads(registro.read_text('utf8'))['rimandi'].values() for v in r
    }
    guasti = 0
    for indirizzo, titolo in sorted(voci):
        locale = base + indirizzo.removeprefix(CASA)
        if indirizzo.endswith('.pdf'):
            esito = None if urllib.request.urlopen(locale).read(5) == b'%PDF-' else 'non è un PDF'
        else:
            contesto = browser.new_context(service_workers='block')
            try:
                esito = mostrato(contesto.new_page(), locale, titolo)
            except Error as e:
                esito = str(e)[:200]
            contesto.close()
        if esito:
            guasti += 1
            print(f'{indirizzo}\n  atteso «{titolo}», trovato {esito}')
    print(f'{lingua}: {len(voci)} indirizzi, {guasti} da rivedere')
    return guasti


def main():
    siti, *lingue = sys.argv[1:]
    servizio = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Muto, directory=siti))
    threading.Thread(target=servizio.serve_forever, daemon=True).start()
    with sync_playwright() as p:
        browser = p.chromium.launch()
        base = f'http://127.0.0.1:{servizio.server_address[1]}/'
        guasti = sum(controlla(browser, base, lingua) for lingua in lingue or ['it', 'en'])
        browser.close()
    sys.exit(1 if guasti else 0)


main()
