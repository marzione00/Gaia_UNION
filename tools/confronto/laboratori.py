"""Registra i laboratori della frontiera in Chromium: ogni configurazione usata dalle lezioni, dopo ogni gesto.

    python3 tools/confronto/laboratori.py <cartella dei sorgenti> <file del registro> [nomi, separati da virgole]

La pagina di prova carica laboratori.js; le formule restano in TeX, perché MathJax qui non aggiunge niente e rallenta.
"""

import functools
import hashlib
import http.server
import json
import pathlib
import re
import sys
import threading

from playwright.sync_api import sync_playwright

QUI = pathlib.Path(__file__).resolve().parent
LEZIONI = QUI.parents[1] / 'content/frontiera/lezioni'
LABORATORIO = re.compile(r'^::: laboratorio (\w+)[^\n]*\n([\s\S]*?)^:::', re.M)
VISTE_DELLE_TRASFORMAZIONI = ['griglia', 'composizione', 'base', 'assi', 'forma']
PAGINA = '<!doctype html><html lang="it"><body></body>'
SENZA_FORMULE = 'MathJax.typesetPromise = async () => {}; MathJax.typesetClear = () => {};'


def configurazioni(sorgenti, nomi):
    """Le coppie [laboratorio, opzioni]: quelle scritte nelle lezioni e l'apertura senza opzioni di ognuno."""
    casi = []
    for lezione in sorted(LEZIONI.rglob('*.md')):
        for nome, corpo in LABORATORIO.findall(lezione.read_text('utf8')):
            opzioni = json.JSONDecoder().raw_decode(corpo)[0] if corpo.startswith('{') else {}
            casi.append([nome, opzioni])
    elenchi = (sorgenti / 'src/frontiera/laboratori/elenchi').glob('*.js')
    registro = ''.join(p.read_text('utf8') for p in sorted(elenchi))
    casi += [[nome, {}] for nome in dict.fromkeys(re.findall(r"import\('\.\./([\w-]+)\.js'\)", registro))]
    casi += [['trasformazioni', {'vista': vista}] for vista in VISTE_DELLE_TRASFORMAZIONI]
    unici = {json.dumps(caso, sort_keys=True): caso for caso in casi}.values()
    return [caso for caso in unici if not nomi or caso[0] in nomi]


class Silenzioso(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass


def servi(cartella):
    server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Silenzioso, directory=cartella))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    return server


def rispondi(testo, tipo):
    return lambda richiesta: richiesta.fulfill(body=testo, content_type=tipo)


def fotografa(sorgenti, casi):
    server = servi(sorgenti)
    risposte = {
        '**/vuota.html': (PAGINA, 'text/html'),
        '**/laboratori.js': ((QUI / 'laboratori.js').read_text('utf8'), 'text/javascript'),
        '**/tex-svg.js': (SENZA_FORMULE, 'text/javascript'),
    }
    with sync_playwright() as p:
        browser = p.chromium.launch(args=['--no-sandbox'])
        pagina = browser.new_page(viewport={'width': 1000, 'height': 900})
        errori = []
        pagina.on('pageerror', lambda e: errori.append(str(e)))
        for indirizzo, risposta in risposte.items():
            pagina.route(indirizzo, rispondi(*risposta))
        pagina.goto(f'http://127.0.0.1:{server.server_port}/vuota.html')
        fotografie = pagina.evaluate('async casi => (await import("/laboratori.js")).registra(casi)', casi)
        browser.close()
    server.shutdown()
    return fotografie, errori


def main():
    sorgenti, uscita, *resto = sys.argv[1:]
    casi = configurazioni(pathlib.Path(sorgenti), resto[0].split(',') if resto else [])
    fotografie, errori = fotografa(sorgenti, casi)
    righe = [f'{caso} | {gesto} | {hashlib.md5(testo.encode()).hexdigest()[:12]}' for caso, gesto, testo in fotografie]
    righe += [f'ERRORE {e}' for e in errori]
    pathlib.Path(uscita).write_text('\n'.join(r.replace('\n', ' ') for r in righe) + '\n', 'utf8')
    print(f'{len(casi)} configurazioni, {len(fotografie)} fotografie, {len(errori)} errori')


main()
