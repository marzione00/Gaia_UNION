"""Esegue i programmi in Q# delle lezioni: riceve un elenco JSON di sorgenti e restituisce ciò che ognuno scrive.

Ogni programma ha un'operazione Main(). Si esegue una volta, con i semi fissati, sul simulatore del pacchetto qdk; ciò che
scrive con Message va nell'uscita, seguito dal risultato quando ce n'è uno."""

import contextlib
import io
import json
import os
import sys

os.environ['QDK_PYTHON_TELEMETRY'] = 'none'
os.environ['QSHARP_PYTHON_TELEMETRY'] = 'none'

from qdk import qsharp  # noqa: E402

SEME = 7


def esegui(sorgente):
    qsharp.init()
    qsharp.set_quantum_seed(SEME)
    qsharp.set_classical_seed(SEME)
    scritto = io.StringIO()
    with contextlib.redirect_stdout(scritto):
        qsharp.eval(sorgente)
        risultato = qsharp.eval('Main()')
    testo = scritto.getvalue()
    return testo if risultato in (None, ()) else f'{testo}{risultato}\n'


print(json.dumps([esegui(s) for s in json.load(sys.stdin)]))
