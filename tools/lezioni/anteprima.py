"""Immagini delle lezioni della frontiera, per guardarle prima di pubblicarle.

    python3 tools/lezioni/anteprima.py figure prodotto_scalare gradini     le figure, italiano e inglese affiancati
    python3 tools/lezioni/anteprima.py lezione sistemi-lineari-3 sistemi-lineari-3:en:390      una lezione intera [:lingua[:larghezza]]
    python3 tools/lezioni/anteprima.py laboratorio leggi '{"legge":"poisson","m":3}'

Le immagini vanno in qa-lezioni/. Le lezioni si leggono da dist/, quindi prima si esegue `npm run build`; figure e
laboratori si leggono dai sorgenti. Serve Playwright con Chromium."""

import contextlib
import functools
import http.server
import json
import subprocess
import sys
import threading
from pathlib import Path

from figure import FIGURE
from playwright.sync_api import sync_playwright

RADICE = Path(__file__).resolve().parents[2]
USCITA = RADICE / 'qa-lezioni'

FOGLIO = """
import { readFileSync as leggi } from 'node:fs';
import { renderFigure } from './src/book/figures.js';
const stile = ['src/book/reader.css', 'src/frontiera/frontiera.css', 'src/frontiera/discreta.css',
    'src/frontiera/sistemi.css', 'src/frontiera/algoritmi.css', 'src/frontiera/teorica.css',
    'src/frontiera/software.css', 'src/frontiera/statistica.css', 'src/frontiera/apprendimento.css',
    'src/frontiera/neurali.css', 'src/frontiera/quantistica.css'].map(f => leggi(f, 'utf8')).join('\\n'),
    figure = JSON.parse(leggi(0, 'utf8')).map(([nome, f]) =>
        `<div class="libro-figura" style="padding:6px"><small>${nome}</small>${renderFigure(f)}</div>`);
console.log(`<style>${stile}</style><body class="libro" style="background:#0b1420;color:#dfe9f5;margin:0;overflow:auto;
    position:static;display:grid;grid-template-columns:1fr 1fr;gap:8px;font-family:sans-serif">${figure.join('')}</body>`);
"""
DISTESA = """
.libro, .libro-pagina { position: static !important; height: auto !important; overflow: visible !important;
    max-height: none !important }
html, body { height: auto !important; overflow: visible !important }
"""


class Silenzioso(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass


@contextlib.contextmanager
def servizio(cartella):
    """Un server locale su una porta libera."""
    server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Silenzioso, directory=str(cartella)))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    try:
        yield f'http://127.0.0.1:{server.server_address[1]}'
    finally:
        server.shutdown()


def figure(browser, nomi):
    elenco = [[n + (' en' if en else ''), FIGURE[n](en)] for n in nomi for en in (False, True)]
    pagina = subprocess.run(
        ['node', '--input-type=module', '-e', FOGLIO],
        cwd=RADICE,
        input=json.dumps(elenco),
        capture_output=True,
        text=True,
        check=True,
    ).stdout
    g = browser.new_page(viewport={'width': 1100, 'height': 300})
    g.set_content(pagina)
    g.wait_for_timeout(300)
    salva(g, 'figure')


def lezione(browser, richieste):
    with servizio(RADICE / 'dist') as indirizzo:
        for richiesta in richieste:
            nome, lingua, larghezza = (
                (richiesta.split(':') + ['it', '1100'])[:3] if ':' in richiesta else (richiesta, 'it', '1100')
            )
            g = browser.new_page(viewport={'width': int(larghezza), 'height': 900})
            g.goto(f'{indirizzo}{"/en" if lingua == "en" else ""}/leggera.html#/frontiera?lezione={nome}')
            g.wait_for_selector('.libro[data-formule=pronte]', timeout=90000)
            for riquadro in g.locator('[data-laboratorio]').all():
                riquadro.scroll_into_view_if_needed()
                g.wait_for_timeout(900)
            g.add_style_tag(content=DISTESA)
            g.wait_for_timeout(400)
            salva(g, f'{nome}-{lingua}-{larghezza}')


def laboratorio(browser, argomenti):
    nome, configurazione = argomenti[0], argomenti[1] if len(argomenti) > 1 else '{}'
    with servizio(RADICE) as indirizzo:
        g = browser.new_page(viewport={'width': 900, 'height': 900})
        g.on('pageerror', lambda e: print('errore:', e))
        # si entra dalla pagina di un laboratorio pubblicato: quello da vedere può essere ancora senza lezioni
        g.goto(f'{indirizzo}/leggera.html#/frontiera?lab=automi')
        g.wait_for_selector('.lab')
        g.evaluate(
            """async ([nome, configurazione]) => {
                const { apriLaboratorio } = await import('./src/frontiera/laboratori/indice.js'),
                    posto = document.querySelector('.fr-laboratorio');
                posto.replaceChildren(document.createElement('div'));
                await apriLaboratorio(posto.firstChild, nome, JSON.parse(configurazione));
            }""",
            [nome, configurazione],
        )
        g.wait_for_timeout(2500)
        salva(g, f'laboratorio-{nome}', g.locator('.fr-laboratorio'))


def salva(pagina, nome, parte=None):
    USCITA.mkdir(exist_ok=True)
    f = USCITA / f'{nome}.png'
    if parte:
        parte.screenshot(path=f)
    else:
        pagina.screenshot(path=f, full_page=True)
    print(f.relative_to(RADICE))


def main():
    azioni = {'figure': figure, 'lezione': lezione, 'laboratorio': laboratorio}
    if len(sys.argv) < 3 or sys.argv[1] not in azioni:
        sys.exit(__doc__)
    with sync_playwright() as p:
        browser = p.chromium.launch(args=['--no-sandbox'])
        azioni[sys.argv[1]](browser, sys.argv[2:])
        browser.close()


if __name__ == '__main__':
    main()
