"""Le figure delle lezioni della frontiera, un modulo per settore. Ogni funzione porta il nome che il sorgente richiama con
{{fig:nome}} e restituisce la figura nella lingua chiesta, nella forma che src/book/figures.js disegna
(docs/didattica/LIBRO.md)."""

from . import (  # noqa: F401
    algebra,
    algoritmi,
    analisi,
    applicazioni,
    apprendimento,
    circuiti,
    comunicazione,
    discreta,
    neurali,
    oracoli,
    piu_variabili,
    probabilita,
    quantistica,
    rumore,
    sistemi,
    software,
    statistica,
    teorica,
)
from .base import FIGURE

__all__ = ['FIGURE']
