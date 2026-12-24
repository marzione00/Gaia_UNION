#!/usr/bin/env python3
"""Collaudo su WebKit (2.7.0), il motore di Safari, nella versione WebKitGTK dei repository di sistema.

  apt-get install webkit2gtk-driver xvfb; pip install selenium
  python3 -m http.server 8137 -d dist &
  xvfb-run -a python3 tools/collaudo/webkit.py

WebKitGTK condivide con Safari il motore delle pagine e JavaScriptCore; la grafica e il telefono restano diversi, quindi
questo collaudo trova gli errori di linguaggio e di stile, e lascia fuori quelli legati a un dispositivo Apple."""

import time
from pathlib import Path

from comune import SCATTI, URL, check, fine
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.webkitgtk.options import Options
from selenium.webdriver.webkitgtk.service import Service


def main():
    opt = Options()
    binario = next((str(p) for p in Path('/usr/lib').glob('*/webkit2gtk-4.1/MiniBrowser')), None)
    if binario:
        opt.binary_location = binario
    opt.add_argument('--automation')
    d = webdriver.WebKitGTK(options=opt, service=Service('/usr/bin/WebKitWebDriver'))
    d.set_script_timeout(60)
    d.set_window_size(1280, 900)

    def js(s, *a):
        return d.execute_script(s, *a)

    def attendi(s, quanto=60):
        fine = time.time() + quanto
        while time.time() < fine:
            try:
                if js('return !!(' + s + ')'):
                    return True
            except Exception:
                pass
            time.sleep(0.25)
        return False

    def vai(h):
        d.get('about:blank')
        d.get(URL + h)

    def scatto(nome):
        d.save_screenshot(SCATTI / f'webkit-{nome}.png')

    try:
        print('  ', js('return navigator.userAgent'))
        vai('/leggera.html')
        check(
            'leggera: le 125 unità delle quattro discipline',
            attendi("document.querySelectorAll('summary').length === 4")
            and js("return document.querySelectorAll('ul.unita li').length === 125"),
        )
        vai('/leggera.html#/prova?ambito=physics-05&seme=1&quesiti=8')
        check('leggera: i quesiti di una prova', attendi("document.querySelectorAll('fieldset').length === 8"))
        check(
            'leggera: la figura del primo quesito',
            js("const f = document.querySelector('.q-figura'); return f && f.getBoundingClientRect().height > 120"),
        )
        check('leggera: le formule composte', attendi("document.querySelectorAll('mjx-container svg').length > 5"))
        for i in range(3):
            d.find_element(By.CSS_SELECTOR, f'input[name=q{i}][value=A]').click()
        check(
            'leggera: le scelte si vedono',
            js(
                "return document.querySelectorAll('input:checked').length === 3 && getComputedStyle(document.querySelector('.scelte label:has(input:checked)')).borderTopColor !== 'rgba(0, 0, 0, 0)'"
            ),
        )
        scatto('prova')
        js("document.querySelector('main form button').click()")
        check(
            'leggera: la correzione',
            attendi("document.querySelector('.voto') && document.querySelectorAll('.esito').length === 8"),
        )
        js("document.querySelector('main ul a').click()")
        check(
            'leggera: il modulo dal concetto debole',
            attendi("document.querySelector('.libro:not([hidden]) .libro-capitolo')"),
        )
        vai('/leggera.html#/moduli?unit=physics-05&m=m01')
        attendi("document.querySelector('.libro:not([hidden]) .libro-capitolo')")
        scatto('modulo')
        vai('/leggera.html#/moduli?unit=chemistry-10&m=m01')
        check(
            'moduli: una figura del libro arriva dal suo capitolo',
            attendi("document.querySelector('.libro-capitolo figure')")
            and js("document.querySelector('.libro-capitolo figure').scrollIntoView(); return true")
            and attendi(
                "document.querySelector('.libro-capitolo figure svg') && document.querySelector('.libro-capitolo figure svg').getBoundingClientRect().height > 80"
            ),
        )
        vai('/leggera.html#/docente')
        attendi("document.querySelector('main form')")
        js(
            "document.querySelectorAll('summary')[1].click(); for (const u of ['physics-05','physics-23']) { const x = document.querySelector(`input[value=${u}]`); x.click(); } document.querySelector('main form button').click()"
        )
        check(
            'docente: collegamento, codice QR e fogli',
            attendi("document.querySelector('svg.qr') && document.querySelectorAll('.foglio').length === 2"),
        )
        scatto('docente')
        # Il sito 3D: si apre se il motore ha WebGL 2, altrimenti porta alla versione leggera.
        vai('/index.html')
        errore = "getComputedStyle(document.querySelector('#error')).display !== 'none'"
        attendi('window.GAIA?.state?.loaded || ' + errore, 120)
        gl2, aperto = (
            js("return !!document.createElement('canvas').getContext('webgl2')"),
            js('return !!window.GAIA?.state?.loaded'),
        )
        print('   WebGL 2:', gl2, '· sito 3D aperto:', aperto)
        check(
            'sito 3D: con WebGL 2 si apre, senza offre la versione leggera',
            aperto
            if gl2
            else js(
                f"return {errore} && [...document.querySelectorAll('#error a')].some(a => a.href.includes('leggera.html'))"
            ),
        )
        if aperto:
            vai('/#/terminale?ambito=physics-05&seme=1&quesiti=8')
            check(
                'sito 3D: il collegamento di una prova apre la console con i quesiti',
                attendi('window.GAIA?.state.terminal?.run', 120),
            )
            time.sleep(3)
            check('sito 3D: nessun errore WebGL', js('return window.GAIA.diagnostics().webglError') == 0)
            check('sito 3D: la figura sta nel suo riquadro', js('return !!window.GAIA.state.termFigura'))
        scatto('sito')
    finally:
        d.quit()
    fine()


main()
