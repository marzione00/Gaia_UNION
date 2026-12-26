"""Le figure delle lezioni della frontiera, un modulo per settore. Ogni funzione porta il nome che il sorgente richiama con
{{fig:nome}} e restituisce la figura nella lingua chiesta, nella forma che src/book/figures.js disegna
(docs/didattica/LIBRO.md)."""

from . import algebra, algoritmi, analisi, discreta, piu_variabili, probabilita, sistemi, teorica  # noqa: F401
from .base import FIGURE

__all__ = ['FIGURE']
